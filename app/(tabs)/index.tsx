import React, { useState } from 'react';
import { useFonts, Poppins_400Regular, Poppins_500Medium, Poppins_600SemiBold, Poppins_700Bold, Poppins_800ExtraBold } from '@expo-google-fonts/poppins';
import { StyleSheet, Text, View, FlatList, TouchableOpacity, Dimensions, Pressable, Modal, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Feather } from '@expo/vector-icons'; 
import { router } from 'expo-router'; 

const { width } = Dimensions.get('window');

interface EventData {
  id: string; title: string; description: string; icon: keyof typeof Feather.glyphMap; userBrings: string[]; panditBrings: string[];
}

const EVENTS: EventData[] = [
  { id: '1', title: 'Marriage Ceremony', description: 'Complete traditional Vedic marriage rituals.', icon: 'heart', userBrings: ['Fruits & Sweets', 'Flower Garlands', 'New Clothes', 'Mangalsutra'], panditBrings: ['Havan Samagri', 'Holy Water (Ganga Jal)', 'Pooja Thali', 'Sindoor'] },
  { id: '2', title: 'Grah Pravesh', description: 'House warming ceremony for peace and prosperity.', icon: 'home', userBrings: ['Coconut', 'Rice & Milk', 'Sweets', 'Flower Petals'], panditBrings: ['Navagraha Yantra', 'Havan Items', 'Kalasam', 'Turmeric'] },
  { id: '3', title: 'Lakshmi Pooja', description: 'Sacred prayer for wealth and business prosperity.', icon: 'sun', userBrings: ['Silver/Gold Coins', 'Lotus Flowers', 'Sweets', 'Diyas (Lamps)'], panditBrings: ['Lakshmi Idol/Photo', 'Kumkum', 'Incense Sticks', 'Pooja Bell'] },
];

const DATES = ['Mar 18', 'Mar 19', 'Mar 20', 'Mar 21'];
const TIME_SLOTS = ['08:00 AM', '10:30 AM', '01:00 PM', '04:00 PM'];

const COLORS = {
  background: '#F8FAFC', primary: '#0F172A', secondary: '#64748B', accent: '#EA580C', card: '#FFFFFF',
  danger: '#EF4444', success: '#10B981', successLight: '#D1FAE5', warning: '#F59E0B'
};

