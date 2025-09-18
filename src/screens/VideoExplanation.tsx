import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from 'react-native';

interface VideoExplanationProps {
  navigateTo: (screen: string) => void;
  appState: any;
  moduleType: 'calls' | 'messages' | 'security' | 'camera';
}

const VideoExplanation: React.FC<VideoExplanationProps> = ({
  navigateTo,
  appState,
  moduleType
}) => {
  const { highContrast, largeText } = appState;
  const [isPlaying, setIsPlaying] = useState(false);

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
        playButton: '#FF0000',
        actionButton: '#00FF00',
      };
    }
    return {
      background: '#F8FAFC',
      card: '#FFFFFF',
      cardText: '#1F2937',
      header: '#1F2937',
      backButton: '#6B7280',
      playButton: '#EF4444',
      actionButton: '#22C55E',
    };
  };

  const colors = getColors();

  const videoConfig = {
    calls: {
      title: 'Como Fazer e Receber Chamadas',
      duration: '5:30',
      description: 'Aprenda os conceitos básicos sobre como fazer e receber chamadas no seu celular.',
      topics: [
        '📞 Como discar um número',
        '📱 Como atender uma chamada',
        '🔴 Como encerrar ligações',
        '🔊 Controles de volume',
        '📋 Lista de contatos',
      ],
      nextStep: 'calls',
      nextStepText: 'Praticar no Simulador',
    },
    messages: {
      title: 'WhatsApp para Iniciantes',
      duration: '8:15',
      description: 'Descubra como usar o WhatsApp para se comunicar com família e amigos.',
      topics: [
        '💬 Enviando mensagens de texto',
        '🎤 Gravando mensagens de áudio',
        '📷 Enviando fotos e vídeos',
        '📎 Compartilhando arquivos',
        '😊 Usando emojis',
      ],
      nextStep: 'messages',
      nextStepText: 'Praticar no Simulador',
    },
    security: {
      title: 'Segurança Digital e Golpes',
      duration: '6:45',
      description: 'Mantenha-se seguro online e aprenda a identificar tentativas de golpes.',
      topics: [
        '🔐 Senhas seguras',
        '⚠️ Golpes mais comuns',
        '🛡️ Proteção de dados pessoais',
        '📧 Emails suspeitos',
        '💳 Segurança bancária',
      ],
      nextStep: 'security',
      nextStepText: 'Jogar Minijogo',
    },
    camera: {
      title: 'Usando a Câmera do Celular',
      duration: '7:20',
      description: 'Aprenda a tirar fotos e gravar vídeos com qualidade no seu smartphone.',
      topics: [
        '📸 Tirando fotos básicas',
        '🎥 Gravando vídeos',
        '🔄 Câmera frontal e traseira',
        '⚡ Configurações de flash',
        '📱 Organizando fotos',
      ],
      nextStep: 'camera',
      nextStepText: 'Praticar no Simulador',
    },
  };

  const config = videoConfig[moduleType];
  const menuScreen = `${moduleType}-menu`;

  const togglePlayPause = () => {
    setIsPlaying(!isPlaying);
  };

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
          onPress={() => navigateTo(menuScreen)}
          accessibilityLabel="Voltar ao menu do módulo"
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
              fontSize: getTextSize(18),
            }
          ]}
        >
          📺 Vídeo Explicativo
        </Text>
        
        <View style={{ width: 44 }} />
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Player de vídeo simulado */}
        <View
          style={[
            styles.videoPlayer,
            {
              backgroundColor: colors.card,
              borderColor: highContrast ? colors.cardText : 'transparent',
              borderWidth: highContrast ? 2 : 0,
            }
          ]}
        >
          <View style={styles.videoPreview}>
            <Text style={[styles.videoIcon, { fontSize: getTextSize(64) }]}>
              📹
            </Text>
            
            <TouchableOpacity
              style={[
                styles.playButton,
                {
                  backgroundColor: colors.playButton,
                  borderColor: highContrast ? colors.card : 'transparent',
                  borderWidth: highContrast ? 3 : 0,
                }
              ]}
              onPress={togglePlayPause}
              accessibilityLabel={isPlaying ? "Pausar vídeo" : "Reproduzir vídeo"}
            >
              <Text style={[styles.playIcon, { fontSize: getTextSize(32) }]}>
                {isPlaying ? '⏸️' : '▶️'}
              </Text>
            </TouchableOpacity>
          </View>
          
          {/* Barra de progresso simulada */}
          <View style={styles.progressContainer}>
            <View
              style={[
                styles.progressBar,
                {
                  backgroundColor: highContrast ? '#333333' : '#E5E7EB',
                  borderColor: highContrast ? colors.cardText : 'transparent',
                  borderWidth: highContrast ? 1 : 0,
                }
              ]}
            >
              <View
                style={[
                  styles.progressFill,
                  {
                    width: isPlaying ? '45%' : '0%',
                    backgroundColor: colors.playButton,
                  }
                ]}
              />
            </View>
            <Text
              style={[
                styles.durationText,
                {
                  color: colors.cardText,
                  fontSize: getTextSize(14),
                }
              ]}
            >
              {isPlaying ? '2:15' : '0:00'} / {config.duration}
            </Text>
          </View>
        </View>

        {/* Informações do vídeo */}
        <View
          style={[
            styles.videoInfo,
            {
              backgroundColor: colors.card,
              borderColor: highContrast ? colors.cardText : 'transparent',
              borderWidth: highContrast ? 2 : 0,
            }
          ]}
        >
          <Text
            style={[
              styles.videoTitle,
              {
                color: colors.cardText,
                fontSize: getTextSize(20),
              }
            ]}
          >
            {config.title}
          </Text>
          
          <View style={styles.videoMeta}>
            <Text
              style={[
                styles.videoDuration,
                {
                  color: colors.cardText,
                  fontSize: getTextSize(14),
                }
              ]}
            >
              ⏱️ Duração: {config.duration}
            </Text>
          </View>
          
          <Text
            style={[
              styles.videoDescription,
              {
                color: colors.cardText,
                fontSize: getTextSize(16),
              }
            ]}
          >
            {config.description}
          </Text>
        </View>

        {/* Tópicos abordados */}
        <View
          style={[
            styles.topicsCard,
            {
              backgroundColor: colors.card,
              borderColor: highContrast ? colors.cardText : 'transparent',
              borderWidth: highContrast ? 2 : 0,
            }
          ]}
        >
          <Text
            style={[
              styles.topicsTitle,
              {
                color: colors.cardText,
                fontSize: getTextSize(18),
              }
            ]}
          >
            📋 Tópicos Abordados
          </Text>
          
          {config.topics.map((topic, index) => (
            <View key={index} style={styles.topicItem}>
              <Text
                style={[
                  styles.topicText,
                  {
                    color: colors.cardText,
                    fontSize: getTextSize(16),
                  }
                ]}
              >
                {topic}
              </Text>
            </View>
          ))}
        </View>

        {/* Botões de ação */}
        <View style={styles.actionsContainer}>
          <TouchableOpacity
            style={[
              styles.actionButton,
              {
                backgroundColor: colors.actionButton,
                borderColor: highContrast ? '#000000' : 'transparent',
                borderWidth: highContrast ? 3 : 0,
              }
            ]}
            onPress={() => navigateTo(config.nextStep)}
            accessibilityLabel={`Ir para ${config.nextStepText}`}
          >
            <Text
              style={[
                styles.actionButtonText,
                {
                  color: '#FFFFFF',
                  fontSize: getTextSize(18),
                }
              ]}
            >
              🎯 {config.nextStepText}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.secondaryButton,
              {
                backgroundColor: 'transparent',
                borderColor: colors.actionButton,
                borderWidth: 2,
              }
            ]}
            onPress={() => navigateTo(menuScreen)}
            accessibilityLabel="Voltar ao menu"
          >
            <Text
              style={[
                styles.secondaryButtonText,
                {
                  color: colors.actionButton,
                  fontSize: getTextSize(16),
                }
              ]}
            >
              ← Voltar ao Menu
            </Text>
          </TouchableOpacity>
        </View>

        {/* Dica */}
        <View
          style={[
            styles.tipCard,
            {
              backgroundColor: colors.card,
              borderColor: highContrast ? colors.cardText : 'transparent',
              borderWidth: highContrast ? 2 : 0,
            }
          ]}
        >
          <Text style={[styles.tipIcon, { fontSize: getTextSize(24) }]}>
            💡
          </Text>
          <Text
            style={[
              styles.tipTitle,
              {
                color: colors.cardText,
                fontSize: getTextSize(16),
              }
            ]}
          >
            Dica de Aprendizado
          </Text>
          <Text
            style={[
              styles.tipText,
              {
                color: colors.cardText,
                fontSize: getTextSize(14),
              }
            ]}
          >
            Após assistir ao vídeo, pratique no simulador para fixar o aprendizado. 
            Você pode assistir quantas vezes quiser!
          </Text>
        </View>
      </ScrollView>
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
  content: {
    flex: 1,
    paddingHorizontal: 20,
  },
  videoPlayer: {
    borderRadius: 16,
    marginBottom: 16,
    overflow: 'hidden',
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  videoPreview: {
    height: 200,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#000000',
    position: 'relative',
  },
  videoIcon: {
    position: 'absolute',
    color: '#FFFFFF',
    opacity: 0.3,
  },
  playButton: {
    width: 80,
    height: 80,
    borderRadius: 40,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  playIcon: {
    color: '#FFFFFF',
    marginLeft: 4,
  },
  progressContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  progressBar: {
    flex: 1,
    height: 4,
    borderRadius: 2,
    marginRight: 12,
  },
  progressFill: {
    height: '100%',
    borderRadius: 2,
  },
  durationText: {
    fontWeight: '500',
    fontFamily: 'System',
  },
  videoInfo: {
    borderRadius: 12,
    padding: 20,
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
  videoTitle: {
    fontWeight: 'bold',
    marginBottom: 12,
    fontFamily: 'System',
  },
  videoMeta: {
    marginBottom: 12,
  },
  videoDuration: {
    opacity: 0.7,
    fontFamily: 'System',
  },
  videoDescription: {
    lineHeight: 24,
    fontFamily: 'System',
  },
  topicsCard: {
    borderRadius: 12,
    padding: 20,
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
  topicsTitle: {
    fontWeight: 'bold',
    marginBottom: 16,
    fontFamily: 'System',
  },
  topicItem: {
    marginBottom: 8,
  },
  topicText: {
    fontFamily: 'System',
  },
  actionsContainer: {
    marginBottom: 16,
  },
  actionButton: {
    paddingVertical: 16,
    paddingHorizontal: 24,
    borderRadius: 25,
    alignItems: 'center',
    marginBottom: 12,
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  actionButtonText: {
    fontWeight: 'bold',
    fontFamily: 'System',
  },
  secondaryButton: {
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 20,
    alignItems: 'center',
  },
  secondaryButtonText: {
    fontWeight: '600',
    fontFamily: 'System',
  },
  tipCard: {
    borderRadius: 12,
    padding: 20,
    alignItems: 'center',
    marginBottom: 20,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.22,
    shadowRadius: 2.22,
  },
  tipIcon: {
    marginBottom: 12,
  },
  tipTitle: {
    fontWeight: 'bold',
    marginBottom: 8,
    textAlign: 'center',
    fontFamily: 'System',
  },
  tipText: {
    textAlign: 'center',
    lineHeight: 22,
    fontFamily: 'System',
  },
});

export default VideoExplanation;