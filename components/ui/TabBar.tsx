import React, { useRef } from 'react';
import { View, TouchableOpacity, Text, StyleSheet, Animated } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { buttonPressAnimation } from '../../utils/animations';
import { COLORS, SHADOWS } from '../../utils/theme';

interface TabBarProps {
  activeTab: string;
}

export default function TabBar({ activeTab }: TabBarProps) {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const scaleAnim = useRef(new Animated.Value(1)).current;

  const tabs = [
    { name: 'home', icon: 'home', label: 'Home', route: '/' },
    { name: 'saved', icon: 'bookmark', label: 'Saved', route: '/saved' },
    { name: 'profile', icon: 'account', label: 'Profile', route: '/profile' },
  ];

  const handlePress = (route: string) => {
    buttonPressAnimation(scaleAnim);
    router.push(route);
  };

  return (
    <View style={[styles.container, { paddingBottom: insets.bottom }]}>
      {tabs.map((tab) => (
        <TouchableOpacity
          key={tab.name}
          style={styles.tab}
          onPress={() => handlePress(tab.route)}
        >
          <Animated.View style={[styles.tabContent, { transform: [{ scale: scaleAnim }] }]}>
            <MaterialCommunityIcons
              name={tab.icon as any}
              size={24}
              color={activeTab === tab.name ? COLORS.primary : COLORS.gray}
            />
            <Text style={[
              styles.tabLabel,
              { color: activeTab === tab.name ? COLORS.primary : COLORS.gray }
            ]}>
              {tab.label}
            </Text>
          </Animated.View>
        </TouchableOpacity>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    backgroundColor: COLORS.white,
    borderTopWidth: 1,
    borderTopColor: '#E2E8F0',
    ...SHADOWS.small,
  },
  tab: {
    flex: 1,
    paddingVertical: 10,
  },
  tabContent: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  tabLabel: {
    fontSize: 12,
    marginTop: 4,
  },
}); 