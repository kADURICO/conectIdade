import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  TextInput,
  Alert,
} from 'react-native';

interface CallsSimulationProps {
  navigateTo: (screen: string) => void;
  updateProgress: (moduleId: string, medal?: string, points?: number) => void;
  appState: any;
}

const CallsSimulation: React.FC<CallsSimulationProps> = ({
  navigateTo,
  updateProgress,
  appState
}) => {
  const { highContrast, largeText } = appState;
  const [phoneNumber, setPhoneNumber] = useState('');
  const [callState, setCallState] = useState<'dialing' | 'calling' | 'idle'>('idle');
  const [showQuiz, setShowQuiz] = useState(false);
  const [quizAnswer, setQuizAnswer] = useState<string>('');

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
        callButton: '#00FF00',
        endCallButton: '#FF0000',
        inputBorder: '#FFFFFF',
        inputText: '#000000',
      };
    }
    return {
      background: '#F8FAFC',
      card: '#FFFFFF',
      cardText: '#1F2937',
      header: '#1F2937',
      backButton: '#6B7280',
      callButton: '#22C55E',
      endCallButton: '#EF4444',
      inputBorder: '#D1D5DB',
      inputText: '#1F2937',
    };
  };

  const colors = getColors();

  const handleCall = () => {
    if (phoneNumber.length < 8) {
      Alert.alert('Número Inválido', 'Digite um número com pelo menos 8 dígitos.');
      return;
    }

    setCallState('dialing');
    
    // Simula 3 segundos de discagem
    setTimeout(() => {
      setCallState('calling');
    }, 3000);
  };

  const handleEndCall = () => {
    setCallState('idle');
    setShowQuiz(true);
  };

  const handleQuizAnswer = (answer: string) => {
    setQuizAnswer(answer);
    
    if (answer === 'B') {
      Alert.alert(
        '🎉 Correto!',
        'O botão vermelho serve para encerrar a ligação. Parabéns!',
        [
          {
            text: 'Continuar',
            onPress: () => {
              updateProgress('calls', 'Primeira Chamada', 10);
              Alert.alert(
                '🏆 Medalha Conquistada!',
                'Você ganhou a medalha "Primeira Chamada" e 10 pontos!',
                [
                  {
                    text: 'Voltar ao Menu',
                    onPress: () => navigateTo('calls-menu'),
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
        'O botão vermelho é usado para encerrar ligações. Tente novamente!',
        [
          {
            text: 'Tentar Novamente',
            onPress: () => setShowQuiz(false),
          }
        ]
      );
    }
  };

  if (showQuiz) {
    return (
      <View style={[styles.container, { backgroundColor: colors.background }]}>
        <View style={styles.header}>
          <TouchableOpacity
            style={[
              styles.backButton,
              {
                borderColor: highContrast ? colors.backButton : 'transparent',
                borderWidth: highContrast ? 2 : 0,
              }
            ]}
            onPress={() => navigateTo('calls-menu')}
            accessibilityLabel="Voltar ao menu de chamadas"
          >
            <Text style={[styles.backIcon, { color: colors.backButton, fontSize: getTextSize(24) }]}>
              ←
            </Text>
          </TouchableOpacity>
          
          <Text
            style={[
              styles.headerTitle,
              {
                color: colors.header,
                fontSize: getTextSize(20),
              }
            ]}
          >
            📞 Quiz - Chamadas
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
              Qual é a função do botão vermelho durante uma ligação?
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
                Aumentar o volume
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
                Encerrar a ligação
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
                Colocar no viva-voz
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
                Silenciar o microfone
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    );
  }

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      {/* Cabeçalho */}
      <View style={styles.header}>
        <TouchableOpacity
          style={[
            styles.backButton,
            {
              borderColor: highContrast ? colors.backButton : 'transparent',
              borderWidth: highContrast ? 2 : 0,
            }
          ]}
          onPress={() => navigateTo('calls-menu')}
          accessibilityLabel="Voltar ao menu de chamadas"
        >
          <Text style={[styles.backIcon, { color: colors.backButton, fontSize: getTextSize(24) }]}>
            ←
          </Text>
        </TouchableOpacity>
        
        <Text
          style={[
            styles.headerTitle,
            {
              color: colors.header,
              fontSize: getTextSize(20),
            }
          ]}
        >
          📞 Simulador de Chamadas
        </Text>
        
        <View style={{ width: 44 }} />
      </View>

      {callState === 'idle' && (
        <View style={styles.dialerContainer}>
          <View
            style={[
              styles.dialerCard,
              {
                backgroundColor: colors.card,
                borderColor: highContrast ? colors.cardText : 'transparent',
                borderWidth: highContrast ? 2 : 0,
              }
            ]}
          >
            <Text
              style={[
                styles.dialerTitle,
                {
                  color: colors.cardText,
                  fontSize: getTextSize(20),
                }
              ]}
            >
              💡 Digite um número para ligar
            </Text>

            <TextInput
              style={[
                styles.phoneInput,
                {
                  borderColor: colors.inputBorder,
                  color: colors.inputText,
                  fontSize: getTextSize(24),
                  backgroundColor: highContrast ? '#FFFFFF' : colors.card,
                }
              ]}
              value={phoneNumber}
              onChangeText={setPhoneNumber}
              placeholder="(11) 99999-9999"
              placeholderTextColor={highContrast ? '#666666' : '#9CA3AF'}
              keyboardType="phone-pad"
              maxLength={15}
              accessibilityLabel="Campo para digitar número de telefone"
            />

            <TouchableOpacity
              style={[
                styles.callButton,
                {
                  backgroundColor: colors.callButton,
                  borderColor: highContrast ? '#000000' : 'transparent',
                  borderWidth: highContrast ? 3 : 0,
                }
              ]}
              onPress={handleCall}
              accessibilityLabel="Botão para fazer ligação"
            >
              <Text style={[styles.callIcon, { fontSize: getTextSize(32) }]}>📞</Text>
              <Text
                style={[
                  styles.callButtonText,
                  {
                    color: '#FFFFFF',
                    fontSize: getTextSize(20),
                  }
                ]}
              >
                Ligar
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      )}

      {callState === 'dialing' && (
        <View style={styles.callingContainer}>
          <View
            style={[
              styles.callingCard,
              {
                backgroundColor: colors.card,
                borderColor: highContrast ? colors.cardText : 'transparent',
                borderWidth: highContrast ? 2 : 0,
              }
            ]}
          >
            <Text style={[styles.callingIcon, { fontSize: getTextSize(64) }]}>📞</Text>
            <Text
              style={[
                styles.callingText,
                {
                  color: colors.cardText,
                  fontSize: getTextSize(24),
                }
              ]}
            >
              Ligando...
            </Text>
            <Text
              style={[
                styles.callingNumber,
                {
                  color: colors.cardText,
                  fontSize: getTextSize(20),
                }
              ]}
            >
              {phoneNumber}
            </Text>
          </View>
        </View>
      )}

      {callState === 'calling' && (
        <View style={styles.callingContainer}>
          <View
            style={[
              styles.callingCard,
              {
                backgroundColor: colors.card,
                borderColor: highContrast ? colors.cardText : 'transparent',
                borderWidth: highContrast ? 2 : 0,
              }
            ]}
          >
            <Text style={[styles.callingIcon, { fontSize: getTextSize(64) }]}>👤</Text>
            <Text
              style={[
                styles.callingText,
                {
                  color: colors.cardText,
                  fontSize: getTextSize(24),
                }
              ]}
            >
              Chamada em andamento
            </Text>
            <Text
              style={[
                styles.callingNumber,
                {
                  color: colors.cardText,
                  fontSize: getTextSize(18),
                }
              ]}
            >
              {phoneNumber}
            </Text>
            <Text
              style={[
                styles.callDuration,
                {
                  color: colors.cardText,
                  fontSize: getTextSize(16),
                }
              ]}
            >
              00:15
            </Text>

            <TouchableOpacity
              style={[
                styles.endCallButton,
                {
                  backgroundColor: colors.endCallButton,
                  borderColor: highContrast ? '#000000' : 'transparent',
                  borderWidth: highContrast ? 3 : 0,
                }
              ]}
              onPress={handleEndCall}
              accessibilityLabel="Botão para encerrar ligação"
            >
              <Text style={[styles.endCallIcon, { fontSize: getTextSize(32) }]}>📞</Text>
            </TouchableOpacity>

            <Text
              style={[
                styles.endCallHint,
                {
                  color: colors.cardText,
                  fontSize: getTextSize(14),
                }
              ]}
            >
              Toque no botão vermelho para encerrar
            </Text>
          </View>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 15,
  },
  backButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center',
  },
  backIcon: {
    fontWeight: 'bold',
    fontFamily: 'System',
  },
  headerTitle: {
    fontWeight: 'bold',
    fontFamily: 'System',
  },
  dialerContainer: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: 20,
  },
  dialerCard: {
    borderRadius: 16,
    padding: 24,
    alignItems: 'center',
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  dialerTitle: {
    fontWeight: 'bold',
    marginBottom: 24,
    textAlign: 'center',
    fontFamily: 'System',
  },
  phoneInput: {
    width: '100%',
    borderWidth: 2,
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    textAlign: 'center',
    marginBottom: 24,
    fontFamily: 'System',
  },
  callButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingVertical: 16,
    borderRadius: 25,
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  callIcon: {
    marginRight: 12,
  },
  callButtonText: {
    fontWeight: 'bold',
    fontFamily: 'System',
  },
  callingContainer: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: 20,
  },
  callingCard: {
    borderRadius: 16,
    padding: 32,
    alignItems: 'center',
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  callingIcon: {
    marginBottom: 16,
  },
  callingText: {
    fontWeight: 'bold',
    marginBottom: 8,
    textAlign: 'center',
    fontFamily: 'System',
  },
  callingNumber: {
    marginBottom: 8,
    textAlign: 'center',
    fontFamily: 'System',
  },
  callDuration: {
    marginBottom: 32,
    textAlign: 'center',
    fontWeight: '600',
    fontFamily: 'System',
  },
  endCallButton: {
    width: 80,
    height: 80,
    borderRadius: 40,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  endCallIcon: {
    color: '#FFFFFF',
  },
  endCallHint: {
    textAlign: 'center',
    opacity: 0.7,
    fontStyle: 'italic',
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
});

export default CallsSimulation;