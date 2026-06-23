import { Tabs } from 'expo-router';
import { StyleSheet } from 'react-native';
import { Feather } from '@expo/vector-icons'; // IMPORTING THE ICONS

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false, 
        tabBarActiveTintColor: '#EA580C',   // Saffron for active tab
        tabBarInactiveTintColor: '#94A3B8', // Slate for inactive tab
        tabBarStyle: {
          position: 'absolute',
          backgroundColor: '#FFFFFF',
          bottom: 0,                  
          marginBottom: 0,           
          left: 20,                   
          right: 20,                  
          borderRadius: 24,           
          height: 65,                 
          borderTopWidth: 0,          
          paddingBottom: 8,           
          paddingTop: 8,
          shadowColor: '#0F172A',
          shadowOpacity: 0.08,
          shadowRadius: 20,
          shadowOffset: { width: 0, height: 10 },
          elevation: 10,
        },
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: '700',
          marginTop: -5,
        }
      }}
    >
      {/* TAB 1: The Main Home Screen (your index.tsx file) */}
      <Tabs.Screen
        name="index"
        options={{
          title: 'Home',
          tabBarIcon: ({ color }) => (
            <Feather name="home" size={24} color={color} />
          ),
        }}
      />

      {/* TAB 2: A placeholder for future bookings */}
      <Tabs.Screen
        name="bookings" // You can create a bookings.tsx file later for this!
        options={{
          title: 'My Bookings',
          tabBarIcon: ({ color }) => (
            <Feather name="calendar" size={24} color={color} />
          ),
        }}
      />
    </Tabs>
  );
}