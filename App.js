import { StatusBar } from 'expo-status-bar';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';

import ListeEkrani from './src/screens/ListeEkrani';
import DetayEkrani from './src/screens/DetayEkrani';
import KaydedilenlerEkrani from './src/screens/KaydedilenlerEkrani';
import HakkindaEkrani from './src/screens/HakkindaEkrani';
import { renkler } from './src/tema';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

// Üst başlık çubuğu her ekranda aynı görünsün: lacivert zemin, beyaz yazı
const baslikAyarlari = {
  headerStyle: { backgroundColor: renkler.lacivert },
  headerTintColor: '#fff',
  headerTitleStyle: { fontWeight: 'bold' },
};

// Alt sekmeler: Liste ve Kaydedilenler
function Sekmeler() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        ...baslikAyarlari,
        // Seçili sekme kırmızı, diğeri gri görünür
        tabBarActiveTintColor: renkler.kirmizi,
        tabBarInactiveTintColor: renkler.soluk,
        tabBarIcon: ({ color, size }) => (
          <Ionicons
            name={route.name === 'Liste' ? 'list' : 'bookmark'}
            size={size}
            color={color}
          />
        ),
      })}
    >
      <Tab.Screen
        name="Liste"
        component={ListeEkrani}
        options={{ title: 'Tarihte Ölümler', tabBarLabel: 'Liste' }}
      />
      <Tab.Screen name="Kaydedilenler" component={KaydedilenlerEkrani} />
      <Tab.Screen
        name="Hakkında"
        component={HakkindaEkrani}
        options={{ tabBarIcon: ({ color, size }) => <Ionicons name="person" size={size} color={color} /> }}
      />
    </Tab.Navigator>
  );
}

// Stack: sekmeler en altta, Detay ekranı bunların üstünde açılır
export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={baslikAyarlari}>
        <Stack.Screen
          name="Sekmeler"
          component={Sekmeler}
          options={{ headerShown: false }}
        />
        <Stack.Screen name="Detay" component={DetayEkrani} />
      </Stack.Navigator>
      {/* Başlık koyu olduğu için saat, pil gibi simgeler açık renk */}
      <StatusBar style="light" />
    </NavigationContainer>
  );
}
