import { Drawer } from 'expo-router/drawer';
import { Ionicons } from '@expo/vector-icons';

// Aqui é definido para o diretório atual (app) que cada tela fará parte das opções de menu do Drawer
export default function RootLayout() {
  return (
    // Configuração do Drawer
    <Drawer screenOptions={{
        headerShown: true, // Exibe o cabeçalho, que terá o ícone da gaveta
        drawerActiveBackgroundColor: '#f0f0ff',
        drawerActiveTintColor: '#007aff',
    }}>

    {/* Configuração para a tela index*/}
      <Drawer.Screen
        name="index" // Rota: /
        options={{
          drawerLabel: 'Home',
          title: 'Início do Aplicativo',
          drawerIcon: ({ color, size }) => (
            <Ionicons name="home" size={size} color={color} />
          ),
        }}
      />
      {/* Configuração para a tela accelerometer*/}
      <Drawer.Screen
        name="accelerometer" // Rota: /accelerometer
        options={{
          drawerLabel: 'Accelerometer',
          title: 'Acelerômetro',
          drawerIcon: ({ color, size }) => (
            <Ionicons name="rocket" size={size} color={color} />
          ),
        }}
      />
      {/* Configuração para a tela gyroscope*/}
      <Drawer.Screen
        name="gyroscope" // Rota: /gyroscope
        options={{
          drawerLabel: 'Gyroscope',
          title: 'Giroscópio',
          drawerIcon: ({ color, size }) => (
            <Ionicons name="basketball" size={size} color={color} />
          ),
        }}
      />
      {/* Configuração para a tela barometer*/}
      <Drawer.Screen
        name="barometer" // Rota: /barometer
        options={{
          drawerLabel: 'Barometer',
          title: 'Barômetro',
          drawerIcon: ({ color, size }) => (
            <Ionicons name="cloud" size={size} color={color} />
          ),
        }}
      />
      {/* Configuração para a tela lightsensor*/}
      <Drawer.Screen
        name="lightsensor" // Rota: /lightsensor
        options={{
          drawerLabel: 'Light Sensor',
          title: 'Sensor de Luz',
          drawerIcon: ({ color, size }) => (
            <Ionicons name="sunny" size={size} color={color} />
          ),
        }}
      />
      {/* Configuração para a tela magnetometer*/}
      <Drawer.Screen
        name="magnetometer" // Rota: /magnetometer
        options={{
          drawerLabel: 'Magnetometer',
          title: 'Magnetômetro',
          drawerIcon: ({ color, size }) => (
            <Ionicons name="magnet" size={size} color={color} />
          ),
        }}
      />
      {/* Configuração para a tela pedometer*/}
      <Drawer.Screen
        name="pedometer" // Rota: /pedometer
        options={{
          drawerLabel: 'Pedometer',
          title: 'Pedômetro',
          drawerIcon: ({ color, size }) => (
            <Ionicons name="footsteps" size={size} color={color} />
          ),
        }}
      />

    </Drawer>
  );
}