export default function HomeScreen() {
  let [fontsLoaded] = useFonts({ Poppins_400Regular, Poppins_500Medium, Poppins_600SemiBold, Poppins_700Bold, Poppins_800ExtraBold });
  const [step, setStep] = useState<'list' | 'details' | 'booking'>('list');
  const [selectedEvent, setSelectedEvent] = useState<EventData | null>(null);
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [numPandits, setNumPandits] = useState(1);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);

  if (!fontsLoaded) return null;

  const handleNextToBooking = () => setStep('booking');
  const handleSubmitRequest = () => setShowSuccessModal(true);

  const closeSuccessModal = () => {
    setShowSuccessModal(false); setStep('list'); setSelectedEvent(null); setSelectedTime(null); setSelectedDate(null); setNumPandits(1);
  };
  
  const handleLogout = () => {
    // We do NOT set isMenuOpen to false here. 
    // If we destroy the menu while the user is still touching it, the route cancels.
    
    // Force the router to navigate to the absolute root of the app
    router.navigate('/'); 
  };
  const SuccessModal = () => (
    <Modal visible={showSuccessModal} transparent animationType="fade">
      <View style={styles.modalOverlay}>
        <View style={styles.modalContent}>
          <View style={styles.modalIconCircle}><Feather name="clock" size={40} color={COLORS.warning} /></View>
          <Text style={styles.modalTitle}>Request Submitted!</Text>
          <Text style={styles.modalMessage}>Your request for {selectedEvent?.title} has been sent to the admin. You will be notified once a Pandit is assigned.</Text>
          <TouchableOpacity style={styles.modalButton} onPress={closeSuccessModal} activeOpacity={0.8}><Text style={styles.modalButtonText}>View My Bookings</Text></TouchableOpacity>
        </View>
      </View>
    </Modal>
  );

  if (step === 'list') {
    return (
      <View style={styles.container}>
        <View style={styles.headerRow}>
          <View><Text style={styles.headerTitle}>Sacred Services</Text></View>
          <TouchableOpacity style={styles.profileIcon} onPress={() => setIsMenuOpen(!isMenuOpen)} activeOpacity={0.7}><Text style={styles.profileInitials}>US</Text></TouchableOpacity>
        </View>
        <Text style={styles.headerSubtitle}>Select a ceremony to view details</Text>

        {isMenuOpen && <Pressable style={styles.overlay} onPress={() => setIsMenuOpen(false)} />}
        {isMenuOpen && (
          <View style={styles.dropdownMenu}>
            <TouchableOpacity style={styles.menuItem} onPress={() => setIsMenuOpen(false)}><Text style={styles.menuItemText}>My Profile</Text></TouchableOpacity>
            <View style={styles.menuDivider} />
            <TouchableOpacity style={styles.menuItem} onPress={handleLogout}><Text style={[styles.menuItemText, { color: COLORS.danger, fontWeight: '700' }]}>Logout</Text></TouchableOpacity>
          </View>
        )}

        <FlatList
          data={EVENTS}
          keyExtractor={(item) => item.id}
          contentContainerStyle={{ paddingHorizontal: 24, paddingBottom: 120, paddingTop: 10 }}
          renderItem={({ item }) => (
            <TouchableOpacity style={styles.premiumCard} onPress={() => { setSelectedEvent(item); setStep('details'); }} activeOpacity={0.9}>
              <View style={styles.cardTopRow}>
                <View style={styles.iconCirclePremium}><Feather name={item.icon} size={24} color={COLORS.accent} /></View>
                <View style={styles.cardInfo}>
                  <Text style={styles.eventName}>{item.title}</Text>
                  <Text style={styles.eventDesc} numberOfLines={2}>{item.description}</Text>
                </View>
              </View>
              <View style={styles.divider} />
              <View style={styles.cardBottomRow}>
                <Text style={styles.detailsText}>View Ritual Details</Text>
                <Feather name="arrow-right" size={16} color={COLORS.accent} />
              </View>
            </TouchableOpacity>
          )}
        />
      </View>
    );
  }

  if (step === 'details' && selectedEvent) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.detailHeader}>
          <TouchableOpacity style={styles.backCircle} onPress={() => setStep('list')} activeOpacity={0.7}><Feather name="chevron-left" size={26} color={COLORS.primary} style={{ marginLeft: -2 }} /></TouchableOpacity>
        </View>
        
        <ScrollView contentContainerStyle={{ padding: 24, paddingBottom: 150 }}>
          <View style={[styles.iconCirclePremium, { width: 80, height: 80, borderRadius: 40, marginBottom: 20 }]}><Feather name={selectedEvent.icon} size={40} color={COLORS.accent} /></View>
          <Text style={styles.profileName}>{selectedEvent.title}</Text>
          <Text style={styles.profileExpertise}>{selectedEvent.description}</Text>
          
          <View style={styles.requirementsBox}>
            <Text style={styles.sectionTitle}>What You Need To Bring</Text>
            {selectedEvent.userBrings.map((item, index) => <Text key={index} style={styles.listItem}>• {item}</Text>)}
            <View style={styles.divider} />
            <Text style={styles.sectionTitle}>What Pandit Will Bring</Text>
            {selectedEvent.panditBrings.map((item, index) => <Text key={index} style={styles.listItem}>• {item}</Text>)}
          </View>
        </ScrollView>

        <View style={styles.bottomBar}>
          <TouchableOpacity style={styles.mainBookButton} onPress={handleNextToBooking} activeOpacity={0.9}><Text style={styles.mainBookButtonText}>Next: Select Date & Time</Text></TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <SuccessModal />
      <View style={styles.detailHeader}>
        <TouchableOpacity style={styles.backCircle} onPress={() => setStep('details')} activeOpacity={0.7}><Feather name="chevron-left" size={26} color={COLORS.primary} style={{ marginLeft: -2 }} /></TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={{ padding: 24, paddingBottom: 150 }}>
        <Text style={styles.profileName}>Book {selectedEvent?.title}</Text>
        <Text style={styles.profileExpertise}>Fill in details to request a Pandit</Text>

        <Text style={[styles.sectionTitle, { marginTop: 30 }]}>Select Date</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ flexDirection: 'row', marginTop: 10 }}>
          {DATES.map((date) => (
            <TouchableOpacity key={date} style={[styles.pill, selectedDate === date && styles.pillSelected]} onPress={() => setSelectedDate(date)}>
              <Text style={[styles.pillText, selectedDate === date && styles.pillTextSelected]}>{date}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        <Text style={[styles.sectionTitle, { marginTop: 30 }]}>Select Time</Text>
        <View style={styles.timeGrid}>
          {TIME_SLOTS.map((time) => (
            <TouchableOpacity key={time} style={[styles.timeSlot, selectedTime === time && styles.timeSlotSelected]} onPress={() => setSelectedTime(time)}>
              <Text style={[styles.timeText, selectedTime === time && styles.timeTextSelected]}>{time}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <Text style={[styles.sectionTitle, { marginTop: 20 }]}>Number of Pandits Required</Text>
        <View style={styles.stepperContainer}>
          <TouchableOpacity style={styles.stepperBtn} onPress={() => setNumPandits(Math.max(1, numPandits - 1))}><Feather name="minus" size={24} color={COLORS.primary} /></TouchableOpacity>
          <Text style={styles.stepperNumber}>{numPandits}</Text>
          <TouchableOpacity style={styles.stepperBtn} onPress={() => setNumPandits(numPandits + 1)}><Feather name="plus" size={24} color={COLORS.primary} /></TouchableOpacity>
        </View>
      </ScrollView>

      <View style={styles.bottomBar}>
        <TouchableOpacity style={[styles.mainBookButton, (!selectedDate || !selectedTime) && styles.mainBookButtonDisabled]} disabled={!selectedDate || !selectedTime} onPress={handleSubmitRequest}>
          <Text style={styles.mainBookButtonText}>Submit Request</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  headerRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 45, paddingHorizontal: 24 },
  headerTitle: { fontSize: 34, fontFamily: 'Poppins_800ExtraBold', color: COLORS.primary, letterSpacing: -0.5 },
  headerSubtitle: { fontSize: 16, color: COLORS.secondary, fontFamily: 'Poppins_500Medium', marginTop: 4, paddingHorizontal: 24, marginBottom: 25 },
  profileIcon: { width: 38, height: 38, borderRadius: 19, backgroundColor: COLORS.accent, justifyContent: 'center', alignItems: 'center' },
  profileInitials: { color: '#FFF', fontFamily: 'Poppins_700Bold', fontSize: 14 },
  overlay: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, zIndex: 90 },
  dropdownMenu: { position: 'absolute', top: 105, right: 24, backgroundColor: '#FFF', borderRadius: 16, width: 150, zIndex: 100, elevation: 10 },
  menuItem: { paddingVertical: 14, paddingHorizontal: 16 },
  menuItemText: { fontSize: 15, color: COLORS.primary, fontFamily: 'Poppins_600SemiBold' },
  menuDivider: { height: 1, backgroundColor: '#F1F5F9' },
  premiumCard: { backgroundColor: COLORS.card, borderRadius: 24, padding: 20, marginBottom: 16, elevation: 3 },
  cardTopRow: { flexDirection: 'row', alignItems: 'center' },
  iconCirclePremium: { width: 56, height: 56, borderRadius: 20, backgroundColor: '#FFF7ED', justifyContent: 'center', alignItems: 'center', borderWidth: 1, borderColor: '#FFEDD5' },
  cardInfo: { marginLeft: 16, flex: 1 },
  eventName: { fontSize: 18, fontFamily: 'Poppins_700Bold', color: COLORS.primary, marginBottom: 2 },
  eventDesc: { fontSize: 13, color: COLORS.secondary, fontFamily: 'Poppins_500Medium' },
  divider: { height: 1, backgroundColor: '#F1F5F9', marginVertical: 16 },
  cardBottomRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  detailsText: { color: COLORS.accent, fontFamily: 'Poppins_700Bold', fontSize: 13 },
  detailHeader: { paddingHorizontal: 20, paddingTop: 10, marginTop: 50 },
  backCircle: { width: 44, height: 44, borderRadius: 22, backgroundColor: '#FFF', justifyContent: 'center', alignItems: 'center', elevation: 5 },
  profileName: { fontSize: 26, fontFamily: 'Poppins_800ExtraBold', color: COLORS.primary, marginTop: 10 },
  profileExpertise: { fontSize: 15, color: COLORS.secondary, marginTop: 6, fontFamily: 'Poppins_500Medium', lineHeight: 22 },
  requirementsBox: { backgroundColor: '#FFF', borderRadius: 20, padding: 20, marginTop: 30, borderWidth: 1, borderColor: '#E2E8F0' },
  sectionTitle: { fontSize: 17, fontFamily: 'Poppins_700Bold', color: COLORS.primary, marginBottom: 15 },
  listItem: { fontSize: 15, color: COLORS.secondary, marginBottom: 8, fontFamily: 'Poppins_500Medium' },
  bottomBar: { position: 'absolute', bottom: 0, left: 0, right: 0, backgroundColor: '#FFF', paddingHorizontal: 24, paddingTop: 15, paddingBottom: 90, borderTopWidth: 1, borderColor: '#F1F5F9' },
  mainBookButton: { backgroundColor: COLORS.primary, paddingVertical: 18, borderRadius: 20, alignItems: 'center' },  
  mainBookButtonDisabled: { backgroundColor: '#CBD5E1' },
  mainBookButtonText: { color: '#FFF', fontSize: 16, fontFamily: 'Poppins_700Bold' },
  pill: { paddingHorizontal: 24, paddingVertical: 12, backgroundColor: '#FFF', borderRadius: 100, marginRight: 12, borderWidth: 1, borderColor: '#E2E8F0' },
  pillSelected: { backgroundColor: COLORS.accent, borderColor: COLORS.accent },
  pillText: { fontSize: 15, color: COLORS.secondary, fontFamily: 'Poppins_600SemiBold' },
  pillTextSelected: { color: '#FFF', fontFamily: 'Poppins_700Bold' },
  timeGrid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', marginTop: 10 },
  timeSlot: { width: '47%', backgroundColor: '#FFF', paddingVertical: 16, borderRadius: 16, marginBottom: 16, alignItems: 'center', borderWidth: 1, borderColor: '#E2E8F0' },
  timeSlotSelected: { backgroundColor: COLORS.accent, borderColor: COLORS.accent },
  timeText: { fontSize: 15, color: COLORS.secondary, fontFamily: 'Poppins_600SemiBold' },
  timeTextSelected: { color: '#FFF', fontFamily: 'Poppins_700Bold' },
  stepperContainer: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#FFF', borderRadius: 16, borderWidth: 1, borderColor: '#E2E8F0', alignSelf: 'flex-start', marginTop: 10 },
  stepperBtn: { padding: 15 },
  stepperNumber: { fontSize: 20, fontFamily: 'Poppins_700Bold', color: COLORS.primary, paddingHorizontal: 20 },
  modalOverlay: { flex: 1, backgroundColor: 'rgba(15, 23, 42, 0.65)', justifyContent: 'center', alignItems: 'center' }, 
  modalContent: { width: width * 0.85, backgroundColor: COLORS.card, borderRadius: 32, padding: 30, alignItems: 'center', elevation: 20 },
  modalIconCircle: { width: 80, height: 80, borderRadius: 40, backgroundColor: '#FEF3C7', justifyContent: 'center', alignItems: 'center', marginBottom: 20 },
  modalTitle: { fontSize: 22, fontFamily: 'Poppins_800ExtraBold', color: COLORS.primary, marginBottom: 12, textAlign: 'center' },
  modalMessage: { fontSize: 15, color: COLORS.secondary, textAlign: 'center', marginBottom: 30, lineHeight: 24, fontFamily: 'Poppins_500Medium' },
  modalButton: { backgroundColor: COLORS.accent, width: '100%', paddingVertical: 16, borderRadius: 16, alignItems: 'center' },
  modalButtonText: { color: '#FFF', fontSize: 16, fontFamily: 'Poppins_700Bold' }
});