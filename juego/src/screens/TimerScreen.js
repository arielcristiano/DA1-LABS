import React, { useState, useEffect, useRef } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { generateOperation } from '../utils/generateOperation';

const TIEMPO_TOTAL = 60;

const TimerScreen = () => {
  const [operation, setOperation] = useState(generateOperation('EASY'));
  const [options, setOptions] = useState([]);
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(TIEMPO_TOTAL);
  const [running, setRunning] = useState(false);
  const [finished, setFinished] = useState(false);
  const [selected, setSelected] = useState(null);
  const timerRef = useRef(null);

  const generateOptions = (correct) => {
    const opts = new Set([correct]);
    while (opts.size < 4) {
      const offset = Math.floor(Math.random() * 15) + 1;
      opts.add(correct + (Math.random() > 0.5 ? offset : -offset));
    }
    return [...opts].sort(() => Math.random() - 0.5);
  };

  const nextQuestion = () => {
    const op = generateOperation('EASY');
    setOperation(op);
    setOptions(generateOptions(op.result));
    setSelected(null);
  };

  useEffect(() => {
    nextQuestion();
  }, []);

  useEffect(() => {
    if (running) {
      timerRef.current = setInterval(() => {
        setTimeLeft(t => {
          if (t <= 1) {
            clearInterval(timerRef.current);
            setFinished(true);
            setRunning(false);
            return 0;
          }
          return t - 1;
        });
      }, 1000);
    }
    return () => clearInterval(timerRef.current);
  }, [running]);

  const answer = (opt) => {
    if (!running || selected !== null) return;
    setSelected(opt);
    const correct = opt === operation.result;
    setScore(s => correct ? s + 10 : s - 5);
    setTimeout(() => nextQuestion(), 600);
  };

  const restart = () => {
    setScore(0);
    setTimeLeft(TIEMPO_TOTAL);
    setFinished(false);
    setRunning(false);
    setSelected(null);
    nextQuestion();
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

  if (finished) {
    return (
      <View style={styles.container}>
        <Text style={styles.finishTitle}>⏱️ ¡Tiempo!</Text>
        <Text style={styles.finishScore}>Puntaje final: {score}</Text>
        <TouchableOpacity style={styles.startBtn} onPress={restart}>
          <Text style={styles.startText}>🔄 Jugar de nuevo</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.abandonBtn} onPress={handleAbandon}>
          <Text style={styles.abandonText}>✖ Abandonar partida</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.timer}>⏱️ {timeLeft}s</Text>
        <Text style={styles.score}>Puntaje: {score}</Text>
      </View>
      <View style={styles.card}>
        <Text style={styles.operation}>{operation.operation} = ?</Text>
      </View>
      <View style={styles.options}>
        {options.map((opt, i) => {
          let bg = '#f59e0b';
          if (selected !== null) {
            if (opt === operation.result) bg = '#10b981';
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
      {!running && (
        <TouchableOpacity style={styles.startBtn} onPress={() => setRunning(true)}>
          <Text style={styles.startText}>▶️ Iniciar</Text>
        </TouchableOpacity>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20, backgroundColor: '#fffbeb' },
  header: { flexDirection: 'row', justifyContent: 'space-between', width: '100%', marginBottom: 20 },
  timer: { fontSize: 22, fontWeight: 'bold', color: '#ef4444' },
  score: { fontSize: 18, color: '#374151' },
  card: { backgroundColor: '#fff', padding: 30, borderRadius: 16, alignItems: 'center', marginBottom: 24, width: '100%', elevation: 3 },
  operation: { fontSize: 28, fontWeight: 'bold' },
  options: { flexDirection: 'row', flexWrap: 'wrap', gap: 12, justifyContent: 'center' },
  option: { width: '45%', padding: 20, borderRadius: 12, alignItems: 'center' },
  optionText: { color: '#fff', fontSize: 22, fontWeight: 'bold' },
  startBtn: { marginTop: 24, backgroundColor: '#f59e0b', padding: 16, borderRadius: 12 },
  startText: { color: '#fff', fontSize: 18, fontWeight: 'bold' },
  finishTitle: { fontSize: 36, fontWeight: 'bold', marginBottom: 16 },
  finishScore: { fontSize: 24, marginBottom: 24, color: '#374151' },
  abandonBtn: { marginTop: 12, padding: 12, alignItems: 'center' },
  abandonText: { color: '#ef4444', fontSize: 14 },
});

export default TimerScreen;