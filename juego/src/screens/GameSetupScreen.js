import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, TextInput } from 'react-native';

const DIFFICULTIES = [
  { key: 'EASY',   label: '😊 Fácil',   desc: '15 seg por pregunta', color: '#10b981' },
  { key: 'MEDIUM', label: '😐 Normal',  desc: '10 seg por pregunta', color: '#f59e0b' },
  { key: 'HARD',   label: '😤 Difícil', desc: '5 seg por pregunta',  color: '#ef4444' },
];

const QUESTION_OPTIONS = [5, 10, 15, 20];

const GameSetupScreen = ({ navigation, route }) => {
  const gameMode = route.params?.gameMode || 'classic';
  const [difficulty, setDifficulty] = useState('EASY');
  const [totalQuestions, setTotalQuestions] = useState(10);

  const start = () => {
    navigation.navigate('Game', { difficulty, totalQuestions, gameMode });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Configurar partida</Text>

      <Text style={styles.section}>Dificultad</Text>
      {DIFFICULTIES.map(d => (
        <TouchableOpacity
          key={d.key}
          style={[styles.option, { borderColor: d.color }, difficulty === d.key && { backgroundColor: d.color }]}
          onPress={() => setDifficulty(d.key)}>
          <Text style={[styles.optionTitle, difficulty === d.key && styles.selectedText]}>{d.label}</Text>
          <Text style={[styles.optionDesc, difficulty === d.key && styles.selectedText]}>{d.desc}</Text>
        </TouchableOpacity>
      ))}

      <Text style={styles.section}>Cantidad de preguntas</Text>
      <View style={styles.row}>
        {QUESTION_OPTIONS.map(q => (
          <TouchableOpacity
            key={q}
            style={[styles.qOption, totalQuestions === q && styles.qSelected]}
            onPress={() => setTotalQuestions(q)}>
            <Text style={[styles.qText, totalQuestions === q && styles.selectedText]}>{q}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <TouchableOpacity style={styles.startBtn} onPress={start}>
        <Text style={styles.startText}>▶️ Comenzar</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 24, backgroundColor: '#f5f5f5' },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 24, textAlign: 'center' },
  section: { fontSize: 16, fontWeight: '600', color: '#374151', marginBottom: 10, marginTop: 16 },
  option: { padding: 16, borderRadius: 12, borderWidth: 2, marginBottom: 10, backgroundColor: '#fff' },
  optionTitle: { fontSize: 17, fontWeight: 'bold', color: '#111' },
  optionDesc: { fontSize: 13, color: '#6b7280', marginTop: 2 },
  selectedText: { color: '#fff' },
  row: { flexDirection: 'row', gap: 12 },
  qOption: { flex: 1, padding: 14, borderRadius: 10, borderWidth: 2, borderColor: '#d1d5db', alignItems: 'center', backgroundColor: '#fff' },
  qSelected: { backgroundColor: '#3b82f6', borderColor: '#3b82f6' },
  qText: { fontSize: 18, fontWeight: 'bold', color: '#111' },
  startBtn: { marginTop: 32, backgroundColor: '#3b82f6', padding: 18, borderRadius: 14, alignItems: 'center' },
  startText: { color: '#fff', fontSize: 18, fontWeight: 'bold' },
});

export default GameSetupScreen;