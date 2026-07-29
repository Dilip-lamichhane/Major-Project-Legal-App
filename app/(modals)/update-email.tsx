import React, { useState } from 'react';
import {
  View, Text, StyleSheet, TextInput, TouchableOpacity,
  ActivityIndicator, Alert, KeyboardAvoidingView, Platform, ScrollView,
} from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useUser } from '@clerk/clerk-expo';
import { COLORS } from '../../utils/theme';
import { useTheme } from '../../utils/ThemeContext';

export default function UpdateEmailScreen() {
  const router = useRouter();
  const { user, isLoaded } = useUser();
  const { colors } = useTheme();

  const currentEmail = user?.primaryEmailAddress?.emailAddress ?? '';
  const [newEmail, setNewEmail]     = useState('');
  const [code, setCode]             = useState('');
  const [pendingVerify, setPending] = useState(false);
  const [emailAddressId, setEmailId]= useState('');
  const [loading, setLoading]       = useState(false);

  const handleAddEmail = async () => {
    if (!isLoaded || !user) return;
    if (!newEmail.trim()) { Alert.alert('Error', 'Please enter a new email address.'); return; }
    setLoading(true);
    try {
      const result = await user.createEmailAddress({ email: newEmail.trim() });
      await result.prepareVerification({ strategy: 'email_code' });
      setEmailId(result.id);
      setPending(true);
    } catch (err: any) {
      Alert.alert('Error', err?.errors?.[0]?.longMessage ?? err?.message ?? 'Failed to add email.');
    } finally {
      setLoading(false);
    }
  };

  const handleVerify = async () => {
    if (!isLoaded || !user) return;
    setLoading(true);
    try {
      const emailObj = user.emailAddresses.find(e => e.id === emailAddressId);
      if (!emailObj) throw new Error('Email address not found.');
      await emailObj.attemptVerification({ code: code.trim() });
      await user.update({ primaryEmailAddressId: emailAddressId });
      Alert.alert('Success', 'Email updated successfully.', [
        { text: 'OK', onPress: () => router.back() },
      ]);
    } catch (err: any) {
      Alert.alert('Error', err?.errors?.[0]?.longMessage ?? err?.message ?? 'Verification failed.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={[styles.root, { backgroundColor: colors.bg }]}>
      <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
        <View style={[styles.header, { backgroundColor: colors.surface, borderBottomColor: colors.border }]}>
          <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
            <MaterialCommunityIcons name="arrow-left" size={24} color={COLORS.primary} />
          </TouchableOpacity>
          <Text style={[styles.headerTitle, { color: colors.text }]}>Update Email</Text>
          <View style={{ width: 40 }} />
        </View>

        <ScrollView contentContainerStyle={styles.body} keyboardShouldPersistTaps="handled">
          <View style={[styles.currentEmailBox, { backgroundColor: colors.iconBg, borderColor: colors.border }]}>
            <MaterialCommunityIcons name="email-check" size={20} color={COLORS.primary} />
            <Text style={[styles.currentEmailText, { color: colors.text }]}>{currentEmail}</Text>
            <View style={styles.primaryBadge}><Text style={styles.primaryBadgeText}>Primary</Text></View>
          </View>

          {!pendingVerify ? (
            <>
              <Text style={[styles.label, { color: colors.textSecond }]}>New Email Address</Text>
              <View style={[styles.inputWrap, { backgroundColor: colors.surface, borderColor: colors.inputBorder }]}>
                <MaterialCommunityIcons name="email-outline" size={18} color={colors.textMuted} style={{ marginRight: 8 }} />
                <TextInput
                  style={[styles.input, { flex: 1, color: colors.text }]}
                  value={newEmail}
                  onChangeText={setNewEmail}
                  placeholder="new@email.com"
                  placeholderTextColor={colors.placeholder}
                  keyboardType="email-address"
                  autoCapitalize="none"
                />
              </View>
              <TouchableOpacity style={[styles.saveBtn, loading && { opacity: 0.7 }]} onPress={handleAddEmail} disabled={loading} activeOpacity={0.85}>
                {loading ? <ActivityIndicator color="#fff" /> : <Text style={styles.saveBtnText}>Send Verification Code</Text>}
              </TouchableOpacity>
            </>
          ) : (
            <>
              <Text style={[styles.hint, { color: colors.textSecond }]}>A 6-digit code was sent to <Text style={{ fontWeight: '700', color: colors.text }}>{newEmail}</Text></Text>
              <Text style={[styles.label, { color: colors.textSecond }]}>Verification Code</Text>
              <View style={[styles.inputWrap, { backgroundColor: colors.surface, borderColor: colors.inputBorder }]}>
                <MaterialCommunityIcons name="numeric" size={18} color={colors.textMuted} style={{ marginRight: 8 }} />
                <TextInput
                  style={[styles.input, { flex: 1, color: colors.text }]}
                  value={code}
                  onChangeText={setCode}
                  placeholder="000000"
                  placeholderTextColor={colors.placeholder}
                  keyboardType="number-pad"
                  maxLength={6}
                />
              </View>
              <TouchableOpacity style={[styles.saveBtn, loading && { opacity: 0.7 }]} onPress={handleVerify} disabled={loading} activeOpacity={0.85}>
                {loading ? <ActivityIndicator color="#fff" /> : <Text style={styles.saveBtnText}>Verify & Update</Text>}
              </TouchableOpacity>
              <TouchableOpacity onPress={() => setPending(false)} style={styles.backLink}>
                <Text style={styles.backLinkText}>← Use a different email</Text>
              </TouchableOpacity>
            </>
          )}
        </ScrollView>
      </KeyboardAvoidingView>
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
  body: { padding: 24 },
  currentEmailBox: {
    flexDirection: 'row', alignItems: 'center', gap: 8,
    borderRadius: 12, padding: 14,
    borderWidth: 1, marginBottom: 8,
  },
  currentEmailText: { flex: 1, fontSize: 14, fontWeight: '500' },
  primaryBadge: { backgroundColor: COLORS.primary, borderRadius: 6, paddingHorizontal: 8, paddingVertical: 3 },
  primaryBadgeText: { fontSize: 11, color: '#fff', fontWeight: '700' },
  label: { fontSize: 13, fontWeight: '600', marginBottom: 6, marginTop: 16 },
  inputWrap: {
    flexDirection: 'row', alignItems: 'center',
    borderRadius: 12, borderWidth: 1.5,
    paddingHorizontal: 14, height: 50,
  },
  input: { fontSize: 15 },
  hint: { fontSize: 13, marginTop: 8, lineHeight: 20 },
  saveBtn: {
    backgroundColor: COLORS.primary, borderRadius: 12, height: 52,
    justifyContent: 'center', alignItems: 'center', marginTop: 24,
  },
  saveBtnText: { fontSize: 16, fontWeight: '700', color: '#fff' },
  backLink: { alignItems: 'center', marginTop: 16 },
  backLinkText: { fontSize: 14, color: COLORS.primary, fontWeight: '600' },
});
