import React, { useState } from 'react';
import {
  View, Text, StyleSheet, TouchableOpacity, ScrollView, Alert,
} from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { COLORS } from '../../utils/theme';
import { useTheme } from '../../utils/ThemeContext';

const LANGUAGES = [
  { code: 'en',    label: 'English',       native: 'English'    },
  { code: 'ne',    label: 'Nepali',        native: 'नेपाली'     },
  { code: 'hi',    label: 'Hindi',         native: 'हिन्दी'     },
  { code: 'mai',   label: 'Maithili',      native: 'मैथिली'     },
  { code: 'bho',   label: 'Bhojpuri',      native: 'भोजपुरी'   },
  { code: 'new',   label: 'Newari',        native: 'नेवारी'     },
];

export default function LanguageScreen() {
  const router = useRouter();
  const { colors } = useTheme();
  const [selected, setSelected] = useState('en');

  const handleSelect = (code: string) => {
    setSelected(code);
    // In a real app: persist to AsyncStorage / context
    setTimeout(() => {
      Alert.alert('Language Updated', `App language set to ${LANGUAGES.find(l => l.code === code)?.label}.`, [
        { text: 'OK', onPress: () => router.back() },
      ]);
    }, 200);
  };

  return (
    <SafeAreaView style={[styles.root, { backgroundColor: colors.bg }]}>
      <View style={[styles.header, { backgroundColor: colors.surface, borderBottomColor: colors.border }]}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <MaterialCommunityIcons name="arrow-left" size={24} color={COLORS.primary} />
        </TouchableOpacity>
        <Text style={[styles.headerTitle, { color: colors.text }]}>Language</Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView contentContainerStyle={styles.body}>
        <Text style={[styles.subtitle, { color: colors.textSecond }]}>Select your preferred language</Text>
        <View style={[styles.card, { backgroundColor: colors.surface, borderColor: colors.border }]}>
          {LANGUAGES.map((lang, index) => (
            <React.Fragment key={lang.code}>
              <TouchableOpacity
                style={styles.row}
                onPress={() => handleSelect(lang.code)}
                activeOpacity={0.7}
              >
                <View style={styles.rowLeft}>
                  <Text style={[styles.langLabel, { color: colors.text }]}>{lang.label}</Text>
                  <Text style={[styles.langNative, { color: colors.textSecond }]}>{lang.native}</Text>
                </View>
                {selected === lang.code && (
                  <MaterialCommunityIcons name="check-circle" size={22} color={COLORS.primary} />
                )}
              </TouchableOpacity>
              {index < LANGUAGES.length - 1 && <View style={[styles.divider, { backgroundColor: colors.divider }]} />}
            </React.Fragment>
          ))}
        </View>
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
  body: { padding: 20 },
  subtitle: { fontSize: 14, marginBottom: 16 },
  card: {
    borderRadius: 14,
    borderWidth: 1, overflow: 'hidden',
  },
  row: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    paddingVertical: 16, paddingHorizontal: 18,
  },
  rowLeft: {},
  langLabel:  { fontSize: 15, fontWeight: '600' },
  langNative: { fontSize: 13, marginTop: 2 },
  divider: { height: 1, marginHorizontal: 16 },
});
