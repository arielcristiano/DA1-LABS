import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomeScreen from './src/screens/HomeScreen';
import GameSetupScreen from './src/screens/GameSetupScreen';
import GameScreen from './src/screens/GameScreen';
import RoundSummaryScreen from './src/screens/RoundSummaryScreen';
import StatsScreen from './src/screens/StatsScreen';
import TrueFalseScreen from './src/screens/TrueFalseScreen';
import MultipleChoiceScreen from './src/screens/MultipleChoiceScreen';
import TimerScreen from './src/screens/TimerScreen';

const Stack = createNativeStackNavigator();

function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Home">
        <Stack.Screen name="Home" component={HomeScreen} options={{ title: 'Inicio' }} />
        <Stack.Screen name="GameSetup" component={GameSetupScreen} options={{ title: 'Configurar partida' }} />
        <Stack.Screen name="Game" component={GameScreen} options={{ title: 'Jugando', headerBackVisible: false }} />
        <Stack.Screen name="RoundSummary" component={RoundSummaryScreen} options={{ title: 'Resumen', headerBackVisible: false }} />
        <Stack.Screen name="Stats" component={StatsScreen} options={{ title: 'Estadísticas' }} />
        <Stack.Screen name="TrueFalse" component={TrueFalseScreen} options={{ title: 'Verdadero / Falso' }} />
        <Stack.Screen name="MultipleChoice" component={MultipleChoiceScreen} options={{ title: 'Múltiple Choice' }} />
        <Stack.Screen name="Timer" component={TimerScreen} options={{ title: 'Contra Reloj' }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

export default App;