import AsyncStorage from '@react-native-async-storage/async-storage';

const KEY = 'gameResults';

export const saveGameResult = async ({ score, results, totalQuestions, difficulty, date }) => {
  try {
    const existing = await AsyncStorage.getItem(KEY);
    const parsed = existing ? JSON.parse(existing) : [];
    parsed.unshift({ score, results, totalQuestions, difficulty, date }); // más reciente primero
    await AsyncStorage.setItem(KEY, JSON.stringify(parsed));
  } catch (e) {
    console.error('Error guardando resultado:', e);
  }
};

export const loadGameResults = async () => {
  try {
    const data = await AsyncStorage.getItem(KEY);
    return data ? JSON.parse(data) : [];
  } catch (e) {
    console.error('Error cargando resultados:', e);
    return [];
  }
};

export const clearGameResults = async () => {
  try {
    await AsyncStorage.removeItem(KEY);
  } catch (e) {
    console.error('Error borrando resultados:', e);
  }
};