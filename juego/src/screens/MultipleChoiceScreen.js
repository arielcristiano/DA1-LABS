import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { generateOperation } from '../utils/generateOperation';

const shuffle = (arr) => arr.sort(() => Math.random() - 0.5);

const generateQuestion = () => {
  const op = generateOperation('EASY');
  const correct = op.result;
  const options = new Set([correct]);
  while (options.size < 4) {
    const offset = Math.floor(Math.random() * 15) + 1;
    options.add(correct + (Math.random() > 0.5 ? offset : -offset));
  }
  return { operation: op.operation, correct, options: shuffle([...options]) };
};

const MultipleChoiceScreen = () => {
  const [question, setQuestion] = useState(generateQuestion());
  const [score, setScore] = useState(0);
  const [selected, setSelected] = useState(null);
  const [total, setTotal] = useState(0);

  const answer = (option) => {
    if (selected !== null) return;
    setSelected(option);
    const correct = option === question.correct;
    setScore(correct ? score + 10 : score - 5);
    setTotal(total + 1);
    setTimeout(() => {
      setSelected(null);
      setQuestion(generateQuestion());
    }, 900);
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
        <Text style={styles.operation}>{question.operation} = ?</Text>
      </View>
      <View style={styles.options}>
        {question.options.map((opt, i) => {
          let bg = '#8b5cf6';
          if (selected !== null) {
            if (opt === question.correct) bg = '#10b981';
            else if (opt === selected) bg = '#ef4444';
            else bg = '#d1d5db';
          }
          return (
            <TouchableOpacity key={i} style={[styles.option, { backgroundColor: bg }]} onPress={() => answer(opt)}>
              <Text style={styles.optionText}>{opt}</Text>
            </TouchableOpacity>

          );
        })}
      </View>
      <TouchableOpacity style={styles.abandonBtn} onPress={handleAbandon}>
                    <Text style={styles.abandonText}>✖ Abandonar partida</Text>
                  </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20, backgroundColor: '#faf5ff' },
  score: { fontSize: 16, marginBottom: 20, color: '#374151' },
  card: { backgroundColor: '#fff', padding: 30, borderRadius: 16, alignItems: 'center', marginBottom: 24, width: '100%', elevation: 3 },
  operation: { fontSize: 28, fontWeight: 'bold' },
  options: { flexDirection: 'row', flexWrap: 'wrap', gap: 12, justifyContent: 'center' },
  option: { width: '45%', padding: 20, borderRadius: 12, alignItems: 'center' },
  optionText: { color: '#fff', fontSize: 22, fontWeight: 'bold' },
  abandonBtn: { marginTop: 12, padding: 12, alignItems: 'center' },
  abandonText: { color: '#ef4444', fontSize: 14 },
});

export default MultipleChoiceScreen;