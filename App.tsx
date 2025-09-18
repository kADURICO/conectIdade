import React, { useState, JSX } from 'react';
import {
  SafeAreaView,
  StatusBar,
  StyleSheet,
  useColorScheme,
} from 'react-native';
import { useTheme } from 'react-native-paper';

// Interfaces
interface UserProgress {
  completedModules: string[];
  medals: string[];
  currentScore: number;
}

interface AppState {
  currentScreen: string;
  userProgress: UserProgress;
  highContrast: boolean;
  largeText: boolean;
  audioEnabled: boolean;
}

// Componentes das telas
import SplashScreen from './src/screens/SplashScreen';
import MainMenu from './src/screens/MainMenu';
import ModuleMenu from './src/screens/ModuleMenu';
import ProgressScreen from './src/screens/ProgressScreen';
import SettingsScreen from './src/screens/SettingsScreen';
import VideoExplanation from './src/screens/VideoExplanation';
import CallsSimulation from './src/screens/CallsSimulation';
import MessagesSimulation from './src/screens/MessagesSimulation';
import SecurityGame from './src/screens/SecurityGame';
import CameraSimulation from './src/screens/CameraSimulation';
import QuizScreen from './src/screens/QuizScreen';

const App = (): JSX.Element => {
  const { colors } = useTheme(); // Acesso ao tema do react-native-paper
  const isDarkMode = useColorScheme() === 'dark';

  const [appState, setAppState] = useState<AppState>({
    currentScreen: 'splash',
    userProgress: {
      completedModules: [],
      medals: [],
      currentScore: 0,
    },
    highContrast: false,
    largeText: false,
    audioEnabled: false,
  });

  // Definindo o estilo de fundo com base no modo claro/escuro
  const backgroundStyle = {
    backgroundColor: isDarkMode ? colors.background : colors.surface,  // Usando cores do tema
    flex: 1,
  };

  // Função de navegação
  const navigateTo = (screen: string) => {
    setAppState(prev => ({
      ...prev,
      currentScreen: screen,
    }));
  };

  // Função para atualizar progresso
  const updateProgress = (moduleId: string, medal?: string, points: number = 0) => {
    setAppState(prev => ({
      ...prev,
      userProgress: {
        completedModules: prev.userProgress.completedModules.includes(moduleId)
          ? prev.userProgress.completedModules
          : [...prev.userProgress.completedModules, moduleId],
        medals: medal && !prev.userProgress.medals.includes(medal)
          ? [...prev.userProgress.medals, medal]
          : prev.userProgress.medals,
        currentScore: prev.userProgress.currentScore + points,
      },
    }));
  };

  // Função para resetar progresso
  const resetProgress = () => {
    setAppState(prev => ({
      ...prev,
      userProgress: {
        completedModules: [],
        medals: [],
        currentScore: 0,
      },
    }));
  };

  // Função para alterar configurações
  const updateSettings = (setting: string, value: boolean) => {
    setAppState(prev => ({
      ...prev,
      [setting]: value,
    }));
  };

  // Renderizar tela atual
  const renderCurrentScreen = () => {
    const props = {
      navigateTo,
      updateProgress,
      resetProgress,
      updateSettings,
      appState,
    };

    switch (appState.currentScreen) {
      case 'splash':
        return <SplashScreen {...props} />;
      
      case 'menu':
        return <MainMenu {...props} />;
      
      case 'calls-menu':
        return <ModuleMenu {...props} moduleType="calls" />;
      
      case 'messages-menu':
        return <ModuleMenu {...props} moduleType="messages" />;
      
      case 'security-menu':
        return <ModuleMenu {...props} moduleType="security" />;
      
      case 'camera-menu':
        return <ModuleMenu {...props} moduleType="camera" />;
      
      case 'progress':
        return <ProgressScreen {...props} />;
      
      case 'settings':
        return <SettingsScreen {...props} />;
      
      // Vídeos
      case 'video-calls':
        return <VideoExplanation {...props} moduleType="calls" />;
      
      case 'video-messages':
        return <VideoExplanation {...props} moduleType="messages" />;
      
      case 'video-security':
        return <VideoExplanation {...props} moduleType="security" />;
      
      case 'video-camera':
        return <VideoExplanation {...props} moduleType="camera" />;
      
      // Simuladores
      case 'calls':
        return <CallsSimulation {...props} />;
      
      case 'messages':
        return <MessagesSimulation {...props} />;
      
      case 'security':
        return <SecurityGame {...props} />;
      
      case 'camera':
        return <CameraSimulation {...props} />;
      
      // Quizzes
      case 'quiz-calls':
        return <QuizScreen {...props} moduleType="calls" />;
      
      case 'quiz-messages':
        return <QuizScreen {...props} moduleType="messages" />;
      
      case 'quiz-security':
        return <QuizScreen {...props} moduleType="security" />;
      
      case 'quiz-camera':
        return <QuizScreen {...props} moduleType="camera" />;
      
      default:
        return <SplashScreen {...props} />;
    }
  };

  return (
    <SafeAreaView style={backgroundStyle}>
      <StatusBar
        barStyle={isDarkMode ? 'light-content' : 'dark-content'}
        backgroundColor={backgroundStyle.backgroundColor}
      />
      {renderCurrentScreen()}
    </SafeAreaView>
  );
};

export default App;







// import React, { useState } from 'react';
// import {
//   SafeAreaView,
//   StatusBar,
//   StyleSheet,
//   useColorScheme,
// } from 'react-native';
// import {useTheme } from 'react-native-paper';

// // Interfaces
// interface UserProgress {
//   completedModules: string[];
//   medals: string[];
//   currentScore: number;
// }

// interface AppState {
//   currentScreen: string;
//   userProgress: UserProgress;
//   highContrast: boolean;
//   largeText: boolean;
//   audioEnabled: boolean;
// }

// // Componentes das telas
// import SplashScreen from './src/screens/SplashScreen';
// import MainMenu from './src/screens/MainMenu';
// import ModuleMenu from './src/screens/ModuleMenu';
// import ProgressScreen from './src/screens/ProgressScreen';
// import SettingsScreen from './src/screens/SettingsScreen';
// import VideoExplanation from './src/screens/VideoExplanation';
// import CallsSimulation from './src/screens/CallsSimulation';
// import MessagesSimulation from './src/screens/MessagesSimulation';
// import SecurityGame from './src/screens/SecurityGame';
// import CameraSimulation from './src/screens/CameraSimulation';
// import QuizScreen from './src/screens/QuizScreen';

// const App = (): JSX.Element => {
//   const isDarkMode = useColorScheme() === 'dark';

//   const [appState, setAppState] = useState<AppState>({
//     currentScreen: 'splash',
//     userProgress: {
//       completedModules: [],
//       medals: [],
//       currentScore: 0,
//     },
//     highContrast: false,
//     largeText: false,
//     audioEnabled: false,
//   });

//   // const backgroundStyle = {
//   //   backgroundColor: isDarkMode ? Colors.darker : Colors.lighter,
//   //   flex: 1,
//   // };


//   const backgroundStyle = {
//     backgroundColor: isDarkMode ? colors.black : colors.white // Usando cores do react-native-paper
//     flex: 1,
// };

//   // Função de navegação
//   const navigateTo = (screen: string) => {
//     setAppState(prev => ({
//       ...prev,
//       currentScreen: screen,
//     }));
//   };

//   // Função para atualizar progresso
//   const updateProgress = (moduleId: string, medal?: string, points: number = 0) => {
//     setAppState(prev => ({
//       ...prev,
//       userProgress: {
//         completedModules: prev.userProgress.completedModules.includes(moduleId)
//           ? prev.userProgress.completedModules
//           : [...prev.userProgress.completedModules, moduleId],
//         medals: medal && !prev.userProgress.medals.includes(medal)
//           ? [...prev.userProgress.medals, medal]
//           : prev.userProgress.medals,
//         currentScore: prev.userProgress.currentScore + points,
//       },
//     }));
//   };

//   // Função para resetar progresso
//   const resetProgress = () => {
//     setAppState(prev => ({
//       ...prev,
//       userProgress: {
//         completedModules: [],
//         medals: [],
//         currentScore: 0,
//       },
//     }));
//   };

//   // Função para alterar configurações
//   const updateSettings = (setting: string, value: boolean) => {
//     setAppState(prev => ({
//       ...prev,
//       [setting]: value,
//     }));
//   };

//   // Renderizar tela atual
//   const renderCurrentScreen = () => {
//     const props = {
//       navigateTo,
//       updateProgress,
//       resetProgress,
//       updateSettings,
//       appState,
//     };

//     switch (appState.currentScreen) {
//       case 'splash':
//         return <SplashScreen {...props} />;
      
//       case 'menu':
//         return <MainMenu {...props} />;
      
//       case 'calls-menu':
//         return <ModuleMenu {...props} moduleType="calls" />;
      
//       case 'messages-menu':
//         return <ModuleMenu {...props} moduleType="messages" />;
      
//       case 'security-menu':
//         return <ModuleMenu {...props} moduleType="security" />;
      
//       case 'camera-menu':
//         return <ModuleMenu {...props} moduleType="camera" />;
      
//       case 'progress':
//         return <ProgressScreen {...props} />;
      
//       case 'settings':
//         return <SettingsScreen {...props} />;
      
//       // Vídeos
//       case 'video-calls':
//         return <VideoExplanation {...props} moduleType="calls" />;
      
//       case 'video-messages':
//         return <VideoExplanation {...props} moduleType="messages" />;
      
//       case 'video-security':
//         return <VideoExplanation {...props} moduleType="security" />;
      
//       case 'video-camera':
//         return <VideoExplanation {...props} moduleType="camera" />;
      
//       // Simuladores
//       case 'calls':
//         return <CallsSimulation {...props} />;
      
//       case 'messages':
//         return <MessagesSimulation {...props} />;
      
//       case 'security':
//         return <SecurityGame {...props} />;
      
//       case 'camera':
//         return <CameraSimulation {...props} />;
      
//       // Quizzes
//       case 'quiz-calls':
//         return <QuizScreen {...props} moduleType="calls" />;
      
//       case 'quiz-messages':
//         return <QuizScreen {...props} moduleType="messages" />;
      
//       case 'quiz-security':
//         return <QuizScreen {...props} moduleType="security" />;
      
//       case 'quiz-camera':
//         return <QuizScreen {...props} moduleType="camera" />;
      
//       default:
//         return <SplashScreen {...props} />;
//     }
//   };

//   return (
//     <SafeAreaView style={backgroundStyle}>
//       <StatusBar
//         barStyle={isDarkMode ? 'light-content' : 'dark-content'}
//         backgroundColor={backgroundStyle.backgroundColor}
//       />
//       {renderCurrentScreen()}
//     </SafeAreaView>
//   );
// };

// export default App;