import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Switch,
  Alert,
} from 'react-native';

interface SettingsScreenProps {
  navigateTo: (screen: string) => void;
  updateSettings: (setting: string, value: boolean) => void;
  resetProgress: () => void;
  appState: any;
}

const SettingsScreen: React.FC<SettingsScreenProps> = ({
  navigateTo,
  updateSettings,
  resetProgress,
  appState
}) => {
  const { highContrast, largeText, audioEnabled } = appState;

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
        danger: '#FF0000',
        switch: '#00FF00',
      };
    }
    return {
      background: '#F8FAFC',
      card: '#FFFFFF',
      cardText: '#1F2937',
      header: '#1F2937',
      backButton: '#6B7280',
      danger: '#EF4444',
      switch: '#22C55E',
    };
  };

  const colors = getColors();

  const handleResetProgress = () => {
    Alert.alert(
      'Resetar Progresso',
      'Tem certeza que deseja apagar todo seu progresso? Esta ação não pode ser desfeita.',
      [
        {
          text: 'Cancelar',
          style: 'cancel',
        },
        {
          text: 'Resetar',
          style: 'destructive',
          onPress: () => {
            resetProgress();
            Alert.alert('Sucesso', 'Seu progresso foi resetado.');
          },
        },
      ]
    );
  };

  const renderSettingItem = (
    title: string,
    description: string,
    value: boolean,
    onToggle: () => void,
    icon: string
  ) => (
    <View
      style={[
        styles.settingCard,
        {
          backgroundColor: colors.card,
          borderColor: highContrast ? colors.cardText : 'transparent',
          borderWidth: highContrast ? 2 : 0,
        }
      ]}
    >
      <View style={styles.settingContent}>
        <Text style={[styles.settingIcon, { fontSize: getTextSize(24) }]}>
          {icon}
        </Text>
        <View style={styles.settingText}>
          <Text
            style={[
              styles.settingTitle,
              {
                color: colors.cardText,
                fontSize: getTextSize(16),
              }
            ]}
          >
            {title}
          </Text>
          <Text
            style={[
              styles.settingDescription,
              {
                color: colors.cardText,
                fontSize: getTextSize(14),
              }
            ]}
          >
            {description}
          </Text>
        </View>
        <Switch
          value={value}
          onValueChange={onToggle}
          trackColor={{
            false: highContrast ? '#666666' : '#767577',
            true: colors.switch
          }}
          thumbColor={value ? '#FFFFFF' : '#f4f3f4'}
          ios_backgroundColor={highContrast ? '#666666' : '#3e3e3e'}
        />
      </View>
    </View>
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
          ⚙️ Configurações
        </Text>
        
        <View style={{ width: 44 }} />
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Seção de Acessibilidade */}
        <Text
          style={[
            styles.sectionTitle,
            {
              color: colors.header,
              fontSize: getTextSize(18),
            }
          ]}
        >
          ♿ Acessibilidade
        </Text>

        {renderSettingItem(
          'Texto Grande',
          'Aumenta o tamanho da fonte para melhor leitura',
          largeText,
          () => updateSettings('largeText', !largeText),
          '🔍'
        )}

        {renderSettingItem(
          'Alto Contraste',
          'Muda as cores para preto e branco com maior contraste',
          highContrast,
          () => updateSettings('highContrast', !highContrast),
          '⚫'
        )}

        {renderSettingItem(
          'Áudio Explicativo',
          'Ativa narração das instruções (em desenvolvimento)',
          audioEnabled,
          () => updateSettings('audioEnabled', !audioEnabled),
          '🔊'
        )}

        {/* Seção de Dados */}
        <Text
          style={[
            styles.sectionTitle,
            {
              color: colors.header,
              fontSize: getTextSize(18),
              marginTop: 32,
            }
          ]}
        >
          📊 Dados
        </Text>

        <View
          style={[
            styles.dangerCard,
            {
              backgroundColor: colors.card,
              borderColor: colors.danger,
              borderWidth: 2,
            }
          ]}
        >
          <Text style={[styles.dangerIcon, { fontSize: getTextSize(24) }]}>
            ⚠️
          </Text>
          <View style={styles.dangerContent}>
            <Text
              style={[
                styles.dangerTitle,
                {
                  color: colors.danger,
                  fontSize: getTextSize(16),
                }
              ]}
            >
              Resetar Progresso
            </Text>
            <Text
              style={[
                styles.dangerDescription,
                {
                  color: colors.cardText,
                  fontSize: getTextSize(14),
                }
              ]}
            >
              Apaga todos os módulos completados, medalhas e pontos
            </Text>
          </View>
          <TouchableOpacity
            style={[
              styles.dangerButton,
              {
                backgroundColor: colors.danger,
                borderColor: highContrast ? colors.cardText : 'transparent',
                borderWidth: highContrast ? 2 : 0,
              }
            ]}
            onPress={handleResetProgress}
            accessibilityLabel="Resetar todo o progresso"
            accessibilityHint="Cuidado: esta ação não pode ser desfeita"
          >
            <Text
              style={[
                styles.dangerButtonText,
                {
                  color: '#FFFFFF',
                  fontSize: getTextSize(14),
                }
              ]}
            >
              Resetar
            </Text>
          </TouchableOpacity>
        </View>

        {/* Informações do App */}
        <Text
          style={[
            styles.sectionTitle,
            {
              color: colors.header,
              fontSize: getTextSize(18),
              marginTop: 32,
            }
          ]}
        >
          ℹ️ Sobre o App
        </Text>

        <View
          style={[
            styles.infoCard,
            {
              backgroundColor: colors.card,
              borderColor: highContrast ? colors.cardText : 'transparent',
              borderWidth: highContrast ? 2 : 0,
            }
          ]}
        >
          <Text style={[styles.appIcon, { fontSize: getTextSize(32) }]}>
            📱
          </Text>
          <Text
            style={[
              styles.appTitle,
              {
                color: colors.cardText,
                fontSize: getTextSize(18),
              }
            ]}
          >
            Conexão Digital 60+
          </Text>
          <Text
            style={[
              styles.appVersion,
              {
                color: colors.cardText,
                fontSize: getTextSize(14),
              }
            ]}
          >
            Versão 1.0.0
          </Text>
          <Text
            style={[
              styles.appDescription,
              {
                color: colors.cardText,
                fontSize: getTextSize(14),
              }
            ]}
          >
            Aplicativo educacional para pessoas 60+{'\n'}
            aprenderem a usar dispositivos móveis{'\n'}
            de forma prática e segura.
          </Text>
        </View>

        {/* Dicas de uso */}
        <View
          style={[
            styles.tipsCard,
            {
              backgroundColor: colors.card,
              borderColor: highContrast ? colors.cardText : 'transparent',
              borderWidth: highContrast ? 2 : 0,
            }
          ]}
        >
          <Text style={[styles.tipsIcon, { fontSize: getTextSize(24) }]}>
            💡
          </Text>
          <Text
            style={[
              styles.tipsTitle,
              {
                color: colors.cardText,
                fontSize: getTextSize(16),
              }
            ]}
          >
            Dicas de Uso
          </Text>
          <Text
            style={[
              styles.tipsText,
              {
                color: colors.cardText,
                fontSize: getTextSize(14),
              }
            ]}
          >
            • Use o modo Alto Contraste se tiver dificuldade para ver{'\n'}
            • Ative o Texto Grande para uma leitura mais confortável{'\n'}
            • Pratique quantas vezes quiser nos simuladores{'\n'}
            • Não tenha pressa, aprenda no seu ritmo!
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
  sectionTitle: {
    fontWeight: 'bold',
    marginBottom: 16,
    fontFamily: 'System',
  },
  settingCard: {
    borderRadius: 12,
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
  settingContent: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
  },
  settingIcon: {
    marginRight: 16,
  },
  settingText: {
    flex: 1,
  },
  settingTitle: {
    fontWeight: 'bold',
    marginBottom: 4,
    fontFamily: 'System',
  },
  settingDescription: {
    opacity: 0.7,
    lineHeight: 20,
    fontFamily: 'System',
  },
  dangerCard: {
    borderRadius: 12,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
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
  dangerIcon: {
    marginRight: 16,
  },
  dangerContent: {
    flex: 1,
  },
  dangerTitle: {
    fontWeight: 'bold',
    marginBottom: 4,
    fontFamily: 'System',
  },
  dangerDescription: {
    opacity: 0.8,
    fontFamily: 'System',
  },
  dangerButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 8,
  },
  dangerButtonText: {
    fontWeight: 'bold',
    fontFamily: 'System',
  },
  infoCard: {
    borderRadius: 12,
    padding: 20,
    alignItems: 'center',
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
  appIcon: {
    marginBottom: 12,
  },
  appTitle: {
    fontWeight: 'bold',
    marginBottom: 4,
    textAlign: 'center',
    fontFamily: 'System',
  },
  appVersion: {
    opacity: 0.6,
    marginBottom: 12,
    fontFamily: 'System',
  },
  appDescription: {
    textAlign: 'center',
    lineHeight: 20,
    opacity: 0.8,
    fontFamily: 'System',
  },
  tipsCard: {
    borderRadius: 12,
    padding: 20,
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
  tipsIcon: {
    textAlign: 'center',
    marginBottom: 12,
  },
  tipsTitle: {
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 12,
    fontFamily: 'System',
  },
  tipsText: {
    lineHeight: 22,
    fontFamily: 'System',
  },
});

export default SettingsScreen;