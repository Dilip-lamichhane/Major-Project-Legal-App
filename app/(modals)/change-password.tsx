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

export default function ChangePasswordScreen() {
  const router = useRouter();
  const { user, isLoaded } = useUser();
  const { colors } = useTheme();

  const [current, setCurrent]   = useState('');
  const [next, setNext]         = useState('');
  const [confirm, setConfirm]   = useState('');
  const [showCurrent, setShowCurrent] = useState(false);
  const [showNext, setShowNext]       = useState(false);
  const [loading, setLoading]         = useState(false);

  const handleSave = async () => {
    if (!isLoaded || !user) return;
    if (!current || !next || !confirm) {
      Alert.alert('Error', 'Please fill in all fields.'); return;
    }
    if (next !== confirm) {
      Alert.alert('Error', 'New passwords do not match.'); return;
    }
    if (next.length < 8) {
      Alert.alert('Error', 'Password must be at least 8 characters.'); return;
    }
    setLoading(true);
    try {
      await user.updatePassword({ currentPassword: current, newPassword: next });
      Alert.alert('Success', 'Password updated successfully.', [
        { text: 'OK', onPress: () => router.back() },
      ]);
    } catch (err: any) {
      Alert.alert('Error', err?.errors?.[0]?.longMessage ?? err?.message ?? 'Failed to update password.');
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
          <Text style={[styles.headerTitle, { color: colors.text }]}>Change Password</Text>
          <View style={{ width: 40 }} />
        </View>

        <ScrollView contentContainerStyle={styles.body} keyboardShouldPersistTaps="handled">
          {[
            { label: 'Current Password', value: current, set: setCurrent, show: showCurrent, toggle: () => setShowCurrent(v => !v) },
            { label: 'New Password',     value: next,    set: setNext,    show: showNext,    toggle: () => setShowNext(v => !v) },
            { label: 'Confirm Password', value: confirm, set: setConfirm, show: showNext,    toggle: () => setShowNext(v => !v) },
          ].map(({ label, value, set, show, toggle }) => (
            <React.Fragment key={label}>
              <Text style={[styles.label, { color: colors.textSecond }]}>{label}</Text>
              <View style={[styles.inputWrap, { backgroundColor: colors.surface, borderColor: colors.inputBorder }]}>
                <TextInput
                  style={[styles.input, { flex: 1, color: colors.text }]}
                  value={value}
                  onChangeText={set}
                  placeholder="••••••••"
                  placeholderTextColor={colors.placeholder}
                  secureTextEntry={!show}
                />
                <TouchableOpacity onPress={toggle} style={styles.eyeBtn}>
                  <MaterialCommunityIcons name={show ? 'eye-off' : 'eye'} size={20} color="#94A3B8" />
                </TouchableOpacity>
              </View>
            </React.Fragment>
          ))}

          <Text style={[styles.hint, { color: colors.textMuted }]}>Minimum 8 characters. Use a mix of letters, numbers & symbols.</Text>

          <TouchableOpacity
            style={[styles.saveBtn, loading && { opacity: 0.7 }]}
            onPress={handleSave}
            disabled={loading}
            activeOpacity={0.85}
          >
            {loading
              ? <ActivityIndicator color={COLORS.white} />
              : <Text style={styles.saveBtnText}>Update Password</Text>
            }
          </TouchableOpacity>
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
  label: { fontSize: 13, fontWeight: '600', marginBottom: 6, marginTop: 16 },
  inputWrap: {
    flexDirection: 'row', alignItems: 'center',
    borderRadius: 12, borderWidth: 1.5,
    paddingHorizontal: 14, height: 50,
  },
  input: { fontSize: 15 },
  eyeBtn: { padding: 4 },
  hint: { fontSize: 12, marginTop: 12 },
  saveBtn: {
    backgroundColor: COLORS.primary, borderRadius: 12, height: 52,
    justifyContent: 'center', alignItems: 'center', marginTop: 32,
  },
  saveBtnText: { fontSize: 16, fontWeight: '700', color: '#fff' },
});
