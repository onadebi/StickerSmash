import Ionicons from '@expo/vector-icons/Ionicons';
import { Tabs } from 'expo-router';
import { Image } from 'react-native';

export default function RootLayout() {
  return (
    <Tabs screenOptions={{
      tabBarActiveTintColor: '#ffd33d',
      headerStyle: {
      backgroundColor: '#25292e',
      },
      headerShadowVisible: false,
      headerTintColor: '#fff',
      tabBarStyle:{
      backgroundColor: '#25292e',
      borderTopWidth:0,
      },
    }}>

      <Tabs.Screen name="index" options={{
      title: 'Home', tabBarIcon: ({ color, size }) => (
        <Ionicons name="home" color={color} size={size} />
      ),
      }} />

      <Tabs.Screen name="about" options={{
      title: 'About Page', tabBarIcon: ({ color, size }) => (
        <Ionicons name="information-circle" color={color} size={size} />
      ),
      }} />
      
      <Tabs.Screen name="emoji" options={{
      title: 'Emoji 5', tabBarIcon: ({ focused }) => (
        <Image 
        source={require('../../assets/images/emoji5.png')}
        style={{ width: 24, height: 24 }}
        />
      ),
      }} />

    </Tabs>
  );
}
