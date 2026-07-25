import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Switch, TouchableOpacity } from 'react-native';
import { Stack } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { COLORS } from '../../utils/theme';

const SettingItem = ({ icon, title, description, value, onValueChange, type = 'switch' }) => {
  return (
    <View style={styles.settingItem}>
      <MaterialCommunityIcons name={icon} size={24} color={COLORS.primary} style={styles.settingIcon} />
      <View style={styles.settingContent}>
        <Text style={styles.settingTitle}>{title}</Text>
        {description && <Text style={styles.settingDescription}>{description}</Text>}
      </View>
      {type === 'switch' ? (
        <Switch
          value={value}
          onValueChange={onValueChange}
          trackColor={{ false: '#CBD5E1', true: `${COLORS.primary}80` }}
          thumbColor={value ? COLORS.primary : '#F1F5F9'}
        />
      ) : (
        <MaterialCommunityIcons name="chevron-right" size={24} color={COLORS.gray} />
      )}
    </View>
  );
};

export default function SettingsScreen() {
  const [notifications, setNotifications] = useState(true);
  const [darkMode, setDarkMode] = useState(false);
  const [biometric, setBiometric] = useState(false);
  const [dataSync, setDataSync] = useState(true);

  const sections = [
    {
      title: 'App Preferences',
      items: [
        {
          icon: 'bell-outline',
          title: 'Push Notifications',
          description: 'Receive updates and reminders',
          value: notifications,
          onValueChange: setNotifications,
        },
        {
          icon: 'theme-light-dark',
          title: 'Dark Mode',
          description: 'Switch between light and dark themes',
          value: darkMode,
          onValueChange: setDarkMode,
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
          onValueChange: setBiometric,
        },
        {
          icon: 'shield-check-outline',
          title: 'Privacy Policy',
          type: 'link',
        },
        {
          icon: 'file-document-outline',
          title: 'Terms of Service',
          type: 'link',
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
          onValueChange: setDataSync,
        },
        {
          icon: 'cloud-download-outline',
          title: 'Download My Data',
          type: 'link',
        },
        {
          icon: 'delete-outline',
          title: 'Clear App Data',
          type: 'link',
        },
      ],
    },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <Stack.Screen
        options={{
          title: 'Settings',
          headerStyle: {
            backgroundColor: COLORS.white,
          },
          headerShadowVisible: false,
        }}
      />

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {sections.map((section, index) => (
          <View key={section.title} style={[styles.section, index > 0 && styles.sectionMargin]}>
            <Text style={styles.sectionTitle}>{section.title}</Text>
            <View style={styles.sectionContent}>
              {section.items.map((item, itemIndex) => (
                <SettingItem key={item.title} {...item} />
              ))}
            </View>
          </View>
        ))}

        <View style={styles.footer}>
          <Text style={styles.version}>Version 1.0.0</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.white,
  },
  content: {
    flex: 1,
  },
  section: {
    padding: 16,
  },
  sectionMargin: {
    marginTop: 8,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.primary,
    marginBottom: 12,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  sectionContent: {
    backgroundColor: COLORS.white,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  settingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#E2E8F0',
  },
  settingIcon: {
    marginRight: 16,
  },
  settingContent: {
    flex: 1,
  },
  settingTitle: {
    fontSize: 16,
    fontWeight: '500',
    color: '#1A202C',
  },
  settingDescription: {
    fontSize: 14,
    color: '#64748B',
    marginTop: 2,
  },
  footer: {
    padding: 16,
    alignItems: 'center',
  },
  version: {
    fontSize: 14,
    color: '#94A3B8',
  },
}); 