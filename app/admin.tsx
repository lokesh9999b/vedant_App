import React, { useState } from 'react';
import { StyleSheet, Text, View, FlatList, TouchableOpacity, Modal, TextInput, useWindowDimensions, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Feather } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useFonts, Poppins_400Regular, Poppins_500Medium, Poppins_600SemiBold, Poppins_700Bold, Poppins_800ExtraBold } from '@expo-google-fonts/poppins';

const COLORS = {
  background: '#F1F5F9', sidebar: '#0F172A', primary: '#0F172A', secondary: '#64748B',
  accent: '#EA580C', card: '#FFFFFF', success: '#10B981', danger: '#EF4444', border: '#E2E8F0', inputBg: '#F8FAFC'
};

const INITIAL_REQUESTS = [
  { id: '1', user: 'Rahul Verma', event: 'Grah Pravesh', date: 'Mar 24, 2026', time: '08:00 AM', pandits: 2, status: 'Pending' },
  { id: '2', user: 'Priya Sharma', event: 'Marriage Ceremony', date: 'Apr 12, 2026', time: '09:30 AM', pandits: 3, status: 'Pending' },
];

const INITIAL_PANDITS = [
  { id: 'p1', name: 'Pandit Sharma', expertise: 'Marriages & Vastu', experience: '15 Yrs' },
  { id: 'p2', name: 'Vedant Joshi', expertise: 'Grah Pravesh & Havan', experience: '10 Yrs' },
];

export default function AdminDashboard() {
  let [fontsLoaded] = useFonts({ Poppins_400Regular, Poppins_500Medium, Poppins_600SemiBold, Poppins_700Bold, Poppins_800ExtraBold });
  const { width } = useWindowDimensions();
  const isMobile = width < 768;

  const [activeTab, setActiveTab] = useState<'pending' | 'pandits'>('pending');
  const [requests, setRequests] = useState(INITIAL_REQUESTS);
  const [panditsList, setPanditsList] = useState(INITIAL_PANDITS);
  
  // Modal States
  const [assignModalVisible, setAssignModalVisible] = useState(false);
  const [rejectModalVisible, setRejectModalVisible] = useState(false);
  const [panditFormVisible, setPanditFormVisible] = useState(false);
  const [selectedRequestId, setSelectedRequestId] = useState<string | null>(null);
  const [rejectReason, setRejectReason] = useState('');
  const [panditName, setPanditName] = useState('');
  const [panditExpertise, setPanditExpertise] = useState('');
  const [panditExp, setPanditExp] = useState('');

  if (!fontsLoaded) return null;

  // Actions
  const handleConfirmAssignment = (panditName: string) => {
    setRequests(requests.filter(req => req.id !== selectedRequestId));
    setAssignModalVisible(false); alert(`Booking Approved! Assigned to ${panditName}.`);
  };

  const handleConfirmRejection = () => {
    if (!rejectReason) return alert("Please provide a reason.");
    setRequests(requests.filter(req => req.id !== selectedRequestId));
    setRejectModalVisible(false); setRejectReason(''); alert('Booking Rejected. User notified.');
  };

  const handleSavePandit = () => {
    if (!panditName) return;
    setPanditsList([...panditsList, { id: Math.random().toString(), name: panditName, expertise: panditExpertise, experience: panditExp }]);
    setPanditFormVisible(false); setPanditName(''); setPanditExpertise(''); setPanditExp('');
  };

  const layoutStyle = isMobile ? { flexDirection: 'column' as const } : { flexDirection: 'row' as const };

  return (
    <SafeAreaView style={[styles.container, layoutStyle]}>
      
      {/* ================= MODALS ================= */}
      <Modal visible={assignModalVisible} transparent animationType="fade">
        <View style={styles.modalOverlay}>
          <View style={[styles.modalContent, { width: isMobile ? '90%' : 450 }]}>
            <Text style={styles.modalTitle}>Assign Pandit</Text>
            <FlatList data={panditsList} keyExtractor={item => item.id} style={{ width: '100%', maxHeight: 250, marginBottom: 20 }} renderItem={({ item }) => (
                <TouchableOpacity style={styles.panditSelectCard} onPress={() => handleConfirmAssignment(item.name)}>
                  <View style={styles.avatarMini}><Text style={styles.avatarMiniText}>{item.name.charAt(0)}</Text></View>
                  <View><Text style={styles.panditSelectName}>{item.name}</Text><Text style={styles.panditSelectExp}>{item.expertise} • {item.experience}</Text></View>
                </TouchableOpacity>
              )} />
            <TouchableOpacity style={styles.cancelBtn} onPress={() => setAssignModalVisible(false)}><Text style={styles.cancelBtnText}>Cancel</Text></TouchableOpacity>
          </View>
        </View>
      </Modal>

      <Modal visible={rejectModalVisible} transparent animationType="fade">
        <View style={styles.modalOverlay}>
          <View style={[styles.modalContent, { width: isMobile ? '90%' : 450 }]}>
            <Text style={styles.modalTitle}>Reject Booking</Text>
            <TextInput style={styles.textArea} placeholder="Reason..." multiline value={rejectReason} onChangeText={setRejectReason} />
            <View style={{ flexDirection: 'row', width: '100%' }}>
              <TouchableOpacity style={[styles.cancelBtn, { flex: 1, marginRight: 10 }]} onPress={() => setRejectModalVisible(false)}><Text style={styles.cancelBtnText}>Cancel</Text></TouchableOpacity>
              <TouchableOpacity style={[styles.confirmRejectBtn, { flex: 1 }]} onPress={handleConfirmRejection}><Text style={styles.confirmRejectText}>Send Rejection</Text></TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>

      <Modal visible={panditFormVisible} transparent animationType="fade">
        <View style={styles.modalOverlay}>
          <View style={[styles.modalContent, { width: isMobile ? '90%' : 450 }]}>
            <Text style={styles.modalTitle}>Add Pandit</Text>
            <TextInput style={styles.input} placeholder="Full Name" value={panditName} onChangeText={setPanditName} />
            <TextInput style={styles.input} placeholder="Expertise" value={panditExpertise} onChangeText={setPanditExpertise} />
            <TextInput style={styles.input} placeholder="Experience" value={panditExp} onChangeText={setPanditExp} />
            <View style={{ flexDirection: 'row', width: '100%', marginTop: 10 }}>
              <TouchableOpacity style={[styles.cancelBtn, { flex: 1, marginRight: 10 }]} onPress={() => setPanditFormVisible(false)}><Text style={styles.cancelBtnText}>Cancel</Text></TouchableOpacity>
              <TouchableOpacity style={[styles.saveBtn, { flex: 1 }]} onPress={handleSavePandit}><Text style={styles.saveBtnText}>Save</Text></TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>

      {/* ================= NAVIGATION ================= */}
      {isMobile ? (
        <View style={styles.mobileHeader}>
          <View style={styles.mobileHeaderTop}>
            <View style={styles.logoContainerMobile}><Text style={styles.logoIcon}>🕉️</Text><Text style={styles.logoTextMobile}>Vedant Admin</Text></View>
            <TouchableOpacity onPress={() => router.replace('/')}><Feather name="log-out" size={24} color="#FFF" /></TouchableOpacity>
          </View>
          <View style={styles.mobileNavRow}>
            <TouchableOpacity style={activeTab === 'pending' ? styles.mobileNavItemActive : styles.mobileNavItem} onPress={() => setActiveTab('pending')}><Text style={activeTab === 'pending' ? styles.navTextActive : styles.navText}>Pending</Text></TouchableOpacity>
            <TouchableOpacity style={activeTab === 'pandits' ? styles.mobileNavItemActive : styles.mobileNavItem} onPress={() => setActiveTab('pandits')}><Text style={activeTab === 'pandits' ? styles.navTextActive : styles.navText}>Pandits</Text></TouchableOpacity>
          </View>
        </View>
      ) : (
        <View style={styles.sidebarDesktop}>
          <View style={styles.logoContainer}><Text style={styles.logoIcon}>🕉️</Text><Text style={styles.logoText}>Vedant Admin</Text></View>
          <TouchableOpacity style={activeTab === 'pending' ? styles.navItemActive : styles.navItem} onPress={() => setActiveTab('pending')}><Feather name="inbox" size={20} color={activeTab === 'pending' ? "#FFF" : "#94A3B8"} /><Text style={activeTab === 'pending' ? styles.navTextActive : styles.navText}>Pending Requests</Text></TouchableOpacity>
          <TouchableOpacity style={activeTab === 'pandits' ? styles.navItemActive : styles.navItem} onPress={() => setActiveTab('pandits')}><Feather name="users" size={20} color={activeTab === 'pandits' ? "#FFF" : "#94A3B8"} /><Text style={activeTab === 'pandits' ? styles.navTextActive : styles.navText}>Manage Pandits</Text></TouchableOpacity>
          <TouchableOpacity style={styles.logoutBtn} onPress={() => router.replace('/')}><Feather name="log-out" size={18} color="#94A3B8" /><Text style={styles.navText}>Logout</Text></TouchableOpacity>
        </View>
      )}

      {/* ================= MAIN CONTENT ================= */}
      <View style={[styles.mainContent, { padding: isMobile ? 20 : 40 }]}>
        
        {/* TAB 1: PENDING REQUESTS */}
        {activeTab === 'pending' && (
          <View style={{ flex: 1 }}>
            <View style={styles.header}>
              <Text style={styles.pageTitle}>Pending Approvals</Text>
              <Text style={styles.pageSubtitle}>Assign Pandits or provide rejection feedback.</Text>
            </View>
            
            {isMobile ? (
              // MOBILE VIEW: STACKED CARDS
              <FlatList data={requests} keyExtractor={item => item.id} ListEmptyComponent={<Text style={styles.emptyText}>No pending requests.</Text>} renderItem={({ item }) => (
                <View style={styles.mobileCard}>
                  <View style={styles.mobileCardHeader}>
                    <Text style={styles.tdBold}>{item.user}</Text>
                    <View style={styles.badge}><Text style={styles.badgeText}>{item.pandits} Pandit(s)</Text></View>
                  </View>
                  <Text style={styles.td}>{item.event}</Text>
                  <Text style={[styles.tdSmall, { marginBottom: 15 }]}>{item.date} at {item.time}</Text>
                  
                  <View style={{ flexDirection: 'row', width: '100%' }}>
                    <TouchableOpacity style={[styles.rejectBtn, { flex: 1, marginRight: 10, alignItems: 'center' }]} onPress={() => { setSelectedRequestId(item.id); setRejectModalVisible(true); }}>
                      <Text style={{ color: COLORS.danger, fontFamily: 'Poppins_600SemiBold' }}>Reject</Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={[styles.approveBtn, { flex: 1, justifyContent: 'center', marginLeft: 0 }]} onPress={() => { setSelectedRequestId(item.id); setAssignModalVisible(true); }}>
                      <Feather name="check" size={16} color="#FFF" />
                      <Text style={styles.approveText}>Assign</Text>
                    </TouchableOpacity>
                  </View>
                </View>
              )} />
            ) : (
              // DESKTOP VIEW: FULL WIDE TABLE
              <View style={styles.tableContainer}>
                <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ width: '100%', minWidth: 800 }}>
                  <View style={{ width: '100%' }}>
                    <View style={styles.tableHeaderRow}>
                      <Text style={[styles.th, { flex: 2 }]}>Client</Text>
                      <Text style={[styles.th, { flex: 2 }]}>Event</Text>
                      <Text style={[styles.th, { flex: 2 }]}>Date & Time</Text>
                      <Text style={[styles.th, { flex: 1 }]}>Pandits</Text>
                      <Text style={[styles.th, { flex: 2, textAlign: 'right' }]}>Action</Text>
                    </View>
                    <FlatList data={requests} keyExtractor={item => item.id} ListEmptyComponent={<Text style={styles.emptyText}>No pending requests.</Text>} renderItem={({ item }) => (
                        <View style={styles.tableRow}>
                          <View style={{ flex: 2 }}><Text style={styles.tdBold}>{item.user}</Text></View>
                          <View style={{ flex: 2 }}><Text style={styles.td}>{item.event}</Text></View>
                          <View style={{ flex: 2 }}><Text style={styles.tdBold}>{item.date}</Text><Text style={styles.tdSmall}>{item.time}</Text></View>
                          <View style={{ flex: 1 }}><Text style={styles.td}>{item.pandits}</Text></View>
                          <View style={[styles.actionCell, { flex: 2 }]}>
                            <TouchableOpacity style={styles.rejectBtn} onPress={() => { setSelectedRequestId(item.id); setRejectModalVisible(true); }}><Feather name="x" size={18} color={COLORS.danger} /></TouchableOpacity>
                            <TouchableOpacity style={styles.approveBtn} onPress={() => { setSelectedRequestId(item.id); setAssignModalVisible(true); }}><Feather name="check" size={18} color="#FFF" /><Text style={styles.approveText}>Assign</Text></TouchableOpacity>
                          </View>
                        </View>
                      )} />
                  </View>
                </ScrollView>
              </View>
            )}
          </View>
        )}

        {/* TAB 2: MANAGE PANDITS */}
        {activeTab === 'pandits' && (
          <View style={{ flex: 1 }}>
            <View style={[styles.header, { flexDirection: isMobile ? 'column' : 'row', justifyContent: 'space-between', alignItems: isMobile ? 'flex-start' : 'center' }]}>
              <View style={{ marginBottom: isMobile ? 15 : 0 }}><Text style={styles.pageTitle}>Manage Staff</Text><Text style={styles.pageSubtitle}>Add or remove Pandits.</Text></View>
              <TouchableOpacity style={[styles.addPanditBtn, isMobile && { width: '100%', justifyContent: 'center' }]} onPress={() => setPanditFormVisible(true)}><Feather name="plus" size={20} color="#FFF" /><Text style={styles.addPanditText}>Add Pandit</Text></TouchableOpacity>
            </View>
            
            {isMobile ? (
              // MOBILE VIEW: STACKED CARDS
              <FlatList data={panditsList} keyExtractor={item => item.id} renderItem={({ item }) => (
                <View style={styles.mobileCard}>
                  <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 15 }}>
                    <View style={styles.avatarMini}><Text style={styles.avatarMiniText}>{item.name.charAt(0)}</Text></View>
                    <View>
                      <Text style={styles.tdBold}>{item.name}</Text>
                      <Text style={styles.tdSmall}>{item.expertise} • {item.experience}</Text>
                    </View>
                  </View>
                  <TouchableOpacity style={[styles.rejectBtn, { alignItems: 'center', paddingVertical: 12 }]} onPress={() => setPanditsList(panditsList.filter(p => p.id !== item.id))}>
                    <Text style={{ color: COLORS.danger, fontFamily: 'Poppins_600SemiBold' }}>Remove Pandit</Text>
                  </TouchableOpacity>
                </View>
              )} />
            ) : (
              // DESKTOP VIEW: FULL WIDE TABLE
              <View style={styles.tableContainer}>
                <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ width: '100%', minWidth: 700 }}>
                  <View style={{ width: '100%' }}>
                    <View style={styles.tableHeaderRow}>
                      <Text style={[styles.th, { flex: 2 }]}>Pandit Name</Text>
                      <Text style={[styles.th, { flex: 2 }]}>Expertise</Text>
                      <Text style={[styles.th, { flex: 1 }]}>Exp.</Text>
                      <Text style={[styles.th, { flex: 1, textAlign: 'right' }]}>Action</Text>
                    </View>
                    <FlatList data={panditsList} keyExtractor={item => item.id} renderItem={({ item }) => (
                        <View style={styles.tableRow}>
                          <View style={{ flex: 2, flexDirection: 'row', alignItems: 'center' }}><View style={styles.avatarMini}><Text style={styles.avatarMiniText}>{item.name.charAt(0)}</Text></View><Text style={styles.tdBold}>{item.name}</Text></View>
                          <View style={{ flex: 2 }}><Text style={styles.td}>{item.expertise}</Text></View>
                          <View style={{ flex: 1 }}><Text style={styles.td}>{item.experience}</Text></View>
                          <View style={[styles.actionCell, { flex: 1 }]}><TouchableOpacity style={[styles.rejectBtn, { padding: 8 }]} onPress={() => setPanditsList(panditsList.filter(p => p.id !== item.id))}><Feather name="trash-2" size={16} color={COLORS.danger} /></TouchableOpacity></View>
                        </View>
                      )} />
                  </View>
                </ScrollView>
              </View>
            )}
          </View>
        )}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  
  // Desktop
  sidebarDesktop: { width: 280, backgroundColor: COLORS.sidebar, padding: 24, paddingTop: 40, height: '100%' },
  logoContainer: { flexDirection: 'row', alignItems: 'center', marginBottom: 50 },
  logoIcon: { fontSize: 28, marginRight: 12 },
  logoText: { color: '#FFF', fontSize: 22, fontFamily: 'Poppins_700Bold' },
  navItemActive: { flexDirection: 'row', alignItems: 'center', backgroundColor: 'rgba(255,255,255,0.1)', padding: 16, borderRadius: 12, marginBottom: 10 },
  navItem: { flexDirection: 'row', alignItems: 'center', padding: 16, marginBottom: 10 },
  navTextActive: { color: '#FFF', fontSize: 16, fontFamily: 'Poppins_600SemiBold', marginLeft: 15 },
  navText: { color: '#94A3B8', fontSize: 16, fontFamily: 'Poppins_600SemiBold', marginLeft: 15 },
  logoutBtn: { flexDirection: 'row', alignItems: 'center', padding: 16, marginTop: 'auto' },
  
  // Mobile Navigation
  mobileHeader: { backgroundColor: COLORS.sidebar, padding: 20, paddingTop: 40 },
  mobileHeaderTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 },
  logoContainerMobile: { flexDirection: 'row', alignItems: 'center' },
  logoTextMobile: { color: '#FFF', fontSize: 18, fontFamily: 'Poppins_700Bold', marginLeft: 10 },
  mobileNavRow: { flexDirection: 'row', backgroundColor: 'rgba(255,255,255,0.05)', borderRadius: 12, padding: 4 },
  mobileNavItem: { flex: 1, paddingVertical: 10, alignItems: 'center', borderRadius: 8 },
  mobileNavItemActive: { flex: 1, paddingVertical: 10, alignItems: 'center', backgroundColor: 'rgba(255,255,255,0.15)', borderRadius: 8 },
  
  // Mobile Data Cards
  mobileCard: { backgroundColor: COLORS.card, borderRadius: 16, padding: 20, marginBottom: 16, borderWidth: 1, borderColor: COLORS.border, elevation: 2, shadowColor: '#000', shadowOpacity: 0.05, shadowRadius: 10 },
  mobileCardHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 },
  badge: { backgroundColor: '#F1F5F9', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 100 },
  badgeText: { fontSize: 12, fontFamily: 'Poppins_700Bold', color: COLORS.secondary },
  
  // General & Desktop Tables
  mainContent: { flex: 1 },
  header: { marginBottom: 30 },
  pageTitle: { fontSize: 28, fontFamily: 'Poppins_800ExtraBold', color: COLORS.primary },
  pageSubtitle: { fontSize: 15, color: COLORS.secondary, fontFamily: 'Poppins_400Regular', marginTop: 4 },
  tableContainer: { backgroundColor: COLORS.card, borderRadius: 20, padding: 20, shadowColor: '#000', shadowOpacity: 0.05, shadowRadius: 15, elevation: 5 },
  tableHeaderRow: { flexDirection: 'row', borderBottomWidth: 1, borderBottomColor: COLORS.border, paddingBottom: 15, marginBottom: 10 },
  th: { color: COLORS.secondary, fontFamily: 'Poppins_700Bold', fontSize: 13, textTransform: 'uppercase' },
  tableRow: { flexDirection: 'row', alignItems: 'center', paddingVertical: 15, borderBottomWidth: 1, borderBottomColor: '#F8FAFC' },
  tdBold: { fontSize: 15, fontFamily: 'Poppins_600SemiBold', color: COLORS.primary },
  td: { fontSize: 15, color: COLORS.secondary, fontFamily: 'Poppins_500Medium' },
  tdSmall: { fontSize: 13, color: COLORS.secondary, fontFamily: 'Poppins_400Regular', marginTop: 2 },
  actionCell: { flexDirection: 'row', justifyContent: 'flex-end', alignItems: 'center' },
  approveBtn: { flexDirection: 'row', alignItems: 'center', backgroundColor: COLORS.success, paddingVertical: 10, paddingHorizontal: 16, borderRadius: 12, marginLeft: 10 },
  approveText: { color: '#FFF', fontFamily: 'Poppins_700Bold', fontSize: 14, marginLeft: 6 },
  rejectBtn: { padding: 10, backgroundColor: '#FEE2E2', borderRadius: 12 },
  emptyText: { textAlign: 'center', padding: 40, color: COLORS.secondary, fontFamily: 'Poppins_500Medium', fontSize: 16 },
  addPanditBtn: { flexDirection: 'row', alignItems: 'center', backgroundColor: COLORS.accent, paddingVertical: 12, paddingHorizontal: 20, borderRadius: 12, alignSelf: 'flex-start' },
  addPanditText: { color: '#FFF', fontFamily: 'Poppins_700Bold', marginLeft: 8 },
  avatarMini: { width: 36, height: 36, borderRadius: 18, backgroundColor: '#FFF7ED', justifyContent: 'center', alignItems: 'center', marginRight: 12 },
  avatarMiniText: { color: COLORS.accent, fontFamily: 'Poppins_700Bold', fontSize: 16 },
  
  // Modals
  modalOverlay: { flex: 1, backgroundColor: 'rgba(15, 23, 42, 0.65)', justifyContent: 'center', alignItems: 'center' },
  modalContent: { backgroundColor: COLORS.card, borderRadius: 24, padding: 30, alignItems: 'center' },
  modalTitle: { fontSize: 24, fontFamily: 'Poppins_700Bold', color: COLORS.primary, marginBottom: 24, textAlign: 'center' },
  panditSelectCard: { width: '100%', flexDirection: 'row', alignItems: 'center', padding: 15, borderWidth: 1, borderColor: COLORS.border, borderRadius: 12, marginBottom: 10 },
  panditSelectName: { fontFamily: 'Poppins_600SemiBold', color: COLORS.primary, fontSize: 16 },
  panditSelectExp: { fontFamily: 'Poppins_400Regular', color: COLORS.secondary, fontSize: 13 },
  textArea: { width: '100%', height: 120, backgroundColor: COLORS.inputBg, borderWidth: 1, borderColor: COLORS.border, borderRadius: 12, padding: 15, fontFamily: 'Poppins_400Regular', fontSize: 15, textAlignVertical: 'top', marginBottom: 20 },
  input: { width: '100%', backgroundColor: COLORS.inputBg, borderWidth: 1, borderColor: COLORS.border, borderRadius: 12, padding: 15, fontFamily: 'Poppins_400Regular', fontSize: 15, marginBottom: 15 },
  cancelBtn: { paddingVertical: 14, width: '100%', alignItems: 'center', backgroundColor: COLORS.inputBg, borderRadius: 12 },
  cancelBtnText: { color: COLORS.secondary, fontFamily: 'Poppins_600SemiBold', fontSize: 15 },
  confirmRejectBtn: { paddingVertical: 14, alignItems: 'center', backgroundColor: COLORS.danger, borderRadius: 12 },
  confirmRejectText: { color: '#FFF', fontFamily: 'Poppins_600SemiBold', fontSize: 15 },
  saveBtn: { paddingVertical: 14, alignItems: 'center', backgroundColor: COLORS.accent, borderRadius: 12 },
  saveBtnText: { color: '#FFF', fontFamily: 'Poppins_600SemiBold', fontSize: 15 }
});