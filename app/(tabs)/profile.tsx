import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Switch,
  Alert,
} from 'react-native';
import { Stack, useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { COLORS, GRADIENTS, SHADOWS } from '../../utils/theme';

// ─── Types ────────────────────────────────────────────────────────────────────

type MenuItemProps = {
  icon: string;
  label: string;
  sublabel?: string;
  onPress?: () => void;
  rightElement?: React.ReactNode;
  danger?: boolean;
};

// ─── Sub-components ───────────────────────────────────────────────────────────

function MenuItem({ icon, label, sublabel, onPress, rightElement, danger }: MenuItemProps) {
  return (
    <TouchableOpacity
      style={styles.menuItem}
      onPress={onPress}
      activeOpacity={onPress ? 0.7 : 1}
    >
      <View style={[styles.menuIconWrap, { backgroundColor: danger ? '#FEE2E2' : '#EFF6FF' }]}>
        <MaterialCommunityIcons
          name={icon as any}
          size={20}
          color={danger ? '#DC2626' : COLORS.primary}
        />
      </View>
      <View style={styles.menuLabelWrap}>
        <Text style={[styles.menuText, danger && { color: '#DC2626' }]}>{label}</Text>
        {sublabel ? <Text style={styles.menuSub}>{sublabel}</Text> : null}
      </View>
      {rightElement ?? (
        <MaterialCommunityIcons
          name="chevron-right"
          size={20}
          color={danger ? '#DC2626' : '#CBD5E1'}
        />
      )}
    </TouchableOpacity>
  );
}

function SectionHeader({ title }: { title: string }) {
  return <Text style={styles.sectionTitle}>{title}</Text>;
}

// ─── Main Screen ──────────────────────────────────────────────────────────────

export default function ProfileScreen() {
  const router = useRouter();
  const [notifications, setNotifications] = useState(true);
  const [darkMode, setDarkMode] = useState(false);

  const handleSignOut = () => {
    Alert.alert('Sign Out', 'Are you sure you want to sign out?', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Sign Out', style: 'destructive', onPress: () => {} },
    ]);
  };

  return (
    <SafeAreaView style={styles.container}>
      <Stack.Screen
        options={{
          headerShown: false,
        }}
      />

      <ScrollView
        style={styles.scroll}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 40 }}
      >
        {/* ── Gradient Header ── */}
        <LinearGradient colors={GRADIENTS.primary} style={styles.headerGradient}>
          {/* Avatar */}
          <View style={styles.avatarRing}>
            <View style={styles.avatarInner}>
              <MaterialCommunityIcons name="account" size={52} color={COLORS.primary} />
            </View>
          </View>
          {/* Edit badge */}
          <TouchableOpacity style={styles.editBadge}>
            <MaterialCommunityIcons name="pencil" size={13} color={COLORS.white} />
          </TouchableOpacity>
          <Text style={styles.name}>John Doe</Text>
          <Text style={styles.email}>john.doe@example.com</Text>

          {/* Quick stats row */}
          <View style={styles.statsRow}>
            <View style={styles.statItem}>
              <Text style={styles.statVal}>12</Text>
              <Text style={styles.statLbl}>Consultations</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statItem}>
              <Text style={styles.statVal}>5</Text>
              <Text style={styles.statLbl}>Saved</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statItem}>
              <Text style={styles.statVal}>3</Text>
              <Text style={styles.statLbl}>Active Cases</Text>
            </View>
          </View>
        </LinearGradient>

        {/* ── Lawyer Dashboard CTA ── */}
        <TouchableOpacity
          style={styles.lawyerCTA}
          onPress={() => router.push('/(lawyer)')}
          activeOpacity={0.85}
        >
          <View style={styles.lawyerCTALeft}>
            <View style={styles.lawyerCTAIconWrap}>
              <MaterialCommunityIcons name="account-tie" size={26} color={COLORS.primary} />
            </View>
            <View>
              <Text style={styles.lawyerCTATitle}>Lawyer Dashboard</Text>
              <Text style={styles.lawyerCTASub}>Manage cases, clients & reports</Text>
            </View>
          </View>
          <View style={styles.lawyerCTAArrow}>
            <MaterialCommunityIcons name="arrow-right" size={18} color={COLORS.white} />
          </View>
        </TouchableOpacity>

        {/* ── Account Settings ── */}
        <View style={styles.section}>
          <SectionHeader title="Account" />
          <View style={styles.card}>
            <MenuItem
              icon="account-edit"
              label="Edit Profile"
              sublabel="Update your name, photo & bio"
              onPress={() => {}}
            />
            <View style={styles.itemDivider} />
            <MenuItem
              icon="lock-reset"
              label="Change Password"
              sublabel="Last changed 3 months ago"
              onPress={() => {}}
            />
            <View style={styles.itemDivider} />
            <MenuItem
              icon="email-edit"
              label="Update Email"
              sublabel="john.doe@example.com"
              onPress={() => {}}
            />
            <View style={styles.itemDivider} />
            <MenuItem
              icon="card-account-details"
              label="Verification & ID"
              sublabel="Verify your identity"
              onPress={() => {}}
            />
          </View>
        </View>

        {/* ── Preferences ── */}
        <View style={styles.section}>
          <SectionHeader title="Preferences" />
          <View style={styles.card}>
            <MenuItem
              icon="bell-outline"
              label="Push Notifications"
              sublabel="Case updates, reminders"
              rightElement={
                <Switch
                  value={notifications}
                  onValueChange={setNotifications}
                  trackColor={{ false: '#CBD5E1', true: `${COLORS.primary}70` }}
                  thumbColor={notifications ? COLORS.primary : '#F1F5F9'}
                />
              }
            />
            <View style={styles.itemDivider} />
            <MenuItem
              icon="theme-light-dark"
              label="Dark Mode"
              sublabel="Switch app appearance"
              rightElement={
                <Switch
                  value={darkMode}
                  onValueChange={setDarkMode}
                  trackColor={{ false: '#CBD5E1', true: `${COLORS.primary}70` }}
                  thumbColor={darkMode ? COLORS.primary : '#F1F5F9'}
                />
              }
            />
            <View style={styles.itemDivider} />
            <MenuItem
              icon="translate"
              label="Language"
              sublabel="English"
              onPress={() => {}}
            />
          </View>
        </View>

        {/* ── Legal & Consultations ── */}
        <View style={styles.section}>
          <SectionHeader title="Legal Activity" />
          <View style={styles.card}>
            <MenuItem
              icon="history"
              label="Consultation History"
              sublabel="View all past AI chats"
              onPress={() => router.push('/(tabs)/saved')}
            />
            <View style={styles.itemDivider} />
            <MenuItem
              icon="bookmark-multiple"
              label="Saved Consultations"
              sublabel="5 items bookmarked"
              onPress={() => router.push('/(tabs)/saved')}
            />
            <View style={styles.itemDivider} />
            <MenuItem
              icon="file-document-multiple"
              label="My Documents"
              sublabel="Uploaded legal documents"
              onPress={() => {}}
            />
            <View style={styles.itemDivider} />
            <MenuItem
              icon="account-tie"
              label="My Lawyer"
              sublabel="Adv. Rajesh Sharma · Active"
              onPress={() => router.push('/(lawyer)')}
            />
          </View>
        </View>

        {/* ── Privacy & Security ── */}
        <View style={styles.section}>
          <SectionHeader title="Privacy & Security" />
          <View style={styles.card}>
            <MenuItem
              icon="fingerprint"
              label="Biometric Login"
              sublabel="Face ID / Fingerprint"
              onPress={() => {}}
            />
            <View style={styles.itemDivider} />
            <MenuItem
              icon="shield-check"
              label="Two-Factor Authentication"
              sublabel="Add an extra layer of security"
              onPress={() => {}}
            />
            <View style={styles.itemDivider} />
            <MenuItem
              icon="eye-off"
              label="Privacy Settings"
              sublabel="Manage data & permissions"
              onPress={() => {}}
            />
            <View style={styles.itemDivider} />
            <MenuItem
              icon="shield-alert"
              label="Privacy Policy"
              onPress={() => {}}
            />
          </View>
        </View>

        {/* ── Support ── */}
        <View style={styles.section}>
          <SectionHeader title="Support" />
          <View style={styles.card}>
            <MenuItem
              icon="help-circle"
              label="Help Center"
              sublabel="FAQs and guides"
              onPress={() => {}}
            />
            <View style={styles.itemDivider} />
            <MenuItem
              icon="message-alert"
              label="Report a Problem"
              onPress={() => {}}
            />
            <View style={styles.itemDivider} />
            <MenuItem
              icon="information"
              label="About Nepal Legal Adviser"
              sublabel="Version 1.0.0"
              onPress={() => {}}
            />
            <View style={styles.itemDivider} />
            <MenuItem
              icon="star-outline"
              label="Rate the App"
              sublabel="Share your experience"
              onPress={() => {}}
            />
          </View>
        </View>

        {/* ── Sign Out ── */}
        <View style={styles.section}>
          <View style={styles.card}>
            <MenuItem
              icon="logout"
              label="Sign Out"
              danger
              onPress={handleSignOut}
            />
          </View>
        </View>

        <Text style={styles.version}>Nepal Legal Adviser · v1.0.0</Text>
      </ScrollView>
    </SafeAreaView>
  );
}

