import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from 'react-native';

interface ModuleMenuProps {
  navigateTo: (screen: string) => void;
  appState: any;
  moduleType: 'calls' | 'messages' | 'security' | 'camera';
}

const ModuleMenu: React.FC<ModuleMenuProps> = ({ navigateTo, appState, moduleType }) => {
  const { highContrast, largeText, userProgress } = appState;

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
        disabled: '#666666',
      };
    }
    return {
      background: '#F8FAFC',
      card: '#FFFFFF',
      cardText: '#1F2937',
      header: '#1F2937',
      backButton: '#6B7280',
      disabled: '#9CA3AF',
    };
  };

  const colors = getColors();

  const moduleConfig = {
    calls: {
      title: 'Chamadas',
      emoji: '📞',
      color: '#22C55E',
      videoScreen: 'video-calls',
      simulatorScreen: 'calls',
      quizScreen: 'quiz-calls',
      videoTitle: 'Como Fazer e Receber Chamadas',
      videoDuration: '5:30',
    },
    messages: {
      title: 'Mensagens/WhatsApp',
      emoji: '💬',
      color: '#3B82F6',
      videoScreen: 'video-messages',
      simulatorScreen: 'messages',
      quizScreen: 'quiz-messages',
      videoTitle: 'WhatsApp para Iniciantes',
      videoDuration: '8:15',
    },
    security: {
      title: 'Redes Sociais e Segurança',
      emoji: '🔐',
      color: '#EF4444',
      videoScreen: 'video-security',
      simulatorScreen: 'security',
      quizScreen: 'quiz-security',
      videoTitle: 'Segurança Digital e Golpes',
      videoDuration: '6:45',
    },
    camera: {
      title: 'Câmera e Fotos',
      emoji: '📷',
      color: '#8B5CF6',
      videoScreen: 'video-camera',
      simulatorScreen: 'camera',
      quizScreen: 'quiz-camera',
      videoTitle: 'Usando a Câmera do Celular',
      videoDuration: '7:20',
    },
  };

  const config = moduleConfig[moduleType];
  const isModuleCompleted = userProgress.completedModules.includes(moduleType);
  const isQuizUnlocked = isModuleCompleted;

  const menuOptions = [
    {
      id: 'simulator',
      title: 'Simulador',
      emoji: '🎯',
      color: '#3B82F6',
      description: 'Ambiente de prática interativo',
      screen: config.simulatorScreen,
      disabled: false,
    },
    {
      id: 'quiz',
      title: 'Quiz',
      emoji: '❓',
      color: '#F59E0B',
      description: 'Teste de conhecimentos',
      screen: config.quizScreen,
      disabled: !isQuizUnlocked,
    },
    {
      id: 'video',
      title: 'Vídeo Explicativo',
      emoji: '📺',
      color: '#8B5CF6',
      description: 'Conteúdo educativo',
      screen: config.videoScreen,
      disabled: false,
    },
  ];

  const renderOptionCard = (option: any) => (
    <TouchableOpacity
      key={option.id}
      style={[
        styles.optionCard,
        {
          backgroundColor: option.disabled ? colors.disabled : colors.card,
          borderColor: highContrast ? colors.cardText : 'transparent',
          borderWidth: highContrast ? 2 : 0,
          opacity: option.disabled ? 0.6 : 1,
        }
      ]}
      onPress={() => !option.disabled && navigateTo(option.screen)}
      disabled={option.disabled}
      accessibilityLabel={`${option.title}: ${option.description}`}
      accessibilityHint={option.disabled ? 'Complete o simulador primeiro' : 'Toque para acessar'}
    >
      <View style={[styles.cardHeader, { backgroundColor: option.color }]}>
        <Text style={[styles.optionEmoji, { fontSize: getTextSize(40) }]}>
          {option.emoji}
        </Text>
        {option.disabled && (
          <Text style={[styles.lockIcon, { fontSize: getTextSize(24) }]}>
            🔒
          </Text>
        )}
      </View>
      
      <View style={styles.cardContent}>
        <Text
          style={[
            styles.optionTitle,
            {
              color: option.disabled ? colors.disabled : colors.cardText,
              fontSize: getTextSize(18),
            }
          ]}
        >
          {option.title}
        </Text>
        <Text
          style={[
            styles.optionDescription,
            {
              color: option.disabled ? colors.disabled : colors.cardText,
              fontSize: getTextSize(14),
            }
          ]}
        >
          {option.description}
        </Text>
        {option.disabled && (
          <Text
            style={[
              styles.disabledText,
              {
                color: colors.disabled,
                fontSize: getTextSize(12),
              }
            ]}
          >
            Complete o simulador primeiro
          </Text>
        )}
      </View>
    </TouchableOpacity>
  );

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
          onPress={() => navigateTo('menu')}
          accessibilityLabel="Voltar ao menu principal"
        >
          <Text style={[styles.backIcon, { color: colors.backButton, fontSize: getTextSize(24) }]}>
            ←
          </Text>
        </TouchableOpacity>
        
        <View style={styles.headerContent}>
          <View style={[styles.moduleIcon, { backgroundColor: config.color }]}>
            <Text style={[styles.headerEmoji, { fontSize: getTextSize(32) }]}>
              {config.emoji}
            </Text>
          </View>
          <Text
            style={[
              styles.headerTitle,
              {
                color: colors.header,
                fontSize: getTextSize(20),
                borderColor: highContrast ? colors.header : 'transparent',
                borderWidth: highContrast ? 2 : 0,
                padding: highContrast ? 8 : 0,
              }
            ]}
          >
            {config.title}
          </Text>
          {isModuleCompleted && (
            <Text style={[styles.completedBadge, { fontSize: getTextSize(16) }]}>
              ✓ Concluído
            </Text>
          )}
        </View>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Opções do módulo */}
        <View style={styles.optionsContainer}>
          {menuOptions.map(renderOptionCard)}
        </View>

        {/* Dica educativa */}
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
          <Text
            style={[
              styles.tipIcon,
              { fontSize: getTextSize(24) }
            ]}
          >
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
            Para melhor aproveitamento, recomendamos a ordem:{'\n'}
            📺 Vídeo → 🎯 Simulador → ❓ Quiz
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
    marginRight: 15,
  },
  backIcon: {
    fontWeight: 'bold',
    fontFamily: 'System',
  },
  headerContent: {
    flex: 1,
    alignItems: 'center',
  },
  moduleIcon: {
    width: 64,
    height: 64,
    borderRadius: 32,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  headerEmoji: {
    textAlign: 'center',
  },
  headerTitle: {
    fontWeight: 'bold',
    textAlign: 'center',
    fontFamily: 'System',
  },
  completedBadge: {
    color: '#22C55E',
    fontWeight: 'bold',
    marginTop: 4,
    fontFamily: 'System',
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
  },
  optionsContainer: {
    marginBottom: 20,
  },
  optionCard: {
    marginBottom: 16,
    borderRadius: 12,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  cardHeader: {
    height: 100,
    borderTopLeftRadius: 12,
    borderTopRightRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  optionEmoji: {
    textAlign: 'center',
  },
  lockIcon: {
    position: 'absolute',
    top: 12,
    right: 12,
    color: '#FFFFFF',
  },
  cardContent: {
    padding: 16,
  },
  optionTitle: {
    fontWeight: 'bold',
    marginBottom: 4,
    fontFamily: 'System',
  },
  optionDescription: {
    opacity: 0.8,
    fontFamily: 'System',
  },
  disabledText: {
    marginTop: 8,
    fontStyle: 'italic',
    fontFamily: 'System',
  },
  tipCard: {
    padding: 16,
    borderRadius: 12,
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
    textAlign: 'center',
    marginBottom: 8,
  },
  tipTitle: {
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 8,
    fontFamily: 'System',
  },
  tipText: {
    textAlign: 'center',
    lineHeight: 20,
    fontFamily: 'System',
  },
});

export default ModuleMenu;