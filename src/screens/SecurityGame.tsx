import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Alert,
} from 'react-native';

interface SecurityGameProps {
  navigateTo: (screen: string) => void;
  updateProgress: (moduleId: string, medal?: string, points?: number) => void;
  appState: any;
}

interface Scenario {
  id: number;
  message: string;
  sender: string;
  isSuspicious: boolean;
  explanation: string;
}

const SecurityGame: React.FC<SecurityGameProps> = ({
  navigateTo,
  updateProgress,
  appState
}) => {
  const { highContrast, largeText } = appState;
  const [currentScenario, setCurrentScenario] = useState(0);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [userAnswers, setUserAnswers] = useState<boolean[]>([]);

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
        suspiciousButton: '#FF0000',
        safeButton: '#00FF00',
        sender: '#000000',
        message: '#333333',
      };
    }
    return {
      background: '#F8FAFC',
      card: '#FFFFFF',
      cardText: '#1F2937',
      header: '#1F2937',
      backButton: '#6B7280',
      suspiciousButton: '#EF4444',
      safeButton: '#22C55E',
      sender: '#6366F1',
      message: '#4B5563',
    };
  };

  const colors = getColors();

  const scenarios: Scenario[] = [
    {
      id: 1,
      message: "🎉 PARABÉNS! Você foi SORTEADO e ganhou R$ 50.000! Para receber, envie seus dados bancários (CPF, número da conta e senha) para este WhatsApp. Promoção válida apenas hoje!",
      sender: "Número Desconhecido",
      isSuspicious: true,
      explanation: "GOLPE! Bancos e empresas NUNCA pedem dados bancários por mensagem. Sorteios legítimos não pedem senha da conta."
    },
    {
      id: 2,
      message: "Oi vó! Sou eu, seu neto João. Estou com um problema urgente e preciso de R$ 500. Meu celular quebrou, por isso estou mandando de outro número. Pode me ajudar? É urgente!",
      sender: "Número Desconhecido",
      isSuspicious: true,
      explanation: "GOLPE DO FALSO PARENTE! Sempre confirme por telefone ou pessoalmente. Criminosos se passam por familiares em emergência."
    },
    {
      id: 3,
      message: "Prezado(a) cliente, sua consulta médica está marcada para amanhã às 14h no consultório do Dr. Silva. Em caso de cancelamento, ligue para (11) 3333-4444.",
      sender: "Clínica Médica São Paulo",
      isSuspicious: false,
      explanation: "MENSAGEM SEGURA. Lembretes médicos legítimos são comuns e não pedem dados pessoais ou dinheiro."
    },
    {
      id: 4,
      message: "ALERTA SEGURANÇA: Sua conta será BLOQUEADA em 2 horas por atividade suspeita. Clique no link urgentemente e digite sua senha para evitar o bloqueio: www.banco-falso.com",
      sender: "Banco do Brasil (Falso)",
      isSuspicious: true,
      explanation: "PHISHING BANCÁRIO! Bancos não enviam links suspeitos. Sempre acesse o site oficial digitando o endereço manualmente."
    },
    {
      id: 5,
      message: "Bom dia! Este é um lembrete automático de que você tem uma reunião de trabalho hoje às 15h pela plataforma Teams. Preparei a pauta e enviei por email.",
      sender: "Maria - Trabalho",
      isSuspicious: false,
      explanation: "MENSAGEM PROFISSIONAL SEGURA. Comunicações de trabalho conhecidas sobre reuniões são normais e seguras."
    }
  ];

  const currentScenarioData = scenarios[currentScenario];

  const handleAnswer = (isSuspicious: boolean) => {
    const isCorrect = isSuspicious === currentScenarioData.isSuspicious;
    const newAnswers = [...userAnswers, isSuspicious];
    setUserAnswers(newAnswers);

    if (isCorrect) {
      setScore(score + 1);
    }

    // Mostrar explicação
    Alert.alert(
      isCorrect ? '✅ Correto!' : '❌ Incorreto!',
      currentScenarioData.explanation,
      [
        {
          text: 'Continuar',
          onPress: () => {
            if (currentScenario < scenarios.length - 1) {
              setCurrentScenario(currentScenario + 1);
            } else {
              setShowResult(true);
            }
          }
        }
      ]
    );
  };

  const handleGameEnd = () => {
    const finalScore = score;
    const totalQuestions = scenarios.length;
    const percentage = (finalScore / totalQuestions) * 100;
    
    let medal = undefined;
    let points = finalScore; // 1 ponto por resposta correta
    
    if (finalScore >= 3) {
      medal = 'Guardião Digital';
      points += 10; // Bonus por conquistar medalha
    }

    updateProgress('security', medal, points);

    const getMessage = () => {
      if (finalScore === totalQuestions) {
        return `🎉 PERFEITO! Você acertou todas as ${totalQuestions} questões! Você está muito bem preparado contra golpes digitais.`;
      } else if (finalScore >= 3) {
        return `🛡️ MUITO BOM! Você acertou ${finalScore} de ${totalQuestions} questões. Conquistou a medalha "Guardião Digital"!`;
      } else if (finalScore >= 2) {
        return `⚠️ BOM TRABALHO! Você acertou ${finalScore} de ${totalQuestions}. Continue praticando para ficar ainda mais seguro.`;
      } else {
        return `📚 PRECISA PRATICAR! Você acertou ${finalScore} de ${totalQuestions}. Revise as dicas de segurança e tente novamente.`;
      }
    };

    Alert.alert(
      'Resultado Final',
      getMessage(),
      [
        {
          text: 'Jogar Novamente',
          onPress: () => {
            setCurrentScenario(0);
            setScore(0);
            setUserAnswers([]);
            setShowResult(false);
          }
        },
        {
          text: 'Voltar ao Menu',
          onPress: () => navigateTo('security-menu'),
        }
      ]
    );
  };

  const renderResultScreen = () => (
    <View style={styles.resultContainer}>
      <Text
        style={[
          styles.resultTitle,
          {
            color: colors.cardText,
            fontSize: getTextSize(24),
          }
        ]}
      >
        🛡️ Resultado Final
      </Text>

      <Text
        style={[
          styles.scoreText,
          {
            color: score >= 3 ? colors.safeButton : colors.suspiciousButton,
            fontSize: getTextSize(48),
          }
        ]}
      >
        {score}/{scenarios.length}
      </Text>

      <Text
        style={[
          styles.percentageText,
          {
            color: colors.cardText,
            fontSize: getTextSize(18),
          }
        ]}
      >
        {Math.round((score / scenarios.length) * 100)}% de acerto
      </Text>

      {score >= 3 && (
        <View style={styles.medalContainer}>
          <Text style={[styles.medalIcon, { fontSize: getTextSize(48) }]}>🏆</Text>
          <Text
            style={[
              styles.medalText,
              {
                color: colors.safeButton,
                fontSize: getTextSize(16),
              }
            ]}
          >
            Medalha "Guardião Digital" Conquistada!
          </Text>
        </View>
      )}

      <TouchableOpacity
        style={[
          styles.actionButton,
          {
            backgroundColor: colors.safeButton,
            borderColor: highContrast ? '#000000' : 'transparent',
            borderWidth: highContrast ? 3 : 0,
          }
        ]}
        onPress={handleGameEnd}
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
          ✨ Finalizar
        </Text>
      </TouchableOpacity>
    </View>
  );

  if (showResult) {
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
            onPress={() => navigateTo('security-menu')}
            accessibilityLabel="Voltar ao menu de segurança"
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
            🔐 Jogo de Segurança
          </Text>
          
          <View style={{ width: 44 }} />
        </View>

        <View
          style={[
            styles.gameCard,
            {
              backgroundColor: colors.card,
              borderColor: highContrast ? colors.cardText : 'transparent',
              borderWidth: highContrast ? 2 : 0,
            }
          ]}
        >
          {renderResultScreen()}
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
          onPress={() => navigateTo('security-menu')}
          accessibilityLabel="Voltar ao menu de segurança"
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
          🔐 Jogo de Segurança
        </Text>
        
        <View style={{ width: 44 }} />
      </View>

      {/* Indicador de progresso */}
      <View
        style={[
          styles.progressIndicator,
          {
            backgroundColor: colors.card,
            borderColor: highContrast ? colors.cardText : 'transparent',
            borderWidth: highContrast ? 2 : 0,
          }
        ]}
      >
        <Text
          style={[
            styles.progressText,
            {
              color: colors.cardText,
              fontSize: getTextSize(16),
            }
          ]}
        >
          📋 Cenário {currentScenario + 1} de {scenarios.length} | Pontos: {score}
        </Text>
      </View>

      {/* Card do jogo */}
      <View
        style={[
          styles.gameCard,
          {
            backgroundColor: colors.card,
            borderColor: highContrast ? colors.cardText : 'transparent',
            borderWidth: highContrast ? 2 : 0,
          }
        ]}
      >
        <ScrollView showsVerticalScrollIndicator={false}>
          {/* Instrução */}
          <Text
            style={[
              styles.instruction,
              {
                color: colors.cardText,
                fontSize: getTextSize(18),
              }
            ]}
          >
            📱 Analise a mensagem abaixo e decida se é suspeita ou não:
          </Text>

          {/* Mensagem simulada */}
          <View
            style={[
              styles.messageContainer,
              {
                backgroundColor: colors.background,
                borderColor: highContrast ? colors.cardText : '#E5E7EB',
                borderWidth: 2,
              }
            ]}
          >
            <Text
              style={[
                styles.senderText,
                {
                  color: colors.sender,
                  fontSize: getTextSize(14),
                }
              ]}
            >
              De: {currentScenarioData.sender}
            </Text>
            
            <Text
              style={[
                styles.messageText,
                {
                  color: colors.message,
                  fontSize: getTextSize(16),
                }
              ]}
            >
              {currentScenarioData.message}
            </Text>
          </View>

          {/* Pergunta */}
          <Text
            style={[
              styles.question,
              {
                color: colors.cardText,
                fontSize: getTextSize(20),
              }
            ]}
          >
            🤔 Esta mensagem é suspeita?
          </Text>

          {/* Botões de resposta */}
          <View style={styles.buttonsContainer}>
            <TouchableOpacity
              style={[
                styles.answerButton,
                styles.suspiciousButton,
                {
                  backgroundColor: colors.suspiciousButton,
                  borderColor: highContrast ? '#000000' : 'transparent',
                  borderWidth: highContrast ? 3 : 0,
                }
              ]}
              onPress={() => handleAnswer(true)}
              accessibilityLabel="Marcar como suspeita"
            >
              <Text style={[styles.buttonIcon, { fontSize: getTextSize(24) }]}>⚠️</Text>
              <Text
                style={[
                  styles.buttonText,
                  {
                    color: '#FFFFFF',
                    fontSize: getTextSize(18),
                  }
                ]}
              >
                É Suspeita
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[
                styles.answerButton,
                styles.safeButton,
                {
                  backgroundColor: colors.safeButton,
                  borderColor: highContrast ? '#000000' : 'transparent',
                  borderWidth: highContrast ? 3 : 0,
                }
              ]}
              onPress={() => handleAnswer(false)}
              accessibilityLabel="Marcar como segura"
            >
              <Text style={[styles.buttonIcon, { fontSize: getTextSize(24) }]}>✅</Text>
              <Text
                style={[
                  styles.buttonText,
                  {
                    color: '#FFFFFF',
                    fontSize: getTextSize(18),
                  }
                ]}
              >
                Não é Suspeita
              </Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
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
        <Text style={[styles.tipIcon, { fontSize: getTextSize(20) }]}>💡</Text>
        <Text
          style={[
            styles.tipText,
            {
              color: colors.cardText,
              fontSize: getTextSize(14),
            }
          ]}
        >
          Dica: Desconfie de pedidos urgentes de dinheiro, dados pessoais ou links suspeitos!
        </Text>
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
  progressIndicator: {
    marginHorizontal: 20,
    padding: 12,
    borderRadius: 8,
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
  progressText: {
    textAlign: 'center',
    fontWeight: '600',
    fontFamily: 'System',
  },
  gameCard: {
    flex: 1,
    marginHorizontal: 20,
    borderRadius: 16,
    padding: 20,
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
  instruction: {
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
    fontFamily: 'System',
  },
  messageContainer: {
    padding: 16,
    borderRadius: 12,
    marginBottom: 24,
  },
  senderText: {
    fontWeight: 'bold',
    marginBottom: 8,
    fontFamily: 'System',
  },
  messageText: {
    lineHeight: 24,
    fontFamily: 'System',
  },
  question: {
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 24,
    fontFamily: 'System',
  },
  buttonsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 16,
  },
  answerButton: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 20,
    paddingHorizontal: 16,
    borderRadius: 16,
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  suspiciousButton: {},
  safeButton: {},
  buttonIcon: {
    marginBottom: 8,
  },
  buttonText: {
    fontWeight: 'bold',
    textAlign: 'center',
    fontFamily: 'System',
  },
  tipCard: {
    marginHorizontal: 20,
    padding: 16,
    borderRadius: 12,
    flexDirection: 'row',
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
    marginRight: 12,
  },
  tipText: {
    flex: 1,
    fontFamily: 'System',
  },
  resultContainer: {
    alignItems: 'center',
    paddingVertical: 20,
  },
  resultTitle: {
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
    fontFamily: 'System',
  },
  scoreText: {
    fontWeight: 'bold',
    marginBottom: 8,
    fontFamily: 'System',
  },
  percentageText: {
    marginBottom: 24,
    textAlign: 'center',
    fontFamily: 'System',
  },
  medalContainer: {
    alignItems: 'center',
    marginBottom: 24,
  },
  medalIcon: {
    marginBottom: 8,
  },
  medalText: {
    fontWeight: 'bold',
    textAlign: 'center',
    fontFamily: 'System',
  },
  actionButton: {
    paddingVertical: 16,
    paddingHorizontal: 32,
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
  actionButtonText: {
    fontWeight: 'bold',
    fontFamily: 'System',
  },
});

export default SecurityGame;