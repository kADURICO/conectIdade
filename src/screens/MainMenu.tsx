import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Dimensions,
} from 'react-native';

interface MainMenuProps {
  navigateTo: (screen: string) => void;
  appState: any;
}

const { width } = Dimensions.get('window');

const MainMenu: React.FC<MainMenuProps> = ({ navigateTo, appState }) => {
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
        completed: '#00FF00',
        divider: '#FFFFFF',
      };
    }
    return {
      background: '#F8FAFC',
      card: '#FFFFFF',
      cardText: '#1F2937',
      header: '#1F2937',
      completed: '#22C55E',
      divider: '#E5E7EB',
    };
  };

  const colors = getColors();

  const modules = [
    {
      id: 'calls',
      title: 'Chamadas',
      emoji: '📞',
      color: '#22C55E',
      screen: 'calls-menu',
      description: 'Aprenda a fazer e receber ligações',
    },
    {
      id: 'messages',
      title: 'Mensagens/WhatsApp',
      emoji: '💬',
      color: '#3B82F6',
      screen: 'messages-menu',
      description: 'Envie mensagens, áudios e fotos',
    },
    {
      id: 'security',
      title: 'Redes Sociais e Segurança',
      emoji: '🔐',
      color: '#EF4444',
      screen: 'security-menu',
      description: 'Mantenha-se seguro online',
    },
    {
      id: 'camera',
      title: 'Câmera e Fotos',
      emoji: '📷',
      color: '#8B5CF6',
      screen: 'camera-menu',
      description: 'Tire fotos e grave vídeos',
    },
  ];

  const isModuleCompleted = (moduleId: string) => {
    return userProgress.completedModules.includes(moduleId);
  };

  const renderModuleCard = (module: any) => (
    <TouchableOpacity
      key={module.id}
      style={[
        styles.moduleCard,
        {
          backgroundColor: colors.card,
          borderColor: highContrast ? colors.cardText : 'transparent',
          borderWidth: highContrast ? 2 : 0,
        }
      ]}
      onPress={() => navigateTo(module.screen)}
      accessibilityLabel={`Módulo ${module.title}`}
      accessibilityHint={module.description}
    >
      <View style={[styles.cardHeader, { backgroundColor: module.color }]}>
        <Text style={[styles.moduleEmoji, { fontSize: getTextSize(32) }]}>
          {module.emoji}
        </Text>
        {isModuleCompleted(module.id) && (
          <Text style={[styles.completedIcon, { fontSize: getTextSize(24) }]}>
            ✓
          </Text>
        )}
      </View>
      
      <View style={styles.cardContent}>
        <Text
          style={[
            styles.moduleTitle,
            {
              color: colors.cardText,
              fontSize: getTextSize(16),
            }
          ]}
        >
          {module.title}
        </Text>
        <Text
          style={[
            styles.moduleDescription,
            {
              color: colors.cardText,
              fontSize: getTextSize(12),
            }
          ]}
        >
          {module.description}
        </Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      {/* Cabeçalho */}
      <View style={styles.header}>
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
          Conexão Digital 60+
        </Text>
        
        <TouchableOpacity
          style={[
            styles.settingsButton,
            {
              backgroundColor: colors.card,
              borderColor: highContrast ? colors.cardText : 'transparent',
              borderWidth: highContrast ? 2 : 0,
            }
          ]}
          onPress={() => navigateTo('settings')}
          accessibilityLabel="Configurações"
        >
          <Text style={{ fontSize: getTextSize(20) }}>⚙️</Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Seção de Lições */}
        <Text
          style={[
            styles.sectionTitle,
            {
              color: colors.header,
              fontSize: getTextSize(20),
            }
          ]}
        >
          📚 Lições
        </Text>
        
        <View style={styles.modulesGrid}>
          {modules.map(renderModuleCard)}
        </View>

        {/* Divider */}
        <View
          style={[
            styles.divider,
            { backgroundColor: colors.divider }
          ]}
        />

        {/* Seção de Acompanhamento */}
        <Text
          style={[
            styles.sectionTitle,
            {
              color: colors.header,
              fontSize: getTextSize(20),
            }
          ]}
        >
          📊 Acompanhamento
        </Text>
        
        <TouchableOpacity
          style={[
            styles.progressCard,
            {
              backgroundColor: colors.card,
              borderColor: highContrast ? colors.cardText : 'transparent',
              borderWidth: highContrast ? 2 : 0,
            }
          ]}
          onPress={() => navigateTo('progress')}
          accessibilityLabel="Meu Progresso"
        >
          <View style={[styles.cardHeader, { backgroundColor: '#EC4899' }]}>
            <Text style={[styles.moduleEmoji, { fontSize: getTextSize(32) }]}>
              📈
            </Text>
          </View>
          
          <View style={styles.cardContent}>
            <Text
              style={[
                styles.moduleTitle,
                {
                  color: colors.cardText,
                  fontSize: getTextSize(16),
                }
              ]}
            >
              Meu Progresso
            </Text>
            <Text
              style={[
                styles.moduleDescription,
                {
                  color: colors.cardText,
                  fontSize: getTextSize(12),
                }
              ]}
            >
              Veja suas conquistas e pontuação
            </Text>
          </View>
        </TouchableOpacity>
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
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 10,
  },
  headerTitle: {
    fontWeight: 'bold',
    fontFamily: 'System',
  },
  settingsButton: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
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
  content: {
    flex: 1,
    paddingHorizontal: 20,
  },
  sectionTitle: {
    fontWeight: 'bold',
    marginBottom: 16,
    marginTop: 10,
    fontFamily: 'System',
  },
  modulesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  moduleCard: {
    width: (width - 50) / 2,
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
  progressCard: {
    width: '100%',
    marginBottom: 20,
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
    height: 80,
    borderTopLeftRadius: 12,
    borderTopRightRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  moduleEmoji: {
    textAlign: 'center',
  },
  completedIcon: {
    position: 'absolute',
    top: 8,
    right: 8,
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
  cardContent: {
    padding: 12,
  },
  moduleTitle: {
    fontWeight: 'bold',
    marginBottom: 4,
    textAlign: 'center',
    fontFamily: 'System',
  },
  moduleDescription: {
    textAlign: 'center',
    opacity: 0.7,
    fontFamily: 'System',
  },
  divider: {
    height: 1,
    marginVertical: 24,
  },
});

export default MainMenu;