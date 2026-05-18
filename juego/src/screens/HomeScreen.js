import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

const HomeScreen = ({ navigation }) => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Juego de Cálculos Mentales</Text>
      <Text style={styles.subtitle}>Elegí un modo de juego</Text>

      <TouchableOpacity style={[styles.button, styles.classic]} onPress={() => navigation.navigate('GameSetup', { gameMode: 'classic' })}>
        <Text style={styles.buttonText}>🧮 Modo Clásico</Text>
        <Text style={styles.buttonDesc}>Respondé operaciones a tu ritmo</Text>
      </TouchableOpacity>

      <TouchableOpacity style={[styles.button, styles.truefalse]} onPress={() => navigation.navigate('TrueFalse')}>
        <Text style={styles.buttonText}>✅ Verdadero / Falso</Text>
        <Text style={styles.buttonDesc}>¿El resultado es correcto?</Text>
      </TouchableOpacity>

      <TouchableOpacity style={[styles.button, styles.multiple]} onPress={() => navigation.navigate('MultipleChoice')}>
        <Text style={styles.buttonText}>🔢 Múltiple Choice</Text>
        <Text style={styles.buttonDesc}>Elegí entre 4 opciones</Text>
      </TouchableOpacity>

      <TouchableOpacity style={[styles.button, styles.timer]} onPress={() => navigation.navigate('Timer')}>
        <Text style={styles.buttonText}>⏱️ Contra Reloj</Text>
        <Text style={styles.buttonDesc}>Respondé antes de que se acabe el tiempo</Text>
      </TouchableOpacity>

      <TouchableOpacity style={[styles.button, styles.stats]} onPress={() => navigation.navigate('Stats')}>
        <Text style={styles.buttonText}>📊 Ver Estadísticas</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20, backgroundColor: '#f5f5f5' },
  title: { fontSize: 26, fontWeight: 'bold', marginBottom: 6, textAlign: 'center' },
  subtitle: { fontSize: 14, color: '#666', marginBottom: 24 },
  button: { width: '100%', padding: 16, borderRadius: 12, marginBottom: 12 },
  buttonText: { fontSize: 18, fontWeight: 'bold', color: '#fff' },
  buttonDesc: { fontSize: 12, color: '#ffffffcc', marginTop: 2 },
  classic:  { backgroundColor: '#3b82f6' },
  truefalse:{ backgroundColor: '#10b981' },
  multiple: { backgroundColor: '#8b5cf6' },
  timer:    { backgroundColor: '#f59e0b' },
  stats:    { backgroundColor: '#6b7280' },
});

export default HomeScreen;