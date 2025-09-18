import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Dimensions,
} from 'react-native';

interface ProgressScreenProps {
  navigateTo: (screen: string) => void;
  appState: any;
}

const { width } = Dimensions.get('window');

const ProgressScreen: React.FC<ProgressScreenProps> = ({ navigateTo, appState }) => {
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
        progress: '#00FF00',
        medal: '#FFD700',
      };
    }
    return {
      background: '#F8FAFC',
      card: '#FFFFFF',
      cardText: '#1F2937',
      header: '#1F2937',
      backButton: '#6B7280',
      progress: '#22C55E',
      medal: '#F59E0B',
    };
  };

  const colors = getColors();

  const totalModules = 4;
  const completedModules = userProgress.completedModules.length;
  const progressPercentage = (completedModules / totalModules) * 100;

  const availableMedals = [
    { id: 'Primeira Chamada', emoji: '📞', description: 'Completou o simulador de chamadas' },
    { id: 'Mestre das Mensagens', emoji: '💬', description: 'Completou o simulador de WhatsApp' },
    { id: 'Guardião Digital', emoji: '🔐', description: 'Acertou 3+ no jogo de segurança' },
    { id: 'Fotógrafo Expert', emoji: '📷', description: 'Completou o simulador de câmera' },
  ];

  const renderProgressBar = () => (
    <View style={styles.progressContainer}>
      <View
        style={[
          styles.progressBarBg,
          {
            backgroundColor: highContrast ? '#333333' : '#E5E7EB',
            borderColor: highContrast ? colors.cardText : 'transparent',
            borderWidth: highContrast ? 1 : 0,
          }
        ]}
      >
        <View
          style={[
            styles.progressBarFill,
            {
              width: `${progressPercentage}%`,
              backgroundColor: colors.progress,
            }
          ]}
        />
      </View>
      <Text
        style={[
          styles.progressText,
          {
            color: colors.cardText,
            fontSize: getTextSize(16),
          }
        ]}
      >
        {Math.round(progressPercentage)}% Concluído
      </Text>
    </View>
  );

  const renderMedalCard = (medal: any) => {
    const isEarned = userProgress.medals.includes(medal.id);
    
    return (
      <View
        key={medal.id}
        style={[
          styles.medalCard,
          {
            backgroundColor: colors.card,
            borderColor: highContrast ? colors.cardText : 'transparent',
            borderWidth: highContrast ? 2 : 0,
            opacity: isEarned ? 1 : 0.4,
          }
        ]}
      >
        <Text style={[styles.medalEmoji, { fontSize: getTextSize(32) }]}>
          {isEarned ? medal.emoji : '🏆'}
        </Text>
        <Text
          style={[
            styles.medalTitle,
            {
              color: colors.cardText,
              fontSize: getTextSize(14),
            }
          ]}
        >
          {medal.id}
        </Text>
        <Text
          style={[
            styles.medalDescription,
            {
              color: colors.cardText,
              fontSize: getTextSize(10),
            }
          ]}
        >
          {medal.description}
        </Text>
        {isEarned && (
          <Text style={[styles.earnedBadge, { fontSize: getTextSize(12) }]}>
            ✓ Conquistada
          </Text>
        )}
      </View>
    );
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
          onPress={() => navigateTo('menu')}
          accessibilityLabel="Voltar ao menu principal"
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
              fontSize: getTextSize(24),
              borderColor: highContrast ? colors.header : 'transparent',
              borderWidth: highContrast ? 2 : 0,
              padding: highContrast ? 10 : 0,
            }
          ]}
        >
          📈 Meu Progresso
        </Text>
        
        <View style={{ width: 44 }} />
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Card de módulos completados */}
        <View
          style={[
            styles.statsCard,
            {
              backgroundColor: colors.card,
              borderColor: highContrast ? colors.cardText : 'transparent',
              borderWidth: highContrast ? 2 : 0,
            }
          ]}
        >
          <Text
            style={[
              styles.statsNumber,
              {
                color: colors.progress,
                fontSize: getTextSize(48),
              }
            ]}
          >
            {completedModules}/{totalModules}
          </Text>
          <Text
            style={[
              styles.statsLabel,
              {
                color: colors.cardText,
                fontSize: getTextSize(18),
              }
            ]}
          >
            Módulos Completados
          </Text>
          
          {renderProgressBar()}
        </View>

        {/* Card de pontos */}
        <View
          style={[
            styles.statsCard,
            {
              backgroundColor: colors.card,
              borderColor: highContrast ? colors.cardText : 'transparent',
              borderWidth: highContrast ? 2 : 0,
            }
          ]}
        >
          <Text
            style={[
              styles.pointsIcon,
              { fontSize: getTextSize(32) }
            ]}
          >
            ⭐
          </Text>
          <Text
            style={[
              styles.statsNumber,
              {
                color: colors.medal,
                fontSize: getTextSize(36),
              }
            ]}
          >
            {userProgress.currentScore}
          </Text>
          <Text
            style={[
              styles.statsLabel,
              {
                color: colors.cardText,
                fontSize: getTextSize(18),
              }
            ]}
          >
            Pontos Totais
          </Text>
        </View>

        {/* Seção de medalhas */}
        <Text
          style={[
            styles.sectionTitle,
            {
              color: colors.header,
              fontSize: getTextSize(20),
            }
          ]}
        >
          🏆 Suas Medalhas
        </Text>

        <View style={styles.medalsGrid}>
          {availableMedals.map(renderMedalCard)}
        </View>

        {/* Botão de ação */}
        <TouchableOpacity
          style={[
            styles.actionButton,
            {
              backgroundColor: colors.progress,
              borderColor: highContrast ? '#000000' : 'transparent',
              borderWidth: highContrast ? 3 : 0,
            }
          ]}
          onPress={() => navigateTo('menu')}
          accessibilityLabel="Continuar aprendendo"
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
            🚀 Continuar Aprendendo
          </Text>
        </TouchableOpacity>

        {/* Mensagem motivacional */}
        {completedModules === totalModules ? (
          <View
            style={[
              styles.congratsCard,
              {
                backgroundColor: colors.progress,
                borderColor: highContrast ? colors.cardText : 'transparent',
                borderWidth: highContrast ? 2 : 0,
              }
            ]}
          >
            <Text style={[styles.congratsEmoji, { fontSize: getTextSize(48) }]}>
              🎉
            </Text>
            <Text
              style={[
                styles.congratsTitle,
                {
                  color: '#FFFFFF',
                  fontSize: getTextSize(20),
                }
              ]}
            >
              Parabéns!
            </Text>
            <Text
              style={[
                styles.congratsText,
                {
                  color: '#FFFFFF',
                  fontSize: getTextSize(16),
                }
              ]}
            >
              Você completou todos os módulos!{'\n'}
              Agora você está mais confiante com a tecnologia.
            </Text>
          </View>
        ) : (
          <View
            style={[
              styles.motivationCard,
              {
                backgroundColor: colors.card,
                borderColor: highContrast ? colors.cardText : 'transparent',
                borderWidth: highContrast ? 2 : 0,
              }
            ]}
          >
            <Text style={[styles.motivationEmoji, { fontSize: getTextSize(32) }]}>
              💪
            </Text>
            <Text
              style={[
                styles.motivationText,
                {
                  color: colors.cardText,
                  fontSize: getTextSize(16),
                }
              ]}
            >
              Continue praticando!{'\n'}
              Cada módulo completado aumenta sua confiança digital.
            </Text>
          </View>
        )}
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
  statsCard: {
    padding: 24,
    borderRadius: 16,
    alignItems: 'center',
    marginBottom: 16,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  statsNumber: {
    fontWeight: 'bold',
    textAlign: 'center',
    fontFamily: 'System',
  },
  statsLabel: {
    fontWeight: '600',
    textAlign: 'center',
    marginTop: 8,
    fontFamily: 'System',
  },
  pointsIcon: {
    marginBottom: 8,
  },
  progressContainer: {
    width: '100%',
    marginTop: 16,
    alignItems: 'center',
  },
  progressBarBg: {
    width: '100%',
    height: 12,
    borderRadius: 6,
    marginBottom: 8,
  },
  progressBarFill: {
    height: '100%',
    borderRadius: 6,
  },
  progressText: {
    fontWeight: '600',
    fontFamily: 'System',
  },
  sectionTitle: {
    fontWeight: 'bold',
    marginBottom: 16,
    marginTop: 8,
    fontFamily: 'System',
  },
  medalsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: 24,
  },
  medalCard: {
    width: (width - 50) / 2,
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 12,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.22,
    shadowRadius: 2.22,
  },
  medalEmoji: {
    marginBottom: 8,
  },
  medalTitle: {
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 4,
    fontFamily: 'System',
  },
  medalDescription: {
    textAlign: 'center',
    opacity: 0.7,
    marginBottom: 8,
    fontFamily: 'System',
  },
  earnedBadge: {
    color: '#22C55E',
    fontWeight: 'bold',
    fontFamily: 'System',
  },
  actionButton: {
    paddingVertical: 16,
    paddingHorizontal: 24,
    borderRadius: 25,
    alignItems: 'center',
    marginBottom: 20,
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
  congratsCard: {
    padding: 24,
    borderRadius: 16,
    alignItems: 'center',
    marginBottom: 20,
  },
  congratsEmoji: {
    marginBottom: 16,
  },
  congratsTitle: {
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 12,
    fontFamily: 'System',
  },
  congratsText: {
    textAlign: 'center',
    lineHeight: 24,
    fontFamily: 'System',
  },
  motivationCard: {
    padding: 20,
    borderRadius: 12,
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
  motivationEmoji: {
    marginBottom: 12,
  },
  motivationText: {
    textAlign: 'center',
    lineHeight: 22,
    fontFamily: 'System',
  },
});

export default ProgressScreen;