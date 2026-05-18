import React, { useEffect, useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { loadGameResults, clearGameResults } from '../storage/gameStorage';

const diffLabels = { EASY: 'Fácil', MEDIUM: 'Normal', HARD: 'Difícil' };
const diffColors = { EASY: '#10b981', MEDIUM: '#f59e0b', HARD: '#ef4444' };

const formatDate = (iso) => {
  const d = new Date(iso);
  return `${d.getDate()}/${d.getMonth() + 1}/${d.getFullYear()} ${d.getHours()}:${String(d.getMinutes()).padStart(2, '0')}`;
};

const StatsScreen = () => {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadGameResults().then(data => {
      setHistory(data);
      setLoading(false);
    });
  }, []);

  const handleClear = () => {
    Alert.alert('Borrar historial', '¿Seguro que querés borrar todas las estadísticas?', [
      { text: 'Cancelar', style: 'cancel' },
      {
        text: 'Borrar', style: 'destructive', onPress: async () => {
          await clearGameResults();
          setHistory([]);
        }
      },
    ]);
  };

  if (loading) return <View style={styles.center}><Text>Cargando...</Text></View>;

  if (history.length === 0) return (
    <View style={styles.center}>
      <Text style={styles.empty}>📭 No hay partidas guardadas todavía.</Text>
      <Text style={styles.emptySub}>Jugá una partida para ver tus estadísticas.</Text>
    </View>
  );

  // Estadísticas globales
  const bestScore = Math.max(...history.map(h => h.score));
  const totalGames = history.length;
  const totalCorrect = history.reduce((sum, h) => sum + h.results.filter(r => r.isCorrect).length, 0);
  const totalQuestions = history.reduce((sum, h) => sum + h.totalQuestions, 0);
  const globalPrecision = Math.round((totalCorrect / totalQuestions) * 100);
  const avgScore = Math.round(history.reduce((sum, h) => sum + h.score, 0) / totalGames);

  return (
    <ScrollView style={styles.scroll} contentContainerStyle={styles.container}>
      <Text style={styles.title}>📊 Estadísticas globales</Text>

      {/* Resumen global */}
      <View style={styles.globalRow}>
        <View style={[styles.globalCard, { backgroundColor: '#3b82f6' }]}>
          <Text style={styles.globalNum}>{bestScore}</Text>
          <Text style={styles.globalLabel}>🏆 Mejor puntaje</Text>
        </View>
        <View style={[styles.globalCard, { backgroundColor: '#8b5cf6' }]}>
          <Text style={styles.globalNum}>{totalGames}</Text>
          <Text style={styles.globalLabel}>🎮 Partidas</Text>
        </View>
      </View>
      <View style={styles.globalRow}>
        <View style={[styles.globalCard, { backgroundColor: '#10b981' }]}>
          <Text style={styles.globalNum}>{globalPrecision}%</Text>
          <Text style={styles.globalLabel}>🎯 Precisión</Text>
        </View>
        <View style={[styles.globalCard, { backgroundColor: '#f59e0b' }]}>
          <Text style={styles.globalNum}>{avgScore}</Text>
          <Text style={styles.globalLabel}>⭐ Prom. puntaje</Text>
        </View>
      </View>

      {/* Historial */}
      <Text style={styles.historyTitle}>Historial de partidas</Text>
      {history.map((game, i) => {
        const correct = game.results.filter(r => r.isCorrect).length;
        const precision = Math.round((correct / game.totalQuestions) * 100);
        const avgTime = (game.results.reduce((sum, r) => sum + r.timeTaken, 0) / game.results.length).toFixed(1);
        const isBest = game.score === bestScore;

        return (
          <View key={i} style={[styles.gameCard, isBest && styles.bestCard]}>
            {isBest && <Text style={styles.bestBadge}>🏆 Mejor partida</Text>}
            <View style={styles.gameHeader}>
              <Text style={styles.gameDate}>{formatDate(game.date)}</Text>
              <Text style={[styles.gameDiff, { color: diffColors[game.difficulty] }]}>
                {diffLabels[game.difficulty]}
              </Text>
            </View>
            <Text style={styles.gameScore}>Puntaje: <Text style={styles.bold}>{game.score}</Text></Text>
            <View style={styles.gameStats}>
              <Text style={styles.gameStat}>✅ {correct}/{game.totalQuestions}</Text>
              <Text style={styles.gameStat}>🎯 {precision}%</Text>
              <Text style={styles.gameStat}>⏱️ {avgTime}s prom.</Text>
            </View>
          </View>
        );
      })}

      <TouchableOpacity style={styles.clearBtn} onPress={handleClear}>
        <Text style={styles.clearText}>🗑️ Borrar historial</Text>
      </TouchableOpacity>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  scroll: { backgroundColor: '#f5f5f5' },
  container: { padding: 20, paddingBottom: 40 },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20 },
  empty: { fontSize: 18, fontWeight: 'bold', color: '#374151', marginBottom: 8 },
  emptySub: { fontSize: 14, color: '#6b7280', textAlign: 'center' },
  title: { fontSize: 22, fontWeight: 'bold', marginBottom: 16, textAlign: 'center' },
  globalRow: { flexDirection: 'row', gap: 10, marginBottom: 10 },
  globalCard: { flex: 1, padding: 16, borderRadius: 14, alignItems: 'center' },
  globalNum: { fontSize: 28, fontWeight: 'bold', color: '#fff' },
  globalLabel: { fontSize: 12, color: '#ffffffcc', marginTop: 2 },
  historyTitle: { fontSize: 16, fontWeight: '600', color: '#374151', marginTop: 20, marginBottom: 10 },
  gameCard: { backgroundColor: '#fff', borderRadius: 12, padding: 14, marginBottom: 10, elevation: 2 },
  bestCard: { borderWidth: 2, borderColor: '#f59e0b' },
  bestBadge: { fontSize: 12, color: '#f59e0b', fontWeight: 'bold', marginBottom: 4 },
  gameHeader: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 6 },
  gameDate: { fontSize: 12, color: '#6b7280' },
  gameDiff: { fontSize: 12, fontWeight: '600' },
  gameScore: { fontSize: 16, color: '#374151', marginBottom: 6 },
  bold: { fontWeight: 'bold' },
  gameStats: { flexDirection: 'row', gap: 16 },
  gameStat: { fontSize: 13, color: '#6b7280' },
  clearBtn: { marginTop: 20, padding: 14, borderRadius: 12, borderWidth: 2, borderColor: '#ef4444', alignItems: 'center' },
  clearText: { color: '#ef4444', fontWeight: 'bold', fontSize: 15 },
});

export default StatsScreen;