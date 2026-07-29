import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Switch,
  Image,
  Alert,
} from 'react-native';
import { Stack, useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useUser } from '@clerk/clerk-expo';
import { COLORS, GRADIENTS, SHADOWS } from '../../utils/theme';
import { useSignOut } from '../../utils/useSignOut';
import { useTheme } from '../../utils/ThemeContext';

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
  const { colors } = useTheme();
  return (
    <TouchableOpacity
      style={styles.menuItem}
      onPress={onPress}
      activeOpacity={onPress ? 0.7 : 1}
    >
      <View style={[styles.menuIconWrap, { backgroundColor: danger ? colors.dangerBg : colors.iconBg }]}>
        <MaterialCommunityIcons
          name={icon as any}
          size={20}
          color={danger ? '#DC2626' : COLORS.primary}
        />
      </View>
      <View style={styles.menuLabelWrap}>
        <Text style={[styles.menuText, { color: danger ? '#DC2626' : colors.text }]}>{label}</Text>
        {sublabel ? <Text style={[styles.menuSub, { color: colors.textMuted }]}>{sublabel}</Text> : null}
      </View>
      {rightElement ?? (
        <MaterialCommunityIcons
          name="chevron-right"
          size={20}
          color={danger ? '#DC2626' : colors.textMuted}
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
  const { user } = useUser();
  const handleSignOut = useSignOut();
  const { isDark, toggleTheme, colors } = useTheme();
  const [notifications, setNotifications] = useState(true);

  const displayName =
    (user?.fullName ??
    [user?.firstName, user?.lastName].filter(Boolean).join(' ')) ||
    user?.username ||
    'User';
  const displayEmail =
    user?.primaryEmailAddress?.emailAddress ?? '';


  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.bg }]}>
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
              {user?.imageUrl ? (
                <Image
                  source={{ uri: user.imageUrl }}
                  style={{ width: 80, height: 80, borderRadius: 40 }}
                />
              ) : (
                <MaterialCommunityIcons name="account" size={52} color={COLORS.primary} />
              )}
            </View>
          </View>
          {/* Edit badge */}
          <TouchableOpacity style={styles.editBadge}>
            <MaterialCommunityIcons name="pencil" size={13} color={COLORS.white} />
          </TouchableOpacity>
          <Text style={styles.name}>{displayName}</Text>
          <Text style={styles.email}>{displayEmail}</Text>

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
          style={[styles.lawyerCTA, { backgroundColor: colors.surface, borderColor: COLORS.primary }]}
          onPress={() => router.push('/(lawyer)')}
          activeOpacity={0.85}
        >
          <View style={styles.lawyerCTALeft}>
            <View style={[styles.lawyerCTAIconWrap, { backgroundColor: colors.iconBg }]}>
              <MaterialCommunityIcons name="account-tie" size={26} color={COLORS.primary} />
            </View>
            <View>
              <Text style={styles.lawyerCTATitle}>Lawyer Dashboard</Text>
              <Text style={[styles.lawyerCTASub, { color: colors.textSecond }]}>Manage cases, clients & reports</Text>
            </View>
          </View>
          <View style={styles.lawyerCTAArrow}>
            <MaterialCommunityIcons name="arrow-right" size={18} color={COLORS.white} />
          </View>
        </TouchableOpacity>

        {/* ── Account Settings ── */}
        <View style={styles.section}>
          <SectionHeader title="Account" />
          <View style={[styles.card, { backgroundColor: colors.surface, borderColor: colors.border }]}>
            <MenuItem
              icon="account-edit"
              label="Edit Profile"
              sublabel="Update your name, photo & bio"
              onPress={() => router.push('/(modals)/edit-profile')}
            />
            <View style={[styles.itemDivider, { backgroundColor: colors.divider }]} />
            <MenuItem
              icon="lock-reset"
              label="Change Password"
              sublabel="Update your password"
              onPress={() => router.push('/(modals)/change-password')}
            />
            <View style={[styles.itemDivider, { backgroundColor: colors.divider }]} />
            <MenuItem
              icon="email-edit"
              label="Update Email"
              sublabel={displayEmail || 'Tap to update'}
              onPress={() => router.push('/(modals)/update-email')}
            />
            <View style={[styles.itemDivider, { backgroundColor: colors.divider }]} />
            <MenuItem
              icon="card-account-details"
              label="Verification & ID"
              sublabel="Verify your identity"
              onPress={() => Alert.alert('Verification & ID', 'Identity verification is managed through Clerk. Visit your Clerk account settings to complete verification.')}
            />
          </View>
        </View>

        {/* ── Preferences ── */}
        <View style={styles.section}>
          <SectionHeader title="Preferences" />
          <View style={[styles.card, { backgroundColor: colors.surface, borderColor: colors.border }]}>
            <MenuItem
              icon="bell-outline"
              label="Push Notifications"
              sublabel="Case updates, reminders"
              rightElement={
                <Switch
                  value={notifications}
                  onValueChange={(val) => {
                    setNotifications(val);
                    Alert.alert(val ? 'Notifications On' : 'Notifications Off', val ? 'You will receive case updates and reminders.' : 'You have turned off push notifications.');
                  }}
                  trackColor={{ false: '#CBD5E1', true: `${COLORS.primary}70` }}
                  thumbColor={notifications ? COLORS.primary : '#F1F5F9'}
                />
              }
            />
            <View style={[styles.itemDivider, { backgroundColor: colors.divider }]} />
            <MenuItem
              icon="theme-light-dark"
              label="Dark Mode"
              sublabel="Switch app appearance"
              rightElement={
                <Switch
                  value={isDark}
                  onValueChange={toggleTheme}
                  trackColor={{ false: '#CBD5E1', true: `${COLORS.primary}70` }}
                  thumbColor={isDark ? COLORS.primary : '#F1F5F9'}
                />
              }
            />
            <View style={[styles.itemDivider, { backgroundColor: colors.divider }]} />
            <MenuItem
              icon="translate"
              label="Language"
              sublabel="English"
              onPress={() => router.push('/(modals)/language')}
            />
          </View>
        </View>

        {/* ── Legal & Consultations ── */}
        <View style={styles.section}>
          <SectionHeader title="Legal Activity" />
          <View style={[styles.card, { backgroundColor: colors.surface, borderColor: colors.border }]}>
            <MenuItem
              icon="history"
              label="Consultation History"
              sublabel="View all past AI chats"
              onPress={() => router.push('/(tabs)/saved')}
            />
            <View style={[styles.itemDivider, { backgroundColor: colors.divider }]} />
            <MenuItem
              icon="bookmark-multiple"
              label="Saved Consultations"
              sublabel="5 items bookmarked"
              onPress={() => router.push('/(tabs)/saved')}
            />
            <View style={[styles.itemDivider, { backgroundColor: colors.divider }]} />
            <MenuItem
              icon="file-document-multiple"
              label="My Documents"
              sublabel="Uploaded legal documents"
              onPress={() => Alert.alert('My Documents', 'Document uploads are coming in a future update. Stay tuned!')}
            />
            <View style={[styles.itemDivider, { backgroundColor: colors.divider }]} />
            <MenuItem
              icon="account-tie"
              label="My Lawyer"
              sublabel="Tap to view lawyer profile"
              onPress={() => router.push('/(lawyer)')}
            />
          </View>
        </View>

        {/* ── Privacy & Security ── */}
        <View style={styles.section}>
          <SectionHeader title="Privacy & Security" />
          <View style={[styles.card, { backgroundColor: colors.surface, borderColor: colors.border }]}>
            <MenuItem
              icon="fingerprint"
              label="Biometric Login"
              sublabel="Face ID / Fingerprint"
              onPress={() => Alert.alert('Biometric Login', 'Enable biometric authentication in your device settings, then it will be used automatically on next login.')}
            />
            <View style={[styles.itemDivider, { backgroundColor: colors.divider }]} />
            <MenuItem
              icon="shield-check"
              label="Two-Factor Authentication"
              sublabel="Add an extra layer of security"
              onPress={() => Alert.alert('Two-Factor Authentication', '2FA is managed through your Clerk account. Open your account settings to enable it.')}
            />
            <View style={[styles.itemDivider, { backgroundColor: colors.divider }]} />
            <MenuItem
              icon="eye-off"
              label="Privacy Settings"
              sublabel="Manage data & permissions"
              onPress={() => router.push('/(modals)/privacy-policy')}
            />
            <View style={[styles.itemDivider, { backgroundColor: colors.divider }]} />
            <MenuItem
              icon="shield-alert"
              label="Privacy Policy"
              onPress={() => router.push('/(modals)/privacy-policy')}
            />
          </View>
        </View>

        {/* ── Support ── */}
        <View style={styles.section}>
          <SectionHeader title="Support" />
          <View style={[styles.card, { backgroundColor: colors.surface, borderColor: colors.border }]}>
            <MenuItem
              icon="help-circle"
              label="Help Center"
              sublabel="FAQs and guides"
              onPress={() => Alert.alert('Help Center', 'For support, email us at:\nsupport@nepallegaladviser.com\n\nOr visit our website for FAQs and guides.')}
            />
            <View style={[styles.itemDivider, { backgroundColor: colors.divider }]} />
            <MenuItem
              icon="message-alert"
              label="Report a Problem"
              onPress={() => Alert.alert('Report a Problem', 'Please describe the issue and email us at:\nbugs@nepallegaladviser.com\n\nWe typically respond within 24 hours.')}
            />
            <View style={[styles.itemDivider, { backgroundColor: colors.divider }]} />
            <MenuItem
              icon="information"
              label="About Nepal Legal Adviser"
              sublabel="Version 1.0.0"
              onPress={() => Alert.alert('Nepal Legal Adviser', 'Version 1.0.0\n\nAI-powered legal assistance for every Nepali citizen.\n\n© 2024 Nepal Legal Adviser. All rights reserved.')}
            />
            <View style={[styles.itemDivider, { backgroundColor: colors.divider }]} />
            <MenuItem
              icon="star-outline"
              label="Rate the App"
              sublabel="Share your experience"
              onPress={() => Alert.alert('Rate the App', 'Thank you for using Nepal Legal Adviser! Please leave us a review on the App Store or Play Store. Your feedback helps us improve.')}
            />
          </View>
        </View>

        {/* ── Danger Zone ── */}
        <View style={styles.section}>
          <SectionHeader title="Account Actions" />
          <View style={[styles.card, { backgroundColor: colors.surface, borderColor: colors.border }]}>
            <MenuItem
              icon="logout"
              label="Sign Out"
              danger
              onPress={handleSignOut}
            />
            <View style={[styles.itemDivider, { backgroundColor: colors.divider }]} />
            <MenuItem
              icon="delete-forever"
              label="Delete Account"
              sublabel="Permanently remove your account"
              danger
              onPress={() =>
                Alert.alert(
                  'Delete Account',
                  'This will permanently delete your account and all associated data. This action cannot be undone.',
                  [
                    { text: 'Cancel', style: 'cancel' },
                    {
                      text: 'Delete', style: 'destructive',
                      onPress: async () => {
                        try {
                          await user?.delete();
                          router.replace('/(auth)/landing');
                        } catch (err: any) {
                          Alert.alert('Error', err?.errors?.[0]?.longMessage ?? 'Failed to delete account.');
                        }
                      },
                    },
                  ]
                )
              }
            />
          </View>
        </View>

        <Text style={[styles.version, { color: colors.textMuted }]}>Nepal Legal Adviser · v1.0.0</Text>
      </ScrollView>
    </SafeAreaView>
  );
}

// ─── Styles ───────────────────────────────────────────────────────────────────

const styles = StyleSheet.create({
  container: { flex: 1 },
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
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 14,
    borderWidth: 1.5,
    ...SHADOWS.small,
  },
  lawyerCTALeft: { flexDirection: 'row', alignItems: 'center', flex: 1 },
  lawyerCTAIconWrap: {
    width: 48, height: 48, borderRadius: 24,
    justifyContent: 'center', alignItems: 'center',
    marginRight: 12,
  },
  lawyerCTATitle: { fontSize: 15, fontWeight: '700', color: COLORS.primary },
  lawyerCTASub: { fontSize: 12, marginTop: 2 },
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
    borderRadius: 14,
    borderWidth: 1,
    overflow: 'hidden',
    ...SHADOWS.small,
  },
  itemDivider: { height: 1, marginHorizontal: 16 },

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
  menuText: { fontSize: 15, fontWeight: '500' },
  menuSub: { fontSize: 12, marginTop: 2 },

  // Footer
  version: {
    textAlign: 'center', fontSize: 12,
    marginTop: 24,
  },
});
