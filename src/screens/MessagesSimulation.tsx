import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  TextInput,
  ScrollView,
  Alert,
  Animated,
} from 'react-native';

interface Message {
  id: number;
  text: string;
  sender: 'user' | 'contact';
  time: string;
  type: 'text' | 'audio' | 'image' | 'file';
}

interface MessagesSimulationProps {
  navigateTo: (screen: string) => void;
  updateProgress: (moduleId: string, medal?: string, points?: number) => void;
  appState: any;
}

const MessagesSimulation: React.FC<MessagesSimulationProps> = ({
  navigateTo,
  updateProgress,
  appState
}) => {
  const { highContrast, largeText } = appState;
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      text: 'Olá! Como você está?',
      sender: 'contact',
      time: '14:30',
      type: 'text',
    },
    {
      id: 2,
      text: 'Estou bem, obrigado!',
      sender: 'user',
      time: '14:32',
      type: 'text',
    },
  ]);
  
  const [currentStep, setCurrentStep] = useState(1);
  const [inputText, setInputText] = useState('');
  const [showQuiz, setShowQuiz] = useState(false);
  const [pulseAnim] = useState(new Animated.Value(1));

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
        userMessage: '#000000',
        contactMessage: '#FFFFFF',
        userMessageText: '#FFFFFF',
        contactMessageText: '#000000',
        inputBg: '#FFFFFF',
        inputText: '#000000',
        sendButton: '#00FF00',
        attachButton: '#0000FF',
        online: '#00FF00',
      };
    }
    return {
      background: '#ECE5DD',
      card: '#FFFFFF',
      cardText: '#1F2937',
      header: '#075E54',
      backButton: '#FFFFFF',
      userMessage: '#DCF8C6',
      contactMessage: '#FFFFFF',
      userMessageText: '#1F2937',
      contactMessageText: '#1F2937',
      inputBg: '#FFFFFF',
      inputText: '#1F2937',
      sendButton: '#25D366',
      attachButton: '#6B7280',
      online: '#25D366',
    };
  };

  const colors = getColors();

  const stepInstructions = {
    1: 'Digite uma mensagem e toque no botão de enviar',
    2: 'Toque no botão do microfone para enviar um áudio',
    3: 'Toque no botão da câmera para enviar uma foto',
    4: 'Toque no botão do clipe para anexar um arquivo',
  };

  useEffect(() => {
    // Animação de pulso para destacar botões
    const pulse = Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, {
          toValue: 1.1,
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

  const addMessage = (text: string, type: 'text' | 'audio' | 'image' | 'file' = 'text') => {
    const newMessage: Message = {
      id: messages.length + 1,
      text,
      sender: 'user',
      time: new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }),
      type,
    };
    
    setMessages(prev => [...prev, newMessage]);
    
    // Resposta automática da Maria
    setTimeout(() => {
      const responses = {
        1: 'Que bom! Fico feliz em conversar com você! 😊',
        2: 'Adorei seu áudio! Sua voz está ótima! 🎵',
        3: 'Que foto linda! Você está ficando expert! 📸',
        4: 'Recebi seu arquivo! Muito bem! 📎',
      };
      
      const response: Message = {
        id: messages.length + 2,
        text: responses[currentStep as keyof typeof responses],
        sender: 'contact',
        time: new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }),
        type: 'text',
      };
      
      setMessages(prev => [...prev, response]);
    }, 1500);
  };

  const handleSendText = () => {
    if (currentStep === 1 && inputText.trim()) {
      addMessage(inputText, 'text');
      setInputText('');
      setCurrentStep(2);
    }
  };

  const handleSendAudio = () => {
    if (currentStep === 2) {
      addMessage('🎵 Mensagem de áudio (0:05)', 'audio');
      setCurrentStep(3);
    }
  };

  const handleSendPhoto = () => {
    if (currentStep === 3) {
      addMessage('📷 Foto enviada', 'image');
      setCurrentStep(4);
    }
  };

  const handleSendFile = () => {
    if (currentStep === 4) {
      addMessage('📎 Documento.pdf', 'file');
      setTimeout(() => setShowQuiz(true), 2000);
    }
  };

  const handleQuizAnswer = (answer: string) => {
    if (answer === 'B') {
      Alert.alert(
        '🎉 Correto!',
        'O ícone do microfone é usado para enviar mensagens de áudio. Excelente!',
        [
          {
            text: 'Continuar',
            onPress: () => {
              updateProgress('messages', 'Mestre das Mensagens', 10);
              Alert.alert(
                '🏆 Medalha Conquistada!',
                'Você ganhou a medalha "Mestre das Mensagens" e 10 pontos!',
                [
                  {
                    text: 'Voltar ao Menu',
                    onPress: () => navigateTo('messages-menu'),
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
        'O microfone é usado para enviar áudios no WhatsApp. Tente novamente!',
        [
          {
            text: 'Tentar Novamente',
            onPress: () => setShowQuiz(false),
          }
        ]
      );
    }
  };

  const renderMessage = (message: Message) => {
    const isUser = message.sender === 'user';
    
    return (
      <View
        key={message.id}
        style={[
          styles.messageContainer,
          isUser ? styles.userMessageContainer : styles.contactMessageContainer,
        ]}
      >
        <View
          style={[
            styles.messageBubble,
            {
              backgroundColor: isUser ? colors.userMessage : colors.contactMessage,
              borderColor: highContrast ? colors.cardText : 'transparent',
              borderWidth: highContrast ? 1 : 0,
            }
          ]}
        >
          <Text
            style={[
              styles.messageText,
              {
                color: isUser ? colors.userMessageText : colors.contactMessageText,
                fontSize: getTextSize(16),
              }
            ]}
          >
            {message.text}
          </Text>
          <Text
            style={[
              styles.messageTime,
              {
                color: isUser ? colors.userMessageText : colors.contactMessageText,
                fontSize: getTextSize(12),
              }
            ]}
          >
            {message.time}
          </Text>
        </View>
      </View>
    );
  };

  if (showQuiz) {
    return (
      <View style={[styles.container, { backgroundColor: colors.background }]}>
        <View style={[styles.header, { backgroundColor: colors.header }]}>
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => navigateTo('messages-menu')}
            accessibilityLabel="Voltar ao menu de mensagens"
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
            💬 Quiz - WhatsApp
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
              Qual ícone você usa para enviar uma mensagem de áudio no WhatsApp?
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
                📷 Câmera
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
                🎤 Microfone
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
                📎 Clipe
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
                😊 Emoji
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    );
  }

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      {/* Cabeçalho do WhatsApp */}
      <View style={[styles.header, { backgroundColor: colors.header }]}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigateTo('messages-menu')}
          accessibilityLabel="Voltar ao menu de mensagens"
        >
          <Text style={[styles.backIcon, { color: colors.backButton, fontSize: getTextSize(24) }]}>
            ←
          </Text>
        </TouchableOpacity>
        
        <View style={styles.contactInfo}>
          <View style={styles.avatar}>
            <Text style={[styles.avatarText, { fontSize: getTextSize(20) }]}>👤</Text>
          </View>
          <View>
            <Text
              style={[
                styles.contactName,
                {
                  color: colors.backButton,
                  fontSize: getTextSize(16),
                }
              ]}
            >
              Maria Silva
            </Text>
            <Text
              style={[
                styles.onlineStatus,
                {
                  color: colors.online,
                  fontSize: getTextSize(12),
                }
              ]}
            >
              online
            </Text>
          </View>
        </View>
        
        <View style={styles.headerActions}>
          <TouchableOpacity style={styles.headerButton}>
            <Text style={[styles.headerButtonText, { fontSize: getTextSize(20) }]}>📞</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.headerButton}>
            <Text style={[styles.headerButtonText, { fontSize: getTextSize(20) }]}>📹</Text>
          </TouchableOpacity>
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
          📋 Etapa {currentStep}/4: {stepInstructions[currentStep as keyof typeof stepInstructions]}
        </Text>
      </View>

      {/* Área de mensagens */}
      <ScrollView
        style={styles.messagesArea}
        contentContainerStyle={styles.messagesContent}
        showsVerticalScrollIndicator={false}
      >
        {messages.map(renderMessage)}
      </ScrollView>

      {/* Área de input */}
      <View
        style={[
          styles.inputArea,
          {
            backgroundColor: colors.card,
            borderColor: highContrast ? colors.cardText : 'transparent',
            borderTopWidth: highContrast ? 2 : 1,
          }
        ]}
      >
        <View style={styles.inputContainer}>
          {/* Botão de anexo */}
          <Animated.View
            style={[
              styles.inputButton,
              currentStep === 4 ? { transform: [{ scale: pulseAnim }] } : {},
            ]}
          >
            <TouchableOpacity
              style={[
                styles.attachButton,
                {
                  backgroundColor: currentStep === 4 ? colors.sendButton : colors.attachButton,
                }
              ]}
              onPress={handleSendFile}
              disabled={currentStep !== 4}
              accessibilityLabel="Anexar arquivo"
            >
              <Text style={[styles.buttonIcon, { fontSize: getTextSize(20) }]}>📎</Text>
            </TouchableOpacity>
          </Animated.View>

          {/* Campo de texto */}
          <TextInput
            style={[
              styles.textInput,
              {
                backgroundColor: colors.inputBg,
                color: colors.inputText,
                fontSize: getTextSize(16),
                borderColor: highContrast ? colors.cardText : 'transparent',
                borderWidth: highContrast ? 1 : 0,
              }
            ]}
            value={inputText}
            onChangeText={setInputText}
            placeholder="Digite uma mensagem"
            placeholderTextColor={highContrast ? '#666666' : '#9CA3AF'}
            multiline
            accessibilityLabel="Campo para digitar mensagem"
          />

          {/* Botão de emoji */}
          <TouchableOpacity
            style={[
              styles.inputButton,
              styles.emojiButton,
            ]}
            accessibilityLabel="Emoji"
          >
            <Text style={[styles.buttonIcon, { fontSize: getTextSize(20) }]}>😊</Text>
          </TouchableOpacity>

          {/* Botão de câmera */}
          <Animated.View
            style={[
              styles.inputButton,
              currentStep === 3 ? { transform: [{ scale: pulseAnim }] } : {},
            ]}
          >
            <TouchableOpacity
              style={[
                styles.cameraButton,
                {
                  backgroundColor: currentStep === 3 ? colors.sendButton : colors.attachButton,
                }
              ]}
              onPress={handleSendPhoto}
              disabled={currentStep !== 3}
              accessibilityLabel="Câmera"
            >
              <Text style={[styles.buttonIcon, { fontSize: getTextSize(20) }]}>📷</Text>
            </TouchableOpacity>
          </Animated.View>

          {/* Botão de microfone/enviar */}
          <Animated.View
            style={[
              styles.inputButton,
              (currentStep === 1 && inputText.trim()) || currentStep === 2 
                ? { transform: [{ scale: pulseAnim }] } : {},
            ]}
          >
            <TouchableOpacity
              style={[
                styles.sendButton,
                {
                  backgroundColor: colors.sendButton,
                }
              ]}
              onPress={currentStep === 1 ? handleSendText : handleSendAudio}
              disabled={currentStep === 1 && !inputText.trim()}
              accessibilityLabel={currentStep === 1 ? "Enviar mensagem" : "Gravar áudio"}
            >
              <Text style={[styles.buttonIcon, { fontSize: getTextSize(20) }]}>
                {currentStep === 1 && inputText.trim() ? '➤' : '🎤'}
              </Text>
            </TouchableOpacity>
          </Animated.View>
        </View>
      </View>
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
    paddingHorizontal: 16,
    paddingVertical: 12,
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  backButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 8,
  },
  backIcon: {
    fontWeight: 'bold',
    fontFamily: 'System',
  },
  contactInfo: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#E5E7EB',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  avatarText: {
    color: '#6B7280',
  },
  contactName: {
    fontWeight: 'bold',
    fontFamily: 'System',
  },
  onlineStatus: {
    fontFamily: 'System',
  },
  headerActions: {
    flexDirection: 'row',
  },
  headerButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 8,
  },
  headerButtonText: {
    color: '#FFFFFF',
  },
  instructionBanner: {
    padding: 12,
    margin: 16,
    borderRadius: 8,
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
  messagesArea: {
    flex: 1,
    paddingHorizontal: 16,
  },
  messagesContent: {
    paddingVertical: 16,
  },
  messageContainer: {
    marginBottom: 12,
  },
  userMessageContainer: {
    alignItems: 'flex-end',
  },
  contactMessageContainer: {
    alignItems: 'flex-start',
  },
  messageBubble: {
    maxWidth: '80%',
    padding: 12,
    borderRadius: 18,
    elevation: 1,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.22,
    shadowRadius: 2.22,
  },
  messageText: {
    fontFamily: 'System',
    marginBottom: 4,
  },
  messageTime: {
    opacity: 0.7,
    textAlign: 'right',
    fontFamily: 'System',
  },
  inputArea: {
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'flex-end',
  },
  inputButton: {
    marginHorizontal: 4,
  },
  attachButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  textInput: {
    flex: 1,
    minHeight: 40,
    maxHeight: 100,
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 10,
    marginHorizontal: 8,
    fontFamily: 'System',
  },
  emojiButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  cameraButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  sendButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  buttonIcon: {
    color: '#FFFFFF',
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

export default MessagesSimulation;