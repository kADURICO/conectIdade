import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';

interface SplashScreenProps {
  navigateTo: (screen: string) => void;
  appState: any;
}

const { width, height } = Dimensions.get('window');

const SplashScreen: React.FC<SplashScreenProps> = ({ navigateTo, appState }) => {
  const { highContrast, largeText } = appState;

  const getTextSize = (baseSize: number) => {
    return largeText ? baseSize * 1.3 : baseSize;
  };

  const getColors = () => {
    if (highContrast) {
      return {
        background: ['#000000', '#333333'],
        button: '#FFFFFF',
        buttonText: '#000000',
        title: '#FFFFFF',
        subtitle: '#FFFFFF',
      };
    }
    return {
      background: ['#4F46E5', '#7C3AED'],
      button: '#22C55E',
      buttonText: '#FFFFFF',
      title: '#FFFFFF',
      subtitle: '#E5E7EB',
    };
  };

  const colors = getColors();

  return (
    <LinearGradient
      colors={colors.background}
      style={styles.container}
    >
      <View style={styles.content}>
        {/* Logo */}
        <Text style={[styles.logo, { fontSize: getTextSize(72) }]}>
          📱
        </Text>
        
        {/* Título */}
        <Text
          style={[
            styles.title,
            {
              color: colors.title,
              fontSize: getTextSize(32),
              borderColor: highContrast ? '#FFFFFF' : 'transparent',
              borderWidth: highContrast ? 2 : 0,
              padding: highContrast ? 10 : 0,
            }
          ]}
        >
          Conexão Digital 60+
        </Text>
        
        {/* Subtítulo */}
        <Text
          style={[
            styles.subtitle,
            {
              color: colors.subtitle,
              fontSize: getTextSize(18),
              borderColor: highContrast ? '#FFFFFF' : 'transparent',
              borderWidth: highContrast ? 1 : 0,
              padding: highContrast ? 8 : 0,
            }
          ]}
        >
          Aprenda, pratique e ganhe{'\n'}
          confiança no uso do celular
        </Text>
        
        {/* Botão principal */}
        <TouchableOpacity
          style={[
            styles.enterButton,
            {
              backgroundColor: colors.button,
              borderColor: highContrast ? '#000000' : 'transparent',
              borderWidth: highContrast ? 3 : 0,
            }
          ]}
          onPress={() => navigateTo('menu')}
          accessibilityLabel="Botão para entrar no aplicativo"
          accessibilityHint="Toque para acessar o menu principal"
        >
          <Text
            style={[
              styles.enterButtonText,
              {
                color: colors.buttonText,
                fontSize: getTextSize(24),
              }
            ]}
          >
            Entrar
          </Text>
        </TouchableOpacity>
      </View>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  content: {
    alignItems: 'center',
    paddingHorizontal: 20,
    width: '100%',
  },
  logo: {
    marginBottom: 30,
    textAlign: 'center',
  },
  title: {
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
    fontFamily: 'System',
  },
  subtitle: {
    textAlign: 'center',
    marginBottom: 50,
    lineHeight: 24,
    fontFamily: 'System',
  },
  enterButton: {
    paddingVertical: 18,
    paddingHorizontal: 60,
    borderRadius: 25,
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    minWidth: 200,
  },
  enterButtonText: {
    fontWeight: 'bold',
    textAlign: 'center',
    fontFamily: 'System',
  },
});

export default SplashScreen;