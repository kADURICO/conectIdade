import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Alert,
  Animated,
} from 'react-native';

interface CameraSimulationProps {
  navigateTo: (screen: string) => void;
  updateProgress: (moduleId: string, medal?: string, points?: number) => void;
  appState: any;
}

const CameraSimulation: React.FC<CameraSimulationProps> = ({
  navigateTo,
  updateProgress,
  appState
}) => {
  const { highContrast, largeText } = appState;
  const [currentStep, setCurrentStep] = useState(1);
  const [cameraMode, setCameraMode] = useState<'photo' | 'video'>('photo');
  const [isRecording, setIsRecording] = useState(false);
  const [flashMode, setFlashMode] = useState<'off' | 'on' | 'auto'>('off');
  const [timerMode, setTimerMode] = useState<'off' | '3s' | '10s'>('off');
  const [gridEnabled, setGridEnabled] = useState(false);
  const [isFrontCamera, setIsFrontCamera] = useState(false);
  const [galleryCount, setGalleryCount] = useState(3);
  const [recordingTime, setRecordingTime] = useState(0);
  const [pulseAnim] = useState(new Animated.Value(1));
  const [showQuiz, setShowQuiz] = useState(false);

  const getTextSize = (baseSize: number) => {
    return largeText ? baseSize * 1.3 : baseSize;
  };

  const getColors = () => {
    if (highContrast) {
      return {
        background: '#000000',
        card: '#FFFFFF',
        cardText: '#000000',
        header: '#FFFFFF',
        backButton: '#FFFFFF',
        cameraBackground: '#333333',
        controlButton: '#FFFFFF',
        controlButtonActive: '#00FF00',
        captureButton: '#FF0000',
        recordingIndicator: '#FF0000',
        galleryButton: '#0000FF',
      };
    }
    return {
      background: '#000000', // Fundo escuro para simular câmera
      card: '#FFFFFF',
      cardText: '#1F2937',
      header: '#1F2937',
      backButton: '#FFFFFF',
      cameraBackground: '#1F2937',
      controlButton: '#374151',
      controlButtonActive: '#22C55E',
      captureButton: '#FFFFFF',
      recordingIndicator: '#EF4444',
      galleryButton: '#6B7280',
    };
  };

  const colors = getColors();

  const stepInstructions = {
    1: 'Tire sua primeira foto tocando no botão circular',
    2: 'Alterne para a câmera frontal tocando no botão de troca',
    3: 'Mude para o modo vídeo deslizando o seletor',
    4: 'Configure o flash tocando no ícone do raio',
    5: 'Ative a grade de composição tocando no ícone da grade',
    6: 'Configure o timer tocando no ícone do relógio',
    7: 'Grave um vídeo pressionando o botão de gravação',
  };

  useEffect(() => {
    // Animação de pulso para destacar botões
    const pulse = Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, {
          toValue: 1.2,
          duration: 1000,
          useNativeDriver: true,
        }),
        Animated.timing(pulseAnim, {
          toValue: 1,
          duration: 1000,
          useNativeDriver: true,
        }),
      ])
    );
    pulse.start();
    
    return () => pulse.stop();
  }, []);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isRecording) {
      interval = setInterval(() => {
        setRecordingTime(prev => prev + 1);
      }, 1000);
    } else {
      setRecordingTime(0);
    }
    return () => clearInterval(interval);
  }, [isRecording]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleCapture = () => {
    if (currentStep === 1) {
      setGalleryCount(prev => prev + 1);
      setCurrentStep(2);
      Alert.alert('📸 Foto Tirada!', 'Ótimo! Agora vamos aprender a usar a câmera frontal.');
    }
  };

  const handleCameraSwitch = () => {
    if (currentStep === 2) {
      setIsFrontCamera(!isFrontCamera);
      setCurrentStep(3);
      Alert.alert('🔄 Câmera Alternada!', 'Perfeito! Agora vamos mudar para o modo vídeo.');
    }
  };

  const handleModeSwitch = (mode: 'photo' | 'video') => {
    if (currentStep === 3 && mode === 'video') {
      setCameraMode(mode);
      setCurrentStep(4);
      Alert.alert('🎥 Modo Vídeo!', 'Excelente! Agora vamos configurar o flash.');
    } else {
      setCameraMode(mode);
    }
  };

  const handleFlashToggle = () => {
    if (currentStep === 4) {
      const flashModes: ('off' | 'on' | 'auto')[] = ['off', 'on', 'auto'];
      const currentIndex = flashModes.indexOf(flashMode);
      const nextFlash = flashModes[(currentIndex + 1) % flashModes.length];
      setFlashMode(nextFlash);
      setCurrentStep(5);
      Alert.alert('⚡ Flash Configurado!', 'Muito bem! Agora vamos ativar a grade.');
    } else {
      const flashModes: ('off' | 'on' | 'auto')[] = ['off', 'on', 'auto'];
      const currentIndex = flashModes.indexOf(flashMode);
      const nextFlash = flashModes[(currentIndex + 1) % flashModes.length];
      setFlashMode(nextFlash);
    }
  };

  const handleGridToggle = () => {
    if (currentStep === 5) {
      setGridEnabled(!gridEnabled);
      setCurrentStep(6);
      Alert.alert('📏 Grade Ativada!', 'Ótimo! Agora vamos configurar o timer.');
    } else {
      setGridEnabled(!gridEnabled);
    }
  };

  const handleTimerToggle = () => {
    if (currentStep === 6) {
      const timerModes: ('off' | '3s' | '10s')[] = ['off', '3s', '10s'];
      const currentIndex = timerModes.indexOf(timerMode);
      const nextTimer = timerModes[(currentIndex + 1) % timerModes.length];
      setTimerMode(nextTimer);
      setCurrentStep(7);
      Alert.alert('⏱️ Timer Configurado!', 'Perfeito! Agora grave um vídeo para finalizar.');
    } else {
      const timerModes: ('off' | '3s' | '10s')[] = ['off', '3s', '10s'];
      const currentIndex = timerModes.indexOf(timerMode);
      const nextTimer = timerModes[(currentIndex + 1) % timerModes.length];
      setTimerMode(nextTimer);
    }
  };

  const handleRecord = () => {
    if (currentStep === 7 && cameraMode === 'video') {
      if (!isRecording) {
        setIsRecording(true);
        // Para automaticamente após 5 segundos para demo
        setTimeout(() => {
          setIsRecording(false);
          setGalleryCount(prev => prev + 1);
          Alert.alert(
            '🎥 Vídeo Gravado!',
            'Parabéns! Você concluiu todas as etapas do simulador de câmera!',
            [
              {
                text: 'Fazer Quiz',
                onPress: () => setShowQuiz(true),
              }
            ]
          );
        }, 5000);
      } else {
        setIsRecording(false);
        setGalleryCount(prev => prev + 1);
        Alert.alert(
          '🎥 Vídeo Gravado!',
          'Parabéns! Você concluiu todas as etapas do simulador de câmera!',
          [
            {
              text: 'Fazer Quiz',
              onPress: () => setShowQuiz(true),
            }
          ]
        );
      }
    }
  };

  const handleQuizAnswer = (answer: string) => {
    if (answer === 'B') {
      Alert.alert(
        '🎉 Correto!',
        'O ícone de rotação/troca é usado para alternar entre as câmeras. Excelente!',
        [
          {
            text: 'Continuar',
            onPress: () => {
              updateProgress('camera', 'Fotógrafo Expert', 10);
              Alert.alert(
                '🏆 Medalha Conquistada!',
                'Você ganhou a medalha "Fotógrafo Expert" e 10 pontos!',
                [
                  {
                    text: 'Voltar ao Menu',
                    onPress: () => navigateTo('camera-menu'),
                  }
                ]
              );
            },
          }
        ]
      );
    } else {
      Alert.alert(
        '❌ Incorreto',
        'O ícone de rotação/troca (🔄) é usado para alternar entre câmeras. Tente novamente!',
        [
          {
            text: 'Tentar Novamente',
            onPress: () => setShowQuiz(false),
          }
        ]
      );
    }
  };

  const getFlashIcon = () => {
    switch (flashMode) {
      case 'off': return '⚡️';
      case 'on': return '🔆';
      case 'auto': return '🔄';
      default: return '⚡️';
    }
  };

  const getTimerIcon = () => {
    switch (timerMode) {
      case 'off': return '⏱️';
      case '3s': return '3️⃣';
      case '10s': return '🔟';
      default: return '⏱️';
    }
  };

  if (showQuiz) {
    return (
      <View style={[styles.container, { backgroundColor: colors.background }]}>
        <View style={styles.header}>
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => navigateTo('camera-menu')}
            accessibilityLabel="Voltar ao menu de câmera"
          >
            <Text style={[styles.backIcon, { color: colors.backButton, fontSize: getTextSize(24) }]}>
              ←
            </Text>
          </TouchableOpacity>
          
          <Text
            style={[
              styles.headerTitle,
              {
                color: colors.backButton,
                fontSize: getTextSize(18),
              }
            ]}
          >
            📷 Quiz - Câmera
          </Text>
          
          <View style={{ width: 44 }} />
        </View>

        <View style={styles.quizContainer}>
          <View
            style={[
              styles.quizCard,
              {
                backgroundColor: colors.card,
                borderColor: highContrast ? colors.cardText : 'transparent',
                borderWidth: highContrast ? 2 : 0,
              }
            ]}
          >
            <Text
              style={[
                styles.quizQuestion,
                {
                  color: colors.cardText,
                  fontSize: getTextSize(18),
                }
              ]}
            >
              Qual ícone você usa para alternar entre a câmera frontal e traseira?
            </Text>

            <TouchableOpacity
              style={[
                styles.quizOption,
                {
                  backgroundColor: colors.background,
                  borderColor: colors.cardText,
                }
              ]}
              onPress={() => handleQuizAnswer('A')}
            >
              <Text style={[styles.optionLabel, { fontSize: getTextSize(16) }]}>A)</Text>
              <Text
                style={[
                  styles.optionText,
                  {
                    color: colors.cardText,
                    fontSize: getTextSize(16),
                  }
                ]}
              >
                ⚡ Flash
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[
                styles.quizOption,
                {
                  backgroundColor: colors.background,
                  borderColor: colors.cardText,
                }
              ]}
              onPress={() => handleQuizAnswer('B')}
            >
              <Text style={[styles.optionLabel, { fontSize: getTextSize(16) }]}>B)</Text>
              <Text
                style={[
                  styles.optionText,
                  {
                    color: colors.cardText,
                    fontSize: getTextSize(16),
                  }
                ]}
              >
                🔄 Rotação/Troca
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[
                styles.quizOption,
                {
                  backgroundColor: colors.background,
                  borderColor: colors.cardText,
                }
              ]}
              onPress={() => handleQuizAnswer('C')}
            >
              <Text style={[styles.optionLabel, { fontSize: getTextSize(16) }]}>C)</Text>
              <Text
                style={[
                  styles.optionText,
                  {
                    color: colors.cardText,
                    fontSize: getTextSize(16),
                  }
                ]}
              >
                ⏱️ Timer
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[
                styles.quizOption,
                {
                  backgroundColor: colors.background,
                  borderColor: colors.cardText,
                }
              ]}
              onPress={() => handleQuizAnswer('D')}
            >
              <Text style={[styles.optionLabel, { fontSize: getTextSize(16) }]}>D)</Text>
              <Text
                style={[
                  styles.optionText,
                  {
                    color: colors.cardText,
                    fontSize: getTextSize(16),
                  }
                ]}
              >
                🖼️ Galeria
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    );
  }

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      {/* Cabeçalho da câmera */}
      <View style={styles.cameraHeader}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigateTo('camera-menu')}
          accessibilityLabel="Voltar ao menu de câmera"
        >
          <Text style={[styles.backIcon, { color: colors.backButton, fontSize: getTextSize(24) }]}>
            ←
          </Text>
        </TouchableOpacity>
        
        <View style={styles.topControls}>
          <Animated.View
            style={currentStep === 4 ? { transform: [{ scale: pulseAnim }] } : {}}
          >
            <TouchableOpacity
              style={[
                styles.controlButton,
                {
                  backgroundColor: currentStep === 4 ? colors.controlButtonActive : colors.controlButton,
                }
              ]}
              onPress={handleFlashToggle}
              accessibilityLabel={`Flash: ${flashMode}`}
            >
              <Text style={[styles.controlIcon, { fontSize: getTextSize(20) }]}>
                {getFlashIcon()}
              </Text>
            </TouchableOpacity>
          </Animated.View>

          <Animated.View
            style={currentStep === 6 ? { transform: [{ scale: pulseAnim }] } : {}}
          >
            <TouchableOpacity
              style={[
                styles.controlButton,
                {
                  backgroundColor: currentStep === 6 ? colors.controlButtonActive : colors.controlButton,
                }
              ]}
              onPress={handleTimerToggle}
              accessibilityLabel={`Timer: ${timerMode}`}
            >
              <Text style={[styles.controlIcon, { fontSize: getTextSize(20) }]}>
                {getTimerIcon()}
              </Text>
            </TouchableOpacity>
          </Animated.View>

          <Animated.View
            style={currentStep === 5 ? { transform: [{ scale: pulseAnim }] } : {}}
          >
            <TouchableOpacity
              style={[
                styles.controlButton,
                {
                  backgroundColor: gridEnabled || currentStep === 5 ? colors.controlButtonActive : colors.controlButton,
                }
              ]}
              onPress={handleGridToggle}
              accessibilityLabel={`Grade: ${gridEnabled ? 'ativada' : 'desativada'}`}
            >
              <Text style={[styles.controlIcon, { fontSize: getTextSize(20) }]}>
                📐
              </Text>
            </TouchableOpacity>
          </Animated.View>
        </View>
      </View>

      {/* Instrução da etapa atual */}
      <View
        style={[
          styles.instructionBanner,
          {
            backgroundColor: colors.card,
            borderColor: highContrast ? colors.cardText : 'transparent',
            borderWidth: highContrast ? 2 : 0,
          }
        ]}
      >
        <Text
          style={[
            styles.instructionText,
            {
              color: colors.cardText,
              fontSize: getTextSize(14),
            }
          ]}
        >
          📋 Etapa {currentStep}/7: {stepInstructions[currentStep as keyof typeof stepInstructions]}
        </Text>
      </View>

      {/* Visor da câmera */}
      <View style={styles.viewfinder}>
        <View
          style={[
            styles.cameraPreview,
            { backgroundColor: colors.cameraBackground }
          ]}
        >
          {/* Indicador de câmera */}
          <Text style={[styles.cameraIndicator, { fontSize: getTextSize(64) }]}>
            {isFrontCamera ? '🤳' : '📷'}
          </Text>
          
          {/* Grade de composição */}
          {gridEnabled && (
            <View style={styles.gridOverlay}>
              <View style={styles.gridLines}>
                <View style={styles.gridLineVertical} />
                <View style={styles.gridLineVertical} />
                <View style={styles.gridLineHorizontal} />
                <View style={styles.gridLineHorizontal} />
              </View>
            </View>
          )}

          {/* Indicador de gravação */}
          {isRecording && (
            <View style={styles.recordingIndicator}>
              <View
                style={[
                  styles.recordingDot,
                  { backgroundColor: colors.recordingIndicator }
                ]}
              />
              <Text
                style={[
                  styles.recordingTime,
                  {
                    color: colors.recordingIndicator,
                    fontSize: getTextSize(16),
                  }
                ]}
              >
                REC {formatTime(recordingTime)}
              </Text>
            </View>
          )}

          {/* Modo da câmera */}
          <View style={styles.cameraMode}>
            <Text
              style={[
                styles.cameraModeText,
                {
                  color: colors.backButton,
                  fontSize: getTextSize(16),
                }
              ]}
            >
              {isFrontCamera ? 'Frontal' : 'Traseira'} | {cameraMode === 'photo' ? 'Foto' : 'Vídeo'}
            </Text>
          </View>
        </View>
      </View>

      {/* Controles inferiores */}
      <View style={styles.bottomControls}>
        {/* Galeria */}
        <TouchableOpacity
          style={[
            styles.galleryButton,
            { backgroundColor: colors.galleryButton }
          ]}
          accessibilityLabel={`Galeria: ${galleryCount} itens`}
        >
          <Text style={[styles.galleryIcon, { fontSize: getTextSize(24) }]}>🖼️</Text>
          <Text
            style={[
              styles.galleryCount,
              {
                color: colors.backButton,
                fontSize: getTextSize(12),
              }
            ]}
          >
            {galleryCount}
          </Text>
        </TouchableOpacity>

        {/* Botão de captura/gravação */}
        <Animated.View
          style={[
            styles.captureButtonContainer,
            (currentStep === 1 || currentStep === 7) ? { transform: [{ scale: pulseAnim }] } : {},
          ]}
        >
          <TouchableOpacity
            style={[
              styles.captureButton,
              {
                backgroundColor: colors.captureButton,
                borderColor: isRecording ? colors.recordingIndicator : 'transparent',
                borderWidth: isRecording ? 4 : 0,
              }
            ]}
            onPress={cameraMode === 'photo' ? handleCapture : handleRecord}
            accessibilityLabel={cameraMode === 'photo' ? 'Tirar foto' : 'Gravar vídeo'}
          >
            <View
              style={[
                styles.captureButtonInner,
                {
                  backgroundColor: isRecording ? colors.recordingIndicator : 'transparent',
                  width: isRecording ? 30 : 0,
                  height: isRecording ? 30 : 0,
                }
              ]}
            />
          </TouchableOpacity>
        </Animated.View>

        {/* Botão de alternar câmera */}
        <Animated.View
          style={currentStep === 2 ? { transform: [{ scale: pulseAnim }] } : {}}
        >
          <TouchableOpacity
            style={[
              styles.switchButton,
              {
                backgroundColor: currentStep === 2 ? colors.controlButtonActive : colors.controlButton,
              }
            ]}
            onPress={handleCameraSwitch}
            accessibilityLabel="Alternar câmera"
          >
            <Text style={[styles.switchIcon, { fontSize: getTextSize(24) }]}>🔄</Text>
          </TouchableOpacity>
        </Animated.View>
      </View>

      {/* Seletor de modo */}
      <View style={styles.modeSelector}>
        <Animated.View
          style={currentStep === 3 ? { transform: [{ scale: pulseAnim }] } : {}}
        >
          <TouchableOpacity
            style={[
              styles.modeButton,
              cameraMode === 'photo' && styles.modeButtonActive,
              {
                backgroundColor: cameraMode === 'photo' ? colors.controlButtonActive : colors.controlButton,
              }
            ]}
            onPress={() => handleModeSwitch('photo')}
            accessibilityLabel="Modo foto"
          >
            <Text
              style={[
                styles.modeButtonText,
                {
                  color: colors.backButton,
                  fontSize: getTextSize(16),
                }
              ]}
            >
              Foto
            </Text>
          </TouchableOpacity>
        </Animated.View>

        <Animated.View
          style={currentStep === 3 ? { transform: [{ scale: pulseAnim }] } : {}}
        >
          <TouchableOpacity
            style={[
              styles.modeButton,
              cameraMode === 'video' && styles.modeButtonActive,
              {
                backgroundColor: cameraMode === 'video' ? colors.controlButtonActive : colors.controlButton,
              }
            ]}
            onPress={() => handleModeSwitch('video')}
            accessibilityLabel="Modo vídeo"
          >
            <Text
              style={[
                styles.modeButtonText,
                {
                  color: colors.backButton,
                  fontSize: getTextSize(16),
                }
              ]}
            >
              Vídeo
            </Text>
          </TouchableOpacity>
        </Animated.View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  cameraHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 10,
  },
  backButton: {
    width: 44,
    height: 44,
    justifyContent: 'center',
    alignItems: 'center',
  },
  backIcon: {
    fontWeight: 'bold',
    fontFamily: 'System',
  },
  topControls: {
    flexDirection: 'row',
    gap: 16,
  },
  controlButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center',
  },
  controlIcon: {
    color: '#FFFFFF',
  },
  instructionBanner: {
    marginHorizontal: 20,
    padding: 12,
    borderRadius: 8,
    marginBottom: 16,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.22,
    shadowRadius: 2.22,
  },
  instructionText: {
    textAlign: 'center',
    fontWeight: '600',
    fontFamily: 'System',
  },
  viewfinder: {
    flex: 1,
    marginHorizontal: 20,
    borderRadius: 20,
    overflow: 'hidden',
    marginBottom: 20,
  },
  cameraPreview: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  cameraIndicator: {
    color: '#FFFFFF',
    opacity: 0.5,
  },
  gridOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  gridLines: {
    flex: 1,
    position: 'relative',
  },
  gridLineVertical: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    width: 1,
    backgroundColor: '#FFFFFF',
    opacity: 0.5,
  },
  gridLineHorizontal: {
    position: 'absolute',
    left: 0,
    right: 0,
    height: 1,
    backgroundColor: '#FFFFFF',
    opacity: 0.5,
  },
  recordingIndicator: {
    position: 'absolute',
    top: 20,
    left: 20,
    flexDirection: 'row',
    alignItems: 'center',
  },
  recordingDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    marginRight: 8,
  },
  recordingTime: {
    fontWeight: 'bold',
    fontFamily: 'System',
  },
  cameraMode: {
    position: 'absolute',
    bottom: 20,
    left: 20,
  },
  cameraModeText: {
    fontWeight: '600',
    fontFamily: 'System',
  },
  bottomControls: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 40,
    paddingBottom: 20,
  },
  galleryButton: {
    width: 60,
    height: 60,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  galleryIcon: {
    color: '#FFFFFF',
  },
  galleryCount: {
    position: 'absolute',
    top: 4,
    right: 4,
    backgroundColor: '#EF4444',
    color: '#FFFFFF',
    borderRadius: 8,
    paddingHorizontal: 4,
    paddingVertical: 2,
    fontSize: 10,
    fontWeight: 'bold',
    minWidth: 16,
    textAlign: 'center',
  },
  captureButtonContainer: {
    alignItems: 'center',
  },
  captureButton: {
    width: 80,
    height: 80,
    borderRadius: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  captureButtonInner: {
    borderRadius: 4,
  },
  switchButton: {
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
  },
  switchIcon: {
    color: '#FFFFFF',
  },
  modeSelector: {
    flexDirection: 'row',
    justifyContent: 'center',
    paddingBottom: 20,
    gap: 20,
  },
  modeButton: {
    paddingHorizontal: 20,
    paddingVertical: 8,
    borderRadius: 20,
    minWidth: 80,
    alignItems: 'center',
  },
  modeButtonActive: {},
  modeButtonText: {
    fontWeight: '600',
    fontFamily: 'System',
  },
  quizContainer: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: 20,
  },
  quizCard: {
    borderRadius: 16,
    padding: 24,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  quizQuestion: {
    fontWeight: 'bold',
    marginBottom: 24,
    textAlign: 'center',
    lineHeight: 26,
    fontFamily: 'System',
  },
  quizOption: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderRadius: 12,
    borderWidth: 2,
    marginBottom: 12,
  },
  optionLabel: {
    fontWeight: 'bold',
    marginRight: 12,
    color: '#6366F1',
    fontFamily: 'System',
  },
  optionText: {
    flex: 1,
    fontFamily: 'System',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 15,
  },
  headerTitle: {
    fontWeight: 'bold',
    fontFamily: 'System',
  },
});

export default CameraSimulation;