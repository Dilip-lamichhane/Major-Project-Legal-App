import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { COLORS } from '../../utils/theme';
import { useTheme } from '../../utils/ThemeContext';

const SECTIONS = [
  {
    title: '1. Acceptance of Terms',
    body: 'By accessing or using Nepal Legal Adviser, you agree to be bound by these Terms of Service. If you do not agree, please do not use the app.',
  },
  {
    title: '2. Not Legal Advice',
    body: 'Nepal Legal Adviser provides general legal information only. The AI responses do not constitute legal advice and should not be relied upon as such. Always consult a qualified lawyer for specific legal matters.',
  },
  {
    title: '3. User Responsibilities',
    body: 'You are responsible for maintaining the confidentiality of your account, and for all activities that occur under your account. Do not misuse the platform for unlawful purposes.',
  },
  {
    title: '4. Intellectual Property',
    body: 'All content, features, and functionality of Nepal Legal Adviser are owned by Nepal Legal Adviser and are protected by intellectual property laws.',
  },
  {
    title: '5. Limitation of Liability',
    body: 'Nepal Legal Adviser shall not be liable for any indirect, incidental, or consequential damages arising from your use of the app or reliance on information provided herein.',
  },
  {
    title: '6. Governing Law',
    body: 'These Terms are governed by the laws of Nepal. Any disputes shall be resolved in the courts of Kathmandu, Nepal.',
  },
];

export default function TermsOfServiceScreen() {
  const router = useRouter();
  const { colors } = useTheme();
  return (
    <SafeAreaView style={[styles.root, { backgroundColor: colors.bg }]}>
      <View style={[styles.header, { backgroundColor: colors.surface, borderBottomColor: colors.border }]}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <MaterialCommunityIcons name="arrow-left" size={24} color={COLORS.primary} />
        </TouchableOpacity>
        <Text style={[styles.headerTitle, { color: colors.text }]}>Terms of Service</Text>
        <View style={{ width: 40 }} />
      </View>
      <ScrollView contentContainerStyle={styles.body} showsVerticalScrollIndicator={false}>
        <Text style={[styles.updated, { color: colors.textMuted }]}>Effective: January 2024</Text>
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