// ─── Styles ───────────────────────────────────────────────────────────────────

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8FAFC' },
  scroll: { flex: 1 },

  // Header
  headerGradient: {
    alignItems: 'center',
    paddingTop: 36,
    paddingBottom: 28,
    paddingHorizontal: 20,
    position: 'relative',
  },
  avatarRing: {
    width: 96, height: 96, borderRadius: 48,
    backgroundColor: 'rgba(255,255,255,0.25)',
    justifyContent: 'center', alignItems: 'center',
    marginBottom: 12,
  },
  avatarInner: {
    width: 84, height: 84, borderRadius: 42,
    backgroundColor: COLORS.white,
    justifyContent: 'center', alignItems: 'center',
  },
  editBadge: {
    position: 'absolute', top: 36 + 68, right: '50%',
    marginRight: -52,
    width: 26, height: 26, borderRadius: 13,
    backgroundColor: COLORS.primary,
    borderWidth: 2, borderColor: COLORS.white,
    justifyContent: 'center', alignItems: 'center',
  },
  name: { fontSize: 22, fontWeight: '800', color: COLORS.white, marginBottom: 3 },
  email: { fontSize: 13, color: 'rgba(255,255,255,0.78)', marginBottom: 20 },

  // Stats
  statsRow: {
    flexDirection: 'row',
    backgroundColor: 'rgba(255,255,255,0.15)',
    borderRadius: 14,
    paddingVertical: 12,
    paddingHorizontal: 8,
    width: '100%',
  },
  statItem: { flex: 1, alignItems: 'center' },
  statVal: { fontSize: 18, fontWeight: '700', color: COLORS.white },
  statLbl: { fontSize: 11, color: 'rgba(255,255,255,0.75)', marginTop: 2 },
  statDivider: { width: 1, backgroundColor: 'rgba(255,255,255,0.25)', marginVertical: 4 },

  // Lawyer CTA
  lawyerCTA: {
    marginHorizontal: 16,
    marginTop: 18,
    borderRadius: 14,
    backgroundColor: COLORS.white,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 14,
    borderWidth: 1.5,
    borderColor: COLORS.primary,
    ...SHADOWS.small,
  },
  lawyerCTALeft: { flexDirection: 'row', alignItems: 'center', flex: 1 },
  lawyerCTAIconWrap: {
    width: 48, height: 48, borderRadius: 24,
    backgroundColor: '#EFF6FF',
    justifyContent: 'center', alignItems: 'center',
    marginRight: 12,
  },
  lawyerCTATitle: { fontSize: 15, fontWeight: '700', color: COLORS.primary },
  lawyerCTASub: { fontSize: 12, color: '#64748B', marginTop: 2 },
  lawyerCTAArrow: {
    width: 32, height: 32, borderRadius: 16,
    backgroundColor: COLORS.primary,
    justifyContent: 'center', alignItems: 'center',
  },

  // Sections
  section: { paddingHorizontal: 16, marginTop: 20 },
  sectionTitle: {
    fontSize: 12, fontWeight: '700', color: COLORS.primary,
    textTransform: 'uppercase', letterSpacing: 0.7,
    marginBottom: 10,
  },
  card: {
    backgroundColor: COLORS.white,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    overflow: 'hidden',
    ...SHADOWS.small,
  },
  itemDivider: { height: 1, backgroundColor: '#F1F5F9', marginHorizontal: 16 },

  // Menu Item
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 13,
    paddingHorizontal: 14,
  },
  menuIconWrap: {
    width: 38, height: 38, borderRadius: 10,
    justifyContent: 'center', alignItems: 'center',
    marginRight: 12,
  },
  menuLabelWrap: { flex: 1 },
  menuText: { fontSize: 15, fontWeight: '500', color: '#1A202C' },
  menuSub: { fontSize: 12, color: '#94A3B8', marginTop: 2 },

  // Footer
  version: {
    textAlign: 'center', fontSize: 12, color: '#CBD5E1',
    marginTop: 24,
  },
});
