import React, { useState } from 'react';
import { StyleSheet, Text, View, FlatList, TouchableOpacity, Modal, Dimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Feather } from '@expo/vector-icons';
import { useFonts, Poppins_400Regular, Poppins_500Medium, Poppins_600SemiBold, Poppins_700Bold, Poppins_800ExtraBold } from '@expo-google-fonts/poppins';

const { width } = Dimensions.get('window');

interface Booking {
  id: string; title: string; date: string; time: string; status: 'Pending' | 'Confirmed' | 'Rejected';
  pandits: number; assignedPandit?: string; rejectReason?: string;
}

const MY_BOOKINGS: Booking[] = [
  { id: '101', title: 'Grah Pravesh', date: 'Mar 24, 2026', time: '08:00 AM', status: 'Pending', pandits: 2 },
  { id: '102', title: 'Lakshmi Pooja', date: 'Feb 10, 2026', time: '06:00 PM', status: 'Confirmed', pandits: 1, assignedPandit: 'Pandit Sharma' },
  { id: '103', title: 'Satyanarayan Katha', date: 'Feb 05, 2026', time: '10:30 AM', status: 'Rejected', pandits: 1, rejectReason: 'All our Pandits are fully booked for this auspicious date. Please try another date.' },
];

const COLORS = {
  background: '#F8FAFC', primary: '#0F172A', secondary: '#64748B', card: '#FFFFFF',
  warning: '#F59E0B', warningLight: '#FEF3C7', success: '#10B981', successLight: '#D1FAE5',
  danger: '#EF4444', dangerLight: '#FEE2E2', accent: '#EA580C'
};

export default function BookingsScreen() {
  let [fontsLoaded] = useFonts({ Poppins_400Regular, Poppins_500Medium, Poppins_600SemiBold, Poppins_700Bold, Poppins_800ExtraBold });
  const [selectedBooking, setSelectedBooking] = useState<Booking | null>(null);

  if (!fontsLoaded) return null;

  return (
    <SafeAreaView style={styles.container}>
      <Modal visible={!!selectedBooking} transparent animationType="fade">
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={[styles.modalIconCircle, { backgroundColor: selectedBooking?.status === 'Pending' ? COLORS.warningLight : selectedBooking?.status === 'Confirmed' ? COLORS.successLight : COLORS.dangerLight }]}>
              <Feather name={selectedBooking?.status === 'Pending' ? "clock" : selectedBooking?.status === 'Confirmed' ? "check-circle" : "x-circle"} size={40} color={selectedBooking?.status === 'Pending' ? COLORS.warning : selectedBooking?.status === 'Confirmed' ? COLORS.success : COLORS.danger} />
            </View>
            <Text style={styles.modalTitle}>{selectedBooking?.status === 'Pending' ? 'Approval Pending' : selectedBooking?.status === 'Confirmed' ? 'Booking Confirmed!' : 'Booking Declined'}</Text>
            <Text style={styles.modalMessage}>
              {selectedBooking?.status === 'Pending' && "We are checking the availability of suitable Pandits."}
              {selectedBooking?.status === 'Confirmed' && `Good news! ${selectedBooking.assignedPandit} has been assigned to your event.`}
              {selectedBooking?.status === 'Rejected' && `Admin Comment: "${selectedBooking.rejectReason}"`}
            </Text>
            <TouchableOpacity style={[styles.modalButton, { backgroundColor: selectedBooking?.status === 'Pending' ? COLORS.warning : selectedBooking?.status === 'Confirmed' ? COLORS.success : COLORS.danger }]} onPress={() => setSelectedBooking(null)}>
              <Text style={styles.modalButtonText}>Got it</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      <View style={styles.headerRow}>
        <Text style={styles.headerTitle}>My Pujas</Text>
        <Text style={styles.headerSubtitle}>Track your sacred bookings</Text>
      </View>

      <FlatList
        data={MY_BOOKINGS}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ paddingHorizontal: 24, paddingBottom: 120 }}
        renderItem={({ item }) => {
          const bgLight = item.status === 'Pending' ? COLORS.warningLight : item.status === 'Confirmed' ? COLORS.successLight : COLORS.dangerLight;
          const txtColor = item.status === 'Pending' ? COLORS.warning : item.status === 'Confirmed' ? COLORS.success : COLORS.danger;
          return (
            <TouchableOpacity style={styles.premiumCard} activeOpacity={0.8} onPress={() => setSelectedBooking(item)}>
              <View style={styles.cardHeader}>
                <Text style={styles.eventTitle}>{item.title}</Text>
                <View style={[styles.badge, { backgroundColor: bgLight }]}><Text style={[styles.badgeText, { color: txtColor }]}>{item.status}</Text></View>
              </View>
              <View style={styles.divider} />
              <View style={styles.detailRow}>
                <Feather name="calendar" size={16} color={COLORS.secondary} />
                <Text style={styles.detailText}>{item.date} at {item.time}</Text>
              </View>
            </TouchableOpacity>
          );
        }}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  headerRow: { marginTop: 45, paddingHorizontal: 24, marginBottom: 25 },
  headerTitle: { fontSize: 34, fontFamily: 'Poppins_800ExtraBold', color: COLORS.primary, letterSpacing: -0.5 },
  headerSubtitle: { fontSize: 16, color: COLORS.secondary, fontFamily: 'Poppins_400Regular', marginTop: 4 },
  premiumCard: { backgroundColor: COLORS.card, borderRadius: 24, padding: 20, marginBottom: 16, elevation: 3, borderWidth: 1, borderColor: '#F1F5F9' },
  cardHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  eventTitle: { fontSize: 18, fontFamily: 'Poppins_700Bold', color: COLORS.primary },
  badge: { paddingVertical: 6, paddingHorizontal: 12, borderRadius: 100 },
  badgeText: { fontSize: 11, fontFamily: 'Poppins_800ExtraBold', textTransform: 'uppercase', letterSpacing: 0.5 },
  divider: { height: 1, backgroundColor: '#F1F5F9', marginVertical: 16 },
  detailRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 6 },
  detailText: { fontSize: 14, color: COLORS.secondary, marginLeft: 10, fontFamily: 'Poppins_500Medium' },
  modalOverlay: { flex: 1, backgroundColor: 'rgba(15, 23, 42, 0.65)', justifyContent: 'center', alignItems: 'center' }, 
  modalContent: { width: width * 0.85, backgroundColor: COLORS.card, borderRadius: 32, padding: 30, alignItems: 'center', elevation: 20 },
  modalIconCircle: { width: 80, height: 80, borderRadius: 40, justifyContent: 'center', alignItems: 'center', marginBottom: 20 },
  modalTitle: { fontSize: 22, fontFamily: 'Poppins_800ExtraBold', color: COLORS.primary, marginBottom: 12, textAlign: 'center' },
  modalMessage: { fontSize: 15, color: COLORS.secondary, textAlign: 'center', marginBottom: 30, lineHeight: 24, fontFamily: 'Poppins_500Medium' },
  modalButton: { width: '100%', paddingVertical: 16, borderRadius: 16, alignItems: 'center' },
  modalButtonText: { color: '#FFF', fontSize: 16, fontFamily: 'Poppins_700Bold' }
});