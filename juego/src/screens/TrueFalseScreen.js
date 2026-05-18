import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { generateOperation } from '../utils/generateOperation';

const getRandomWrongResult = (correct) => {
  const offset = Math.floor(Math.random() * 10) + 1;
  return Math.random() > 0.5 ? correct + offset : correct - offset;
};

const generateQuestion = () => {
  const op = generateOperation('EASY');
  const showCorrect = Math.random() > 0.5;
  const displayed = showCorrect ? op.result : getRandomWrongResult(op.result);
  return { operation: op.operation, correct: op.result, displayed, isTrue: showCorrect };
};

const TrueFalseScreen = () => {
  const [question, setQuestion] = useState(generateQuestion());
  const [score, setScore] = useState(0);
  const [feedback, setFeedback] = useState(null);
  const [total, setTotal] = useState(0);

  const answer = (userSaysTrue) => {
    const correct = userSaysTrue === question.isTrue;
    setScore(correct ? score + 10 : score - 5);
    setTotal(total + 1);
    setFeedback(correct ? '✅ ¡Correcto!' : '❌ Incorrecto');
    setTimeout(() => {
      setFeedback(null);
      setQuestion(generateQuestion());
    }, 800);
  };
  const handleAbandon = () => {
    Alert.alert(
      'Abandonar partida',
      '¿Seguro que querés salir?',
      [
        { text: 'Continuar', style: 'cancel' },
        { text: 'Salir', style: 'destructive', onPress: () => navigation.navigate('Home') },
      ]
    );
  };
  return (
    <View style={styles.container}>
      <Text style={styles.score}>Puntaje: {score} | Preguntas: {total}</Text>
      <View style={styles.card}>
        <Text style={styles.operation}>{question.operation} = {question.displayed}</Text>
        <Text style={styles.label}>¿Es correcto?</Text>
      </View>
      {feedback && <Text style={styles.feedback}>{feedback}</Text>}
      <View style={styles.buttons}>
        <TouchableOpacity style={[styles.btn, styles.true]} onPress={() => answer(true)}>
          <Text style={styles.btnText}>✅ Verdadero</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.btn, styles.false]} onPress={() => answer(false)}>
          <Text style={styles.btnText}>❌ Falso</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.abandonBtn} onPress={handleAbandon}>
          <Text style={styles.abandonText}>✖ Abandonar partida</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20, backgroundColor: '#f0fdf4' },
  score: { fontSize: 16, marginBottom: 20, color: '#374151' },
  card: { backgroundColor: '#fff', padding: 30, borderRadius: 16, alignItems: 'center', marginBottom: 20, width: '100%', elevation: 3 },
  operation: { fontSize: 28, fontWeight: 'bold', marginBottom: 10 },
  label: { fontSize: 16, color: '#6b7280' },
  feedback: { fontSize: 22, marginBottom: 16 },
  buttons: { flexDirection: 'row', gap: 16 },
  btn: { padding: 18, borderRadius: 12, minWidth: 130, alignItems: 'center' },
  btnText: { color: '#fff', fontSize: 16, fontWeight: 'bold' },
  true: { backgroundColor: '#10b981' },
  false: { backgroundColor: '#ef4444' },
  abandonBtn: { marginTop: 12, padding: 12, alignItems: 'center' },
  abandonText: { color: '#ef4444', fontSize: 14 },});

export default TrueFalseScreen;