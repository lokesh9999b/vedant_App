import React from 'react';
import { StyleSheet, Text, View, TouchableOpacity, Dimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Feather } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useFonts, Poppins_400Regular, Poppins_500Medium, Poppins_600SemiBold, Poppins_700Bold, Poppins_800ExtraBold } from '@expo-google-fonts/poppins';

const { height } = Dimensions.get('window');

const COLORS = {
  background: '#F8FAFC', primary: '#0F172A', secondary: '#64748B', accent: '#EA580C', card: '#FFFFFF', border: '#E2E8F0'
};

export default function LoginScreen() {
  let [fontsLoaded] = useFonts({ Poppins_400Regular, Poppins_500Medium, Poppins_600SemiBold, Poppins_700Bold, Poppins_800ExtraBold });
  if (!fontsLoaded) return null;

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.topSection}>
        <View style={styles.logoCircle}>
          <Text style={styles.logoIcon}>🕉️</Text>
        </View>
        <Text style={styles.title}>Vedant Hub</Text>
        <Text style={styles.subtitle}>Book trusted Vedic scholars for your sacred ceremonies.</Text>
      </View>

      <View style={styles.bottomSection}>
        <TouchableOpacity style={styles.googleButton} onPress={() => router.replace('/(tabs)')} activeOpacity={0.8}>
          <Feather name="user" size={22} color={COLORS.primary} style={styles.buttonIcon} />
          <Text style={styles.googleButtonText}>Continue as User</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.adminButton} onPress={() => router.replace('/admin')} activeOpacity={0.8}>
          <Feather name="shield" size={20} color={COLORS.secondary} style={styles.buttonIcon} />
          <Text style={styles.adminButtonText}>Admin Access</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background, justifyContent: 'space-between', paddingHorizontal: 30 },
  topSection: { marginTop: height * 0.15, alignItems: 'center' },
  logoCircle: { width: 100, height: 100, borderRadius: 50, backgroundColor: '#FFF7ED', justifyContent: 'center', alignItems: 'center', marginBottom: 30, borderWidth: 1, borderColor: '#FFEDD5', elevation: 10 },
  logoIcon: { fontSize: 45 },
  title: { fontSize: 36, fontFamily: 'Poppins_800ExtraBold', color: COLORS.primary, marginBottom: 10, letterSpacing: -1 },
  subtitle: { fontSize: 16, fontFamily: 'Poppins_500Medium', color: COLORS.secondary, textAlign: 'center', lineHeight: 24, paddingHorizontal: 10 },
  bottomSection: { marginBottom: height * 0.08, width: '100%' },
  googleButton: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', backgroundColor: COLORS.card, paddingVertical: 18, borderRadius: 20, marginBottom: 20, borderWidth: 1, borderColor: COLORS.border, elevation: 5 },
  buttonIcon: { marginRight: 12 },
  googleButtonText: { fontSize: 18, fontFamily: 'Poppins_700Bold', color: COLORS.primary },
  adminButton: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', paddingVertical: 15 },
  adminButtonText: { fontSize: 15, fontFamily: 'Poppins_600SemiBold', color: COLORS.secondary }
});