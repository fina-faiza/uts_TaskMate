import { Tabs } from 'expo-router';
import { Ionicons } from '@expo/vector-icons'; // 1. Impor library ikon

export default function TabLayout() {
  return (
    <Tabs screenOptions={{ 
      tabBarActiveTintColor: '#2196F3', // Warna saat tab dipilih
      tabBarLabelStyle: { fontSize: 10 }, // Menyesuaikan ukuran teks untuk layar kecil
    }}>
      <Tabs.Screen 
        name="index" 
        options={{ 
          title: 'Dashboard',
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="grid-outline" size={size} color={color} />
          ),
        }} 
      />
      <Tabs.Screen 
        name="detail" 
        options={{ 
          title: 'Detail',
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="list-circle-outline" size={size} color={color} />
          ),
        }} 
      />
    </Tabs>
  );
}
