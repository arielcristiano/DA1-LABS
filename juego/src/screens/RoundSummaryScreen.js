import React, { useEffect } from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { saveGameResult } from '../storage/gameStorage';

const RoundSummaryScreen = ({ navigation, route }) => {
  const { results, score, totalQuestions, difficulty } = route.params;

  const correct = results.filter(r => r.isCorrect).length;
  const incorrect = results.filter(r => !r.isCorrect && !r.timeout).length;
  const timeouts = results.filter(r => r.timeout).length;
  const avgTime = (results.reduce((sum, r) => sum + r.timeTaken, 0) / results.length).toFixed(1);
  const precision = Math.round((correct / totalQuestions) * 100);

  const diffColors = { EASY: '#10b981', MEDIUM: '#f59e0b', HARD: '#ef4444' };
  const diffLabels = { EASY: 'Fácil', MEDIUM: 'Normal', HARD: 'Difícil' };

  // Guardar automáticamente al mostrar el resumen
  useEffect(() => {
    saveGameResult({
      score,
      results,
      totalQuestions,
      difficulty,
      date: new Date().toISOString(),
    });
  }, []);

  return (
    <ScrollView style={styles.scroll} contentContainerStyle={styles.container}>
      <Text style={styles.title}>📊 Resumen de partida</Text>

      <View style={styles.scoreCard}>
        <Text style={styles.scoreLabel}>Puntaje total</Text>
        <Text style={styles.scoreValue}>{score}</Text>
        <Text style={styles.precision}>Precisión: {precision}%</Text>
      </View>

      <View style={styles.statsRow}>
        <View style={[styles.stat, { backgroundColor: '#d1fae5' }]}>
          <Text style={styles.statNum}>{correct}</Text>
          <Text style={styles.statLabel}>✅ Correctas</Text>
        </View>
        <View style={[styles.stat, { backgroundColor: '#fee2e2' }]}>
          <Text style={styles.statNum}>{incorrect}</Text>
          <Text style={styles.statLabel}>❌ Incorrectas</Text>
        </View>
        <View style={[styles.stat, { backgroundColor: '#fef3c7' }]}>
          <Text style={styles.statNum}>{timeouts}</Text>
          <Text style={styles.statLabel}>⏰ Tiempos</Text>
        </View>
      </View>

      <View style={styles.infoRow}>
        <Text style={styles.infoText}>⏱️ Tiempo promedio: <Text style={styles.bold}>{avgTime}s</Text></Text>
        <Text style={styles.infoText}>🎯 Dificultad inicial: <Text style={styles.bold}>{diffLabels[difficulty]}</Text></Text>
      </View>

      <Text style={styles.detailTitle}>Detalle de respuestas</Text>
      {results.map((r, i) => (
        <View key={i} style={[styles.resultRow, { borderLeftColor: r.isCorrect ? '#10b981' : r.timeout ? '#f59e0b' : '#ef4444' }]}>
          <View style={styles.resultLeft}>
            <Text style={styles.resultOp}>{r.operation} = {r.correct}</Text>
            <Text style={styles.resultAnswer}>
              Tu respuesta: <Text style={{ color: r.isCorrect ? '#10b981' : '#ef4444' }}>{r.userAnswer}</Text>
            </Text>
          </View>
          <View style={styles.resultRight}>
            <Text style={[styles.resultDiff, { color: diffColors[r.difficulty] }]}>{diffLabels[r.difficulty]}</Text>
            <Text style={styles.resultTime}>{r.timeTaken}s</Text>
            <Text style={[styles.resultPoints, { color: r.points >= 0 ? '#10b981' : '#ef4444' }]}>
              {r.points >= 0 ? '+' : ''}{r.points}pts
            </Text>
          </View>
        </View>
      ))}

      <TouchableOpacity style={styles.btn} onPress={() => navigation.navigate('GameSetup', { gameMode: 'classic' })}>
        <Text style={styles.btnText}>🔄 Jugar de nuevo</Text>
      </TouchableOpacity>
      <TouchableOpacity style={[styles.btn, styles.homeBtn]} onPress={() => navigation.navigate('Home')}>
        <Text style={styles.btnText}>🏠 Volver al inicio</Text>
      </TouchableOpacity>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  scroll: { backgroundColor: '#f5f5f5' },
  container: { padding: 20, paddingBottom: 40 },
  title: { fontSize: 24, fontWeight: 'bold', textAlign: 'center', marginBottom: 20 },
  scoreCard: { backgroundColor: '#3b82f6', borderRadius: 16, padding: 24, alignItems: 'center', marginBottom: 16 },
  scoreLabel: { color: '#bfdbfe', fontSize: 14 },
  scoreValue: { color: '#fff', fontSize: 52, fontWeight: 'bold' },
  precision: { color: '#bfdbfe', fontSize: 16, marginTop: 4 },
  statsRow: { flexDirection: 'row', gap: 10, marginBottom: 16 },
  stat: { flex: 1, padding: 14, borderRadius: 12, alignItems: 'center' },
  statNum: { fontSize: 26, fontWeight: 'bold' },
  statLabel: { fontSize: 12, color: '#374151', marginTop: 2 },
  infoRow: { backgroundColor: '#fff', padding: 14, borderRadius: 12, marginBottom: 20, gap: 6 },
  infoText: { fontSize: 14, color: '#374151' },
  bold: { fontWeight: 'bold' },
  detailTitle: { fontSize: 16, fontWeight: '600', marginBottom: 10, color: '#374151' },
  resultRow: { backgroundColor: '#fff', borderRadius: 10, padding: 12, marginBottom: 8, flexDirection: 'row', justifyContent: 'space-between', borderLeftWidth: 4 },
  resultLeft: { flex: 1 },
  resultOp: { fontSize: 15, fontWeight: '600' },
  resultAnswer: { fontSize: 13, color: '#6b7280', marginTop: 2 },
  resultRight: { alignItems: 'flex-end', gap: 2 },
  resultDiff: { fontSize: 11, fontWeight: '600' },
  resultTime: { fontSize: 12, color: '#6b7280' },
  resultPoints: { fontSize: 14, fontWeight: 'bold' },
  btn: { backgroundColor: '#3b82f6', padding: 16, borderRadius: 12, alignItems: 'center', marginTop: 16 },
  homeBtn: { backgroundColor: '#6b7280' },
  btnText: { color: '#fff', fontSize: 16, fontWeight: 'bold' },
});

export default RoundSummaryScreen;