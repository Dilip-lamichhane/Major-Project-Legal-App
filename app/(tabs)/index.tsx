import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Modal,
  Animated,
  Pressable,
} from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { COLORS, SHADOWS, GRADIENTS } from '../../utils/theme';

const categories = [
  { id: 'property',   title: 'Property Law',    icon: 'home-city',     description: 'Land rights, property transactions, and ownership disputes' },
  { id: 'family',     title: 'Family Law',       icon: 'account-group', description: 'Marriage, divorce, child custody, and inheritance' },
  { id: 'criminal',   title: 'Criminal Law',     icon: 'gavel',         description: 'Criminal offenses, procedures, and defense strategies' },
  { id: 'employment', title: 'Employment Law',   icon: 'briefcase',     description: 'Work contracts, rights, and employer-employee relations' },
  { id: 'business',   title: 'Business Law',     icon: 'store',         description: 'Company formation, regulations, and commercial transactions' },
  { id: 'civil',      title: 'Civil Law',        icon: 'scale-balance', description: 'Civil disputes, contracts, and compensation claims' },
];

const featuredConsultations = [
  { id: 'fc1', title: 'Land Registration Process', category: 'property', views: 1245 },
  { id: 'fc2', title: 'Divorce Procedures',         category: 'family',   views: 987  },
];

// Quick menu items shown in the profile dropdown
const QUICK_MENU = [
  { icon: 'account-edit',         label: 'Edit Profile',         route: '/(tabs)/profile' as const },
  { icon: 'account-tie',          label: 'Lawyer Dashboard',     route: '/(lawyer)'        as const, highlight: true },
  { icon: 'bookmark-multiple',    label: 'Saved Consultations',  route: '/(tabs)/saved'   as const },
  { icon: 'cog',                  label: 'Settings',             route: '/(tabs)/settings' as const },
  { icon: 'bell-outline',         label: 'Notifications',        route: '/(tabs)/profile' as const },
  { icon: 'help-circle',          label: 'Help Center',          route: '/(tabs)/profile' as const },
  { icon: 'shield-check',         label: 'Privacy & Security',   route: '/(tabs)/profile' as const },
];

export default function HomeScreen() {
  const router = useRouter();
  const [menuVisible, setMenuVisible] = useState(false);
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(0.92)).current;

  const openMenu = () => {
    setMenuVisible(true);
    Animated.parallel([
      Animated.timing(fadeAnim,  { toValue: 1, duration: 180, useNativeDriver: true }),
      Animated.spring(scaleAnim, { toValue: 1, useNativeDriver: true, bounciness: 5 }),
    ]).start();
  };

  const closeMenu = () => {
    Animated.parallel([
      Animated.timing(fadeAnim,  { toValue: 0, duration: 140, useNativeDriver: true }),
      Animated.timing(scaleAnim, { toValue: 0.92, duration: 140, useNativeDriver: true }),
    ]).start(() => setMenuVisible(false));
  };

  const handleMenuPress = (route: string) => {
    closeMenu();
    // small delay so the close animation plays first
    setTimeout(() => router.push(route as any), 150);
  };

  const handleCategoryPress = (categoryId: string) => {
    router.push(`/(chat)/${categoryId}`);
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>

        {/* ── Header ── */}
        <View style={styles.header}>
          <View style={styles.headerContent}>
            <Text style={styles.greeting}>Hello,</Text>
            <Text style={styles.title}>Welcome to Nepal Legal Adviser</Text>
          </View>

          {/* Profile button — opens quick-access dropdown */}
          <TouchableOpacity style={styles.profileButton} onPress={openMenu} activeOpacity={0.8}>
            <LinearGradient colors={GRADIENTS.primary} style={styles.profileGradient}>
              <MaterialCommunityIcons name="account" size={22} color={COLORS.white} />
            </LinearGradient>
            <View style={styles.profileOnlineDot} />
          </TouchableOpacity>
        </View>

        {/* ── Search Bar ── */}
        <View style={styles.searchContainer}>
          <MaterialCommunityIcons name="magnify" size={24} color="#94A3B8" />
          <TextInput
            style={styles.searchInput}
            placeholder="Search legal topics..."
            placeholderTextColor="#94A3B8"
          />
        </View>

        {/* ── Featured Consultations ── */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Popular Topics</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.featuredScrollView}>
            {featuredConsultations.map((item) => (
              <TouchableOpacity
                key={item.id}
                style={styles.featuredCard}
                onPress={() => handleCategoryPress(item.category)}
              >
                <MaterialCommunityIcons
                  name={categories.find(c => c.id === item.category)?.icon as any || 'folder'}
                  size={28}
                  color={COLORS.primary}
                  style={styles.featuredIcon}
                />
                <View style={styles.featuredContent}>
                  <Text style={styles.featuredTitle}>{item.title}</Text>
                  <View style={styles.featuredMeta}>
                    <MaterialCommunityIcons name="eye" size={14} color="#94A3B8" />
                    <Text style={styles.featuredViews}>{item.views} views</Text>
                  </View>
                </View>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* ── Categories Grid ── */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Legal Categories</Text>
          <View style={styles.grid}>
            {categories.map((category) => (
              <TouchableOpacity
                key={category.id}
                style={styles.categoryCard}
                onPress={() => handleCategoryPress(category.id)}
              >
                <View style={styles.iconContainer}>
                  <MaterialCommunityIcons name={category.icon as any} size={28} color={COLORS.white} />
                </View>
                <Text style={styles.categoryTitle}>{category.title}</Text>
                <Text style={styles.categoryDescription} numberOfLines={2}>
                  {category.description}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* ── Help Banner ── */}
        <View style={styles.helpBanner}>
          <View style={styles.helpContent}>
            <Text style={styles.helpTitle}>Need direct assistance?</Text>
            <Text style={styles.helpText}>Connect with a legal professional for personalized advice</Text>
            <TouchableOpacity style={styles.helpButton} onPress={() => router.push('/(lawyer)')}>
              <Text style={styles.helpButtonText}>Find Lawyer</Text>
            </TouchableOpacity>
          </View>
          <View style={styles.helpImageContainer}>
            <MaterialCommunityIcons name="account-tie" size={60} color={COLORS.white} style={styles.helpImage} />
          </View>
        </View>

        <View style={{ height: 20 }} />
      </ScrollView>

      {/* ── Profile Quick-Access Dropdown Modal ── */}
      <Modal
        visible={menuVisible}
        transparent
        animationType="none"
        onRequestClose={closeMenu}
        statusBarTranslucent
      >
        {/* full-screen backdrop */}
        <Pressable style={styles.modalBackdrop} onPress={closeMenu} />

        {/* dropdown card anchored to top-right */}
        <Animated.View
          style={[
            styles.dropdownCard,
            { opacity: fadeAnim, transform: [{ scale: scaleAnim }] },
          ]}
        >
          {/* User summary at top of dropdown */}
          <LinearGradient colors={GRADIENTS.primary} style={styles.dropdownHeader}>
            <View style={styles.dropdownAvatar}>
              <MaterialCommunityIcons name="account" size={30} color={COLORS.primary} />
            </View>
            <View style={styles.dropdownUserInfo}>
              <Text style={styles.dropdownName}>John Doe</Text>
              <Text style={styles.dropdownEmail}>john.doe@example.com</Text>
            </View>
          </LinearGradient>

          {/* Menu items */}
          <View style={styles.dropdownMenu}>
            {QUICK_MENU.map((item, index) => (
              <React.Fragment key={item.label}>
                <TouchableOpacity
                  style={[
                    styles.dropdownItem,
                    item.highlight && styles.dropdownItemHighlight,
                  ]}
                  onPress={() => handleMenuPress(item.route)}
                  activeOpacity={0.75}
                >
                  <View style={[
                    styles.dropdownItemIcon,
                    item.highlight && styles.dropdownItemIconHighlight,
                  ]}>
                    <MaterialCommunityIcons
                      name={item.icon as any}
                      size={18}
                      color={item.highlight ? COLORS.white : COLORS.primary}
                    />
                  </View>
                  <Text style={[
                    styles.dropdownItemLabel,
                    item.highlight && styles.dropdownItemLabelHighlight,
                  ]}>
                    {item.label}
                  </Text>
                  <MaterialCommunityIcons
                    name="chevron-right"
                    size={16}
                    color={item.highlight ? COLORS.primary : '#CBD5E1'}
                  />
                </TouchableOpacity>
                {index < QUICK_MENU.length - 1 && (
                  <View style={styles.dropdownDivider} />
                )}
              </React.Fragment>
            ))}
          </View>

          {/* Sign out row */}
          <TouchableOpacity style={styles.dropdownSignOut} onPress={closeMenu}>
            <MaterialCommunityIcons name="logout" size={16} color="#DC2626" />
            <Text style={styles.dropdownSignOutText}>Sign Out</Text>
          </TouchableOpacity>
        </Animated.View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.white },
  scrollView: { flex: 1 },

  // Header
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 8,
  },
  headerContent: { flex: 1 },
  greeting:  { fontSize: 16, color: '#64748B' },
  title: { fontSize: 24, fontWeight: 'bold', color: '#1E293B' },

  // Profile button
  profileButton: { marginLeft: 12, position: 'relative' },
  profileGradient: {
    width: 44, height: 44, borderRadius: 22,
    justifyContent: 'center', alignItems: 'center',
  },
  profileOnlineDot: {
    position: 'absolute', bottom: 1, right: 1,
    width: 12, height: 12, borderRadius: 6,
    backgroundColor: '#22C55E',
    borderWidth: 2, borderColor: COLORS.white,
  },

  // Search
  searchContainer: {
    flexDirection: 'row', alignItems: 'center',
    backgroundColor: '#F1F5F9', borderRadius: 12,
    marginHorizontal: 16, marginVertical: 16,
    paddingHorizontal: 16, paddingVertical: 12,
  },
  searchInput: { flex: 1, fontSize: 16, color: '#334155', marginLeft: 8, padding: 0 },

  // Sections
  section: { paddingHorizontal: 16, marginBottom: 24 },
  sectionTitle: { fontSize: 20, fontWeight: 'bold', color: '#1E293B', marginBottom: 16 },
  featuredScrollView: { flexGrow: 0 },
  featuredCard: {
    flexDirection: 'row', backgroundColor: '#F8FAFC',
    padding: 16, borderRadius: 12, marginRight: 12, width: 280,
    ...SHADOWS.small,
  },
  featuredIcon: { marginRight: 12 },
  featuredContent: { flex: 1 },
  featuredTitle: { fontSize: 16, fontWeight: '600', color: '#1E293B', marginBottom: 8 },
  featuredMeta: { flexDirection: 'row', alignItems: 'center' },
  featuredViews: { fontSize: 14, color: '#94A3B8', marginLeft: 4 },

  // Grid
  grid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' },
  categoryCard: {
    width: '48%', backgroundColor: '#F8FAFC',
    borderRadius: 12, padding: 16, marginBottom: 16,
    ...SHADOWS.small,
  },
  iconContainer: {
    width: 56, height: 56, borderRadius: 28,
    backgroundColor: COLORS.primary,
    justifyContent: 'center', alignItems: 'center', marginBottom: 12,
  },
  categoryTitle: { fontSize: 16, fontWeight: '600', color: '#1E293B', marginBottom: 8 },
  categoryDescription: { fontSize: 14, color: '#64748B', lineHeight: 18 },

  // Help banner
  helpBanner: {
    flexDirection: 'row', backgroundColor: COLORS.primary,
    borderRadius: 16, marginHorizontal: 16, marginVertical: 8,
    padding: 16, overflow: 'hidden',
  },
  helpContent: { flex: 3 },
  helpTitle:  { fontSize: 18, fontWeight: 'bold', color: COLORS.white, marginBottom: 8 },
  helpText:   { fontSize: 14, color: 'rgba(255,255,255,0.8)', marginBottom: 12 },
  helpButton: {
    backgroundColor: COLORS.white, borderRadius: 8,
    paddingVertical: 8, paddingHorizontal: 16, alignSelf: 'flex-start',
  },
  helpButtonText: { color: COLORS.primary, fontWeight: '600' },
  helpImageContainer: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  helpImage: { opacity: 0.9 },

  // ── Modal / Dropdown ──────────────────────────────────────
  modalBackdrop: {
    position: 'absolute', top: 0, left: 0, right: 0, bottom: 0,
    backgroundColor: 'rgba(0,0,0,0.28)',
  },
  dropdownCard: {
    position: 'absolute',
    top: 70,           // just below the header profile button
    right: 16,
    width: 272,
    backgroundColor: COLORS.white,
    borderRadius: 16,
    overflow: 'hidden',
    ...SHADOWS.medium,
    // transform-origin is top-right (achieved via scale from 0.92→1)
  },

  // Dropdown header
  dropdownHeader: {
    flexDirection: 'row', alignItems: 'center',
    padding: 14,
  },
  dropdownAvatar: {
    width: 46, height: 46, borderRadius: 23,
    backgroundColor: COLORS.white,
    justifyContent: 'center', alignItems: 'center',
    marginRight: 10,
  },
  dropdownUserInfo: { flex: 1 },
  dropdownName:  { fontSize: 14, fontWeight: '700', color: COLORS.white },
  dropdownEmail: { fontSize: 11, color: 'rgba(255,255,255,0.78)', marginTop: 2 },

  // Dropdown menu items
  dropdownMenu: { paddingVertical: 4 },
  dropdownItem: {
    flexDirection: 'row', alignItems: 'center',
    paddingVertical: 11, paddingHorizontal: 14,
  },
  dropdownItemHighlight: {
    backgroundColor: '#EFF6FF',
    marginHorizontal: 8, borderRadius: 10,
    marginVertical: 2,
  },
  dropdownItemIcon: {
    width: 32, height: 32, borderRadius: 8,
    backgroundColor: '#EFF6FF',
    justifyContent: 'center', alignItems: 'center',
    marginRight: 10,
  },
  dropdownItemIconHighlight: {
    backgroundColor: COLORS.primary,
  },
  dropdownItemLabel: {
    flex: 1, fontSize: 14, fontWeight: '500', color: '#1E293B',
  },
  dropdownItemLabelHighlight: {
    color: COLORS.primary, fontWeight: '700',
  },
  dropdownDivider: { height: 1, backgroundColor: '#F1F5F9', marginHorizontal: 14 },

  // Sign out
  dropdownSignOut: {
    flexDirection: 'row', alignItems: 'center',
    paddingVertical: 12, paddingHorizontal: 14,
    borderTopWidth: 1, borderTopColor: '#F1F5F9',
    gap: 8,
  },
  dropdownSignOutText: { fontSize: 14, fontWeight: '600', color: '#DC2626' },
});
