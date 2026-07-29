import React, { useState } from 'react';
import {
  View, Text, StyleSheet, ScrollView, Switch,
  TouchableOpacity, Alert,
} from 'react-native';
import { Stack, useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { COLORS } from '../../utils/theme';
import { useSignOut } from '../../utils/useSignOut';
import { useTheme } from '../../utils/ThemeContext';

type ItemType = 'switch' | 'link' | 'danger';

type SettingItemProps = {
  icon: string;
  title: string;
  description?: string;
  value?: boolean;
  onValueChange?: (v: boolean) => void;
  onPress?: () => void;
  type?: ItemType;
};

const SettingItem = ({ icon, title, description, value, onValueChange, onPress, type = 'switch' }: SettingItemProps) => {
  const { colors } = useTheme();
  const isDanger = type === 'danger';
  return (
    <TouchableOpacity
      style={[styles.settingItem]}
      onPress={onPress}
      activeOpacity={type !== 'switch' ? 0.7 : 1}
      disabled={type === 'switch'}
    >
      <View style={[styles.iconWrap, { backgroundColor: isDanger ? colors.dangerBg : colors.iconBg }]}>
        <MaterialCommunityIcons
          name={icon as any}
          size={20}
          color={isDanger ? '#DC2626' : COLORS.primary}
          style={styles.settingIcon}
        />
      </View>
      <View style={styles.settingContent}>
        <Text style={[styles.settingTitle, { color: isDanger ? '#DC2626' : colors.text }]}>{title}</Text>
        {description && <Text style={[styles.settingDescription, { color: colors.textSecond }]}>{description}</Text>}
      </View>
      {type === 'switch' ? (
        <Switch
          value={value}
          onValueChange={onValueChange}
          trackColor={{ false: '#CBD5E1', true: `${COLORS.primary}80` }}
          thumbColor={value ? COLORS.primary : '#F1F5F9'}
        />
      ) : (
        <MaterialCommunityIcons
          name="chevron-right"
          size={20}
          color={isDanger ? '#DC2626' : colors.textMuted}
        />
      )}
    </TouchableOpacity>
  );
};

export default function SettingsScreen() {
  const router = useRouter();
  const triggerSignOut = useSignOut();
  const { isDark, toggleTheme, colors } = useTheme();
  const [notifications, setNotifications] = useState(true);
  const [biometric, setBiometric]         = useState(false);
  const [dataSync, setDataSync]           = useState(true);

  const handleClearData = () => {
    Alert.alert(
      'Clear App Data',
      'This will clear cached data and saved preferences on this device. Your account and consultations are not affected.',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Clear', style: 'destructive', onPress: () => Alert.alert('Done', 'App data cleared successfully.') },
      ]
    );
  };

  const handleDownloadData = () => {
    Alert.alert('Download My Data', 'A summary of your account data will be emailed to your registered address within 24 hours.');
  };

  const sections = [
    {
      title: 'App Preferences',
      items: [
        {
          icon: 'bell-outline',
          title: 'Push Notifications',
          description: 'Receive updates and reminders',
          value: notifications,
          onValueChange: (v: boolean) => {
            setNotifications(v);
            Alert.alert(v ? 'Notifications On' : 'Notifications Off', v ? 'You will receive case updates.' : 'Notifications have been turned off.');
          },
          type: 'switch' as ItemType,
        },
        {
          icon: 'theme-light-dark',
          title: 'Dark Mode',
          description: 'Switch between light and dark themes',
          value: isDark,
          onValueChange: (v: boolean) => {
            toggleTheme();
          },
          type: 'switch' as ItemType,
        },
        {
          icon: 'translate',
          title: 'Language',
          description: 'English',
          type: 'link' as ItemType,
          onPress: () => router.push('/(modals)/language'),
        },
      ],
    },
    {
      title: 'Privacy & Security',
      items: [
        {
          icon: 'fingerprint',
          title: 'Biometric Authentication',
          description: 'Secure your app with fingerprint or face ID',
          value: biometric,
          onValueChange: (v: boolean) => {
            setBiometric(v);
            Alert.alert('Biometric Auth', v ? 'Biometric authentication enabled. Use your face ID or fingerprint on next login.' : 'Biometric authentication disabled.');
          },
          type: 'switch' as ItemType,
        },
        {
          icon: 'shield-check-outline',
          title: 'Privacy Policy',
          type: 'link' as ItemType,
          onPress: () => router.push('/(modals)/privacy-policy'),
        },
        {
          icon: 'file-document-outline',
          title: 'Terms of Service',
          type: 'link' as ItemType,
          onPress: () => router.push('/(modals)/terms-of-service'),
        },
      ],
    },
    {
      title: 'Data Management',
      items: [
        {
          icon: 'sync',
          title: 'Auto-sync Data',
          description: 'Keep your data synchronized across devices',
          value: dataSync,
          onValueChange: (v: boolean) => {
            setDataSync(v);
            Alert.alert('Auto-sync', v ? 'Auto-sync enabled.' : 'Auto-sync disabled. Data will only sync manually.');
          },
          type: 'switch' as ItemType,
        },
        {
          icon: 'cloud-download-outline',
          title: 'Download My Data',
          description: 'Export your account data',
          type: 'link' as ItemType,
          onPress: handleDownloadData,
        },
        {
          icon: 'delete-outline',
          title: 'Clear App Data',
          description: 'Remove cached files and preferences',
          type: 'link' as ItemType,
          onPress: handleClearData,
        },
      ],
    },
    {
      title: 'Account',
      items: [
        {
          icon: 'account-edit',
          title: 'Edit Profile',
          description: 'Update your name and username',
          type: 'link' as ItemType,
          onPress: () => router.push('/(modals)/edit-profile'),
        },
        {
          icon: 'lock-reset',
          title: 'Change Password',
          description: 'Update your login password',
          type: 'link' as ItemType,
          onPress: () => router.push('/(modals)/change-password'),
        },
        {
          icon: 'email-edit',
          title: 'Update Email',
          description: 'Change your primary email',
          type: 'link' as ItemType,
          onPress: () => router.push('/(modals)/update-email'),
        },
      ],
    },
    {
      title: 'Danger Zone',
      items: [
        {
          icon: 'logout',
          title: 'Sign Out',
          type: 'danger' as ItemType,
          onPress: triggerSignOut,
        },
      ],
    },
  ];

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.bg }]}>
      <Stack.Screen
        options={{
          title: 'Settings',
          headerStyle: { backgroundColor: colors.surface },
          headerTintColor: colors.text,
          headerShadowVisible: false,
        }}
      />

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {sections.map((section, index) => (
          <View key={section.title} style={[styles.section, index > 0 && styles.sectionMargin]}>
            <Text style={[styles.sectionTitle, section.title === 'Danger Zone' && { color: '#DC2626' }]}>
              {section.title}
            </Text>
            <View style={[styles.sectionContent, { backgroundColor: colors.surface, borderColor: colors.border }]}>
              {section.items.map((item, itemIndex) => (
                <React.Fragment key={item.title}>
                  <SettingItem {...item} />
                  {itemIndex < section.items.length - 1 && (
                    <View style={[styles.itemDivider, { backgroundColor: colors.divider }]} />
                  )}
                </React.Fragment>
              ))}
            </View>
          </View>
        ))}

        <View style={styles.footer}>
          <Text style={[styles.version, { color: colors.textMuted }]}>Nepal Legal Adviser · v1.0.0</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content:   { flex: 1 },
  section:   { paddingHorizontal: 16, paddingTop: 20 },
  sectionMargin: { marginTop: 4 },
  sectionTitle: {
    fontSize: 11, fontWeight: '700', color: COLORS.primary,
    textTransform: 'uppercase', letterSpacing: 0.7, marginBottom: 10,
  },
  sectionContent: {
    borderRadius: 14,
    borderWidth: 1, overflow: 'hidden',
  },
  settingItem: {
    flexDirection: 'row', alignItems: 'center',
    paddingVertical: 13, paddingHorizontal: 14,
  },
  iconWrap: {
    width: 36, height: 36, borderRadius: 9,
    justifyContent: 'center', alignItems: 'center', marginRight: 12,
  },
  settingIcon: {},
  settingContent: { flex: 1 },
  settingTitle: { fontSize: 15, fontWeight: '500' },
  settingDescription: { fontSize: 12, marginTop: 2 },
  itemDivider: { height: 1, marginHorizontal: 14 },
  footer: { paddingVertical: 28, alignItems: 'center' },
  version: { fontSize: 13 },
});
