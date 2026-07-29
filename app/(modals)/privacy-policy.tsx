import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { COLORS } from '../../utils/theme';
import { useTheme } from '../../utils/ThemeContext';

const SECTIONS = [
  {
    title: '1. Information We Collect',
    body: 'We collect information you provide directly, such as your name, email address, and any legal queries you submit. We also collect usage data to improve the app experience.',
  },
  {
    title: '2. How We Use Your Information',
    body: 'Your information is used to provide AI-powered legal assistance, personalise your experience, send important notifications about your consultations, and improve our services.',
  },
  {
    title: '3. Data Security',
    body: 'All data is encrypted in transit and at rest. We use industry-standard security measures to protect your personal information. Authentication is handled securely via Clerk.',
  },
  {
    title: '4. Sharing Your Data',
    body: 'We do not sell your personal data. Information may be shared with lawyers you choose to connect with, or when required by Nepali law.',
  },
  {
    title: '5. Your Rights',
    body: 'You have the right to access, correct, or delete your personal data at any time by contacting us or using the account settings in the app.',
  },
  {
    title: '6. Contact Us',
    body: 'For privacy-related questions, contact: privacy@nepallegaladviser.com',
  },
];

export default function PrivacyPolicyScreen() {
  const router = useRouter();
  const { colors } = useTheme();
  return (
    <SafeAreaView style={[styles.root, { backgroundColor: colors.bg }]}>
      <View style={[styles.header, { backgroundColor: colors.surface, borderBottomColor: colors.border }]}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <MaterialCommunityIcons name="arrow-left" size={24} color={COLORS.primary} />
        </TouchableOpacity>
        <Text style={[styles.headerTitle, { color: colors.text }]}>Privacy Policy</Text>
        <View style={{ width: 40 }} />
      </View>
      <ScrollView contentContainerStyle={styles.body} showsVerticalScrollIndicator={false}>
        <Text style={[styles.updated, { color: colors.textMuted }]}>Last updated: January 2024</Text>
        {SECTIONS.map(s => (
          <View key={s.title} style={styles.section}>
            <Text style={styles.sectionTitle}>{s.title}</Text>
            <Text style={[styles.sectionBody, { color: colors.textSecond }]}>{s.body}</Text>
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  header: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    paddingHorizontal: 16, paddingVertical: 14,
    borderBottomWidth: 1,
  },
  backBtn: { width: 40, alignItems: 'flex-start' },
  headerTitle: { fontSize: 17, fontWeight: '700' },
  body: { padding: 20, paddingBottom: 40 },
  updated: { fontSize: 13, marginBottom: 20 },
  section: { marginBottom: 24 },
  sectionTitle: { fontSize: 15, fontWeight: '700', color: COLORS.primary, marginBottom: 8 },
  sectionBody: { fontSize: 14, lineHeight: 22 },
});
