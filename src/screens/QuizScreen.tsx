import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from 'react-native';

interface QuizScreenProps {
  navigateTo: (screen: string) => void;
  updateProgress: (moduleId: string, medal?: string, points?: number) => void;
  appState: any;
  moduleType: 'calls' | 'messages' | 'security' | 'camera';
}

const QuizScreen: React.FC<QuizScreenProps> = ({
  navigateTo,
  updateProgress,
  appState,
  moduleType
}) => {
  const { highContrast, largeText } = appState;
  const [selectedAnswer, setSelectedAnswer] = useState<string>('');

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
        option: '#FFFFFF',
        optionBorder: '#000000',
        selectedOption: '#00FF00',
      };
    }
    return {
      background: '#F8FAFC',
      card: '#FFFFFF',
      cardText: '#1F2937',
      header: '#1F2937',
      backButton: '#6B7280',
      option: '#F9FAFB',
      optionBorder: '#D1D5DB',
      selectedOption: '#3B82F6',
    };
  };

  const colors = getColors();

  const quizData = {
    calls: {
      question: 'Qual é a função do botão vermelho durante uma ligação?',
      options: [
        { id: 'A', text: 'Aumentar o volume' },
        { id: 'B', text: 'Encerrar a ligação' },
        { id: 'C', text: 'Colocar no viva-voz' },
        { id: 'D', text: 'Silenciar o microfone' },
      ],
      correctAnswer: 'B',
      explanation: 'O botão vermelho é usado para encerrar ligações no celular.',
      medal: undefined, // Medalha já dada no simulador
      points: 5,
    },
    messages: {
      question: 'Qual ícone você usa para enviar uma mensagem de áudio no WhatsApp?',
      options: [
        { id: 'A', text: '📷 Câmera' },
        { id: 'B', text: '🎤 Microfone' },
        { id: 'C', text: '📎 Clipe' },
        { id: 'D', text: '😊 Emoji' },
      ],
      correctAnswer: 'B',
      explanation: 'O ícone do microfone é usado para gravar e enviar mensagens de áudio.',
      medal: undefined, // Medalha já dada no simulador
      points: 5,
    },
    security: {
      question: 'O que você deve fazer ao receber uma mensagem pedindo seus dados bancários?',
      options: [
        { id: 'A', text: 'Fornecer os dados imediatamente' },
        { id: 'B', text: 'Pedir mais informações sobre o remetente' },
        { id: 'C', text: 'Nunca fornecer e desconfiar da mensagem' },
        { id: 'D', text: 'Reenviar para amigos perguntarem' },
      ],
      correctAnswer: 'C',
      explanation: 'Nunca forneça dados bancários por mensagem. Bancos não pedem essas informações assim.',
      medal: undefined, // Medalha já dada no jogo
      points: 5,
    },
    camera: {
      question: 'Qual ícone você usa para alternar entre a câmera frontal e traseira?',
      options: [
        { id: 'A', text: '⚡ Flash' },
        { id: 'B', text: '🔄 Rotação/Troca' },
        { id: 'C', text: '⏱️ Timer' },
        { id: 'D', text: '🖼️ Galeria' },
      ],
      correctAnswer: 'B',
      explanation: 'O ícone de rotação/troca é usado para alternar entre as câmeras frontal e traseira.',
      medal: undefined, // Medalha já dada no simulador
      points: 5,
    },
  };

  const quiz = quizData[moduleType];
  const menuScreen = `${moduleType}-menu`;

  const handleAnswerSubmit = () => {
    if (!selectedAnswer) {
      Alert.alert('Selecione uma Resposta', 'Por favor, escolha uma das opções antes de continuar.');
      return;
    }

    if (selectedAnswer === quiz.correctAnswer) {
      Alert.alert(
        '🎉 Correto!',
        quiz.explanation + ' Parabéns!',
        [
          {
            text: 'Continuar',
            onPress: () => {
              updateProgress(moduleType, quiz.medal, quiz.points);
              Alert.alert(
                '✨ Pontos Ganhos!',
                `Você ganhou ${quiz.points} pontos!`,
                [
                  {
                    text: 'Voltar ao Menu',
                    onPress: () => navigateTo(menuScreen),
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
        quiz.explanation + ' Tente novamente!',
        [
          {
            text: 'Tentar Novamente',
            onPress: () => setSelectedAnswer(''),
          },
          {
            text: 'Voltar ao Menu',
            onPress: () => navigateTo(menuScreen),
          }
        ]
      );
    }
  };

  const moduleConfig = {
    calls: { emoji: '📞', color: '#22C55E' },
    messages: { emoji: '💬', color: '#3B82F6' },
    security: { emoji: '🔐', color: '#EF4444' },
    camera: { emoji: '📷', color: '#8B5CF6' },
  };

  const config = moduleConfig[moduleType];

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
              fontSize: getTextSize(20),
            }
          ]}
        >
          {config.emoji} Quiz
        </Text>
        
        <View style={{ width: 44 }} />
      </View>

      <View style={styles.content}>
        {/* Card do Quiz */}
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
          {/* Ícone do módulo */}
          <View
            style={[
              styles.moduleIcon,
              { backgroundColor: config.color }
            ]}
          >
            <Text style={[styles.moduleEmoji, { fontSize: getTextSize(32) }]}>
              {config.emoji}
            </Text>
          </View>

          {/* Pergunta */}
          <Text
            style={[
              styles.question,
              {
                color: colors.cardText,
                fontSize: getTextSize(18),
              }
            ]}
          >
            {quiz.question}
          </Text>

          {/* Opções */}
          <View style={styles.optionsContainer}>
            {quiz.options.map((option) => (
              <TouchableOpacity
                key={option.id}
                style={[
                  styles.option,
                  {
                    backgroundColor: selectedAnswer === option.id ? colors.selectedOption : colors.option,
                    borderColor: colors.optionBorder,
                    borderWidth: highContrast ? 2 : 1,
                  }
                ]}
                onPress={() => setSelectedAnswer(option.id)}
                accessibilityLabel={`Opção ${option.id}: ${option.text}`}
                accessibilityState={{ selected: selectedAnswer === option.id }}
              >
                <Text
                  style={[
                    styles.optionLabel,
                    {
                      color: selectedAnswer === option.id ? '#FFFFFF' : '#6366F1',
                      fontSize: getTextSize(16),
                    }
                  ]}
                >
                  {option.id})
                </Text>
                <Text
                  style={[
                    styles.optionText,
                    {
                      color: selectedAnswer === option.id ? '#FFFFFF' : colors.cardText,
                      fontSize: getTextSize(16),
                    }
                  ]}
                >
                  {option.text}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          {/* Botão de resposta */}
          <TouchableOpacity
            style={[
              styles.submitButton,
              {
                backgroundColor: config.color,
                opacity: selectedAnswer ? 1 : 0.6,
                borderColor: highContrast ? '#000000' : 'transparent',
                borderWidth: highContrast ? 3 : 0,
              }
            ]}
            onPress={handleAnswerSubmit}
            disabled={!selectedAnswer}
            accessibilityLabel="Confirmar resposta"
            accessibilityHint={!selectedAnswer ? "Selecione uma opção primeiro" : "Toque para confirmar sua resposta"}
          >
            <Text
              style={[
                styles.submitButtonText,
                {
                  color: '#FFFFFF',
                  fontSize: getTextSize(18),
                }
              ]}
            >
              ✓ Confirmar Resposta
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
              styles.tipText,
              {
                color: colors.cardText,
                fontSize: getTextSize(14),
              }
            ]}
          >
            Leia com atenção e escolha a melhor resposta. Se errar, não se preocupe - você pode tentar novamente!
          </Text>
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
    justifyContent: 'center',
  },
  quizCard: {
    borderRadius: 16,
    padding: 24,
    marginBottom: 20,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  moduleIcon: {
    width: 64,
    height: 64,
    borderRadius: 32,
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
    marginBottom: 20,
  },
  moduleEmoji: {
    textAlign: 'center',
  },
  question: {
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 24,
    lineHeight: 26,
    fontFamily: 'System',
  },
  optionsContainer: {
    marginBottom: 24,
  },
  option: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
  },
  optionLabel: {
    fontWeight: 'bold',
    marginRight: 12,
    minWidth: 24,
    fontFamily: 'System',
  },
  optionText: {
    flex: 1,
    fontFamily: 'System',
  },
  submitButton: {
    paddingVertical: 16,
    paddingHorizontal: 24,
    borderRadius: 25,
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
  submitButtonText: {
    fontWeight: 'bold',
    fontFamily: 'System',
  },
  tipCard: {
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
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
    marginBottom: 8,
  },
  tipText: {
    textAlign: 'center',
    lineHeight: 20,
    fontFamily: 'System',
  },
});

export default QuizScreen;