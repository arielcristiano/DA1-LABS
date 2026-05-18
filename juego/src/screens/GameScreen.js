import React, { useState, useEffect, useRef } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Animated, Alert } from 'react-native';
import { generateOperation } from '../utils/generateOperation';
import { DIFFICULTY } from '../models/Difficulty';

const GameScreen = ({ navigation, route }) => {
  const { difficulty = 'EASY', totalQuestions = 10 } = route.params || {};
  const timeLimit = DIFFICULTY[difficulty].timeLimit;

  const [currentQ, setCurrentQ] = useState(0);
  const [operation, setOperation] = useState(generateOperation(difficulty));
  const [userAnswer, setUserAnswer] = useState('');
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(timeLimit);
  const [results, setResults] = useState([]);
  const [feedback, setFeedback] = useState(null);
  const [currentDifficulty, setCurrentDifficulty] = useState(difficulty);

  const questionStartTime = useRef(Date.now());
  const timerRef = useRef(null);
  const answeredRef = useRef(false);
  const timerAnim = useRef(new Animated.Value(1)).current;

  // Animación de la barra de tiempo
  useEffect(() => {
    Animated.timing(timerAnim, {
      toValue: 0,
      duration: timeLeft * 1000,
      useNativeDriver: false,
    }).start();
  }, [operation]);

  useEffect(() => {
    answeredRef.current = false;
    questionStartTime.current = Date.now();
    setTimeLeft(DIFFICULTY[currentDifficulty].timeLimit);
    timerAnim.setValue(1);

    clearInterval(timerRef.current);
    timerRef.current = setInterval(() => {
      setTimeLeft(t => {
        if (t <= 1) {
          clearInterval(timerRef.current);
          if (!answeredRef.current) handleAnswer(null, true);
          return 0;
        }
        return t - 1;
      });
    }, 1000);

    return () => clearInterval(timerRef.current);
  }, [currentQ, operation]);

  // Aumentar dificultad automáticamente según velocidad de respuesta
  const adjustDifficulty = (timeTaken, wasCorrect) => {
    if (!wasCorrect) return currentDifficulty;
    const limit = DIFFICULTY[currentDifficulty].timeLimit;
    const ratio = timeTaken / limit;
    if (ratio < 0.4 && currentDifficulty === 'EASY') return 'MEDIUM';
    if (ratio < 0.4 && currentDifficulty === 'MEDIUM') return 'HARD';
    return currentDifficulty;
  };

  const handleAnswer = (manualAnswer, timeout = false) => {
    if (answeredRef.current) return;
    answeredRef.current = true;
    clearInterval(timerRef.current);

    const timeTaken = parseFloat(((Date.now() - questionStartTime.current) / 1000).toFixed(2));
    const answer = timeout ? null : parseInt(manualAnswer ?? userAnswer);
    const isCorrect = !timeout && answer === operation.result;

    // Cálculo de puntaje: base + bonus velocidad
    const timeBonus = isCorrect ? Math.round((DIFFICULTY[currentDifficulty].timeLimit - timeTaken) * 2) : 0;
    const points = isCorrect ? 10 + Math.max(0, timeBonus) : (timeout ? 0 : -5);

    const newResult = {
      operation: operation.operation,
      correct: operation.result,
      userAnswer: timeout ? 'Sin respuesta' : answer,
      isCorrect,
      timeTaken,
      timeout,
      points,
      difficulty: currentDifficulty,
    };

    const newResults = [...results, newResult];
    const newScore = score + points;
    setScore(newScore);
    setResults(newResults);
    setFeedback(timeout ? '⏰ Tiempo!' : isCorrect ? '✅ ¡Correcto!' : '❌ Incorrecto');

    const newDifficulty = adjustDifficulty(timeTaken, isCorrect);
    setCurrentDifficulty(newDifficulty);

    setTimeout(() => {
      setFeedback(null);
      setUserAnswer('');

      if (currentQ + 1 >= totalQuestions) {
        navigation.replace('RoundSummary', {
          results: newResults,
          score: newScore,
          totalQuestions,
          difficulty,
        });
      } else {
        setCurrentQ(q => q + 1);
        setOperation(generateOperation(newDifficulty));
      }
    }, 900);
  };

  const timerColor = timerAnim.interpolate({
    inputRange: [0, 0.3, 1],
    outputRange: ['#ef4444', '#f59e0b', '#10b981'],
  });

  const diffLabel = { EASY: '😊 Fácil', MEDIUM: '😐 Normal', HARD: '😤 Difícil' };

const handleAbandon = () => {
  clearInterval(timerRef.current);
  answeredRef.current = true;
  Alert.alert(
    'Abandonar partida',
    '¿Seguro que querés salir? Se perderá el progreso.',
    [
      {
        text: 'Continuar jugando',
        style: 'cancel',
        onPress: () => {
          answeredRef.current = false;
          timerRef.current = setInterval(() => {
            setTimeLeft(t => {
              if (t <= 1) {
                clearInterval(timerRef.current);
                if (!answeredRef.current) handleAnswer(null, true);
                return 0;
              }
              return t - 1;
            });
          }, 1000);
        },
      },
      {
        text: 'Salir',
        style: 'destructive',
        onPress: () => navigation.replace('Home'),
      },
    ]
  );
};

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.progress}>{currentQ + 1} / {totalQuestions}</Text>
        <Text style={styles.diffLabel}>{diffLabel[currentDifficulty]}</Text>
        <Text style={styles.score}>⭐ {score}</Text>
      </View>

      {/* Barra de tiempo */}
      <View style={styles.timerBar}>
        <Animated.View style={[styles.timerFill, { flex: timerAnim, backgroundColor: timerColor }]} />
      </View>
      <Text style={styles.timerText}>{timeLeft}s</Text>

      <View style={styles.card}>
        <Text style={styles.operation}>{operation.operation} = ?</Text>
      </View>

      {feedback && <Text style={styles.feedback}>{feedback}</Text>}

      <TextInput
        style={styles.input}
        value={userAnswer}
        onChangeText={setUserAnswer}
        keyboardType="numeric"
        placeholder="Tu respuesta..."
        placeholderTextColor="#9ca3af"
        returnKeyType="done"
        onSubmitEditing={() => handleAnswer(userAnswer)}
      />

      <TouchableOpacity style={styles.btn} onPress={() => handleAnswer(userAnswer)}>
        <Text style={styles.btnText}>Responder</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.abandonBtn} onPress={handleAbandon}>
        <Text style={styles.abandonText}>✖ Abandonar partida</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 24, backgroundColor: '#f5f5f5' },
  header: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 16 },
  progress: { fontSize: 16, fontWeight: '600', color: '#374151' },
  diffLabel: { fontSize: 14, color: '#6b7280' },
  score: { fontSize: 16, fontWeight: '600', color: '#3b82f6' },
  timerBar: { height: 12, backgroundColor: '#e5e7eb', borderRadius: 6, flexDirection: 'row', overflow: 'hidden', marginBottom: 4 },
  timerFill: { borderRadius: 6 },
  timerText: { textAlign: 'right', fontSize: 13, color: '#6b7280', marginBottom: 20 },
  card: { backgroundColor: '#fff', padding: 36, borderRadius: 16, alignItems: 'center', marginBottom: 24, elevation: 3 },
  operation: { fontSize: 32, fontWeight: 'bold' },
  feedback: { fontSize: 22, textAlign: 'center', marginBottom: 12 },
  input: { backgroundColor: '#fff', borderWidth: 2, borderColor: '#3b82f6', borderRadius: 12, padding: 14, fontSize: 22, textAlign: 'center', marginBottom: 16 },
  btn: { backgroundColor: '#3b82f6', padding: 16, borderRadius: 12, alignItems: 'center' },
  btnText: { color: '#fff', fontSize: 18, fontWeight: 'bold' },
  abandonBtn: { marginTop: 12, padding: 12, alignItems: 'center' },
  abandonText: { color: '#ef4444', fontSize: 14 },
});

export default GameScreen;