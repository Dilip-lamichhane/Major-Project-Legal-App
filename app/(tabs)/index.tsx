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
  Image,
} from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useUser, useAuth } from '@clerk/clerk-expo';
import { COLORS, SHADOWS, GRADIENTS } from '../../utils/theme';
import { useSignOut } from '../../utils/useSignOut';
import { useTheme } from '../../utils/ThemeContext';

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
  const { user } = useUser();
  const { isSignedIn } = useAuth();
  const triggerSignOut = useSignOut();
  const { colors } = useTheme();
  const [menuVisible, setMenuVisible] = useState(false);
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(0.92)).current;

  const displayName =
    (user?.fullName ??
    [user?.firstName, user?.lastName].filter(Boolean).join(' ')) ||
    user?.username ||
    'Guest';
  const displayEmail = user?.primaryEmailAddress?.emailAddress ?? '';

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

  const handleSignOut = () => {
    closeMenu();
    triggerSignOut();
  };

  const handleCategoryPress = (categoryId: string) => {
    router.push(`/(chat)/${categoryId}`);
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.bg }]}>
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>

        {/* ── Header ── */}
        <View style={styles.header}>
          <View style={styles.headerContent}>
            <Text style={[styles.greeting, { color: colors.textSecond }]}>Hello{isSignedIn ? `, ${displayName.split(' ')[0]}` : ''}!</Text>
            <Text style={[styles.title, { color: colors.text }]}>Welcome to Nepal Legal Adviser</Text>
          </View>

          {/* Profile button — opens quick-access dropdown */}
          <TouchableOpacity style={styles.profileButton} onPress={openMenu} activeOpacity={0.8}>
            {user?.imageUrl ? (
              <Image
                source={{ uri: user.imageUrl }}
                style={styles.profileAvatar}
              />
            ) : (
              <LinearGradient colors={GRADIENTS.primary} style={styles.profileGradient}>
                <MaterialCommunityIcons
                  name={isSignedIn ? 'account' : 'account-outline'}
                  size={22}
                  color={COLORS.white}
                />
              </LinearGradient>
            )}
            {isSignedIn && <View style={styles.profileOnlineDot} />}
          </TouchableOpacity>
        </View>

        {/* ── Search Bar ── */}
        <View style={[styles.searchContainer, { backgroundColor: colors.searchBg }]}>
          <MaterialCommunityIcons name="magnify" size={24} color={colors.textMuted} />
          <TextInput
            style={[styles.searchInput, { color: colors.text }]}
            placeholder="Search legal topics..."
            placeholderTextColor={colors.placeholder}
          />
        </View>

        {/* ── Featured Consultations ── */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Popular Topics</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.featuredScrollView}>
            {featuredConsultations.map((item) => (
              <TouchableOpacity
                key={item.id}
                style={[styles.featuredCard, { backgroundColor: colors.surface }]}
                onPress={() => handleCategoryPress(item.category)}
              >
                <MaterialCommunityIcons
                  name={categories.find(c => c.id === item.category)?.icon as any || 'folder'}
                  size={28}
                  color={COLORS.primary}
                  style={styles.featuredIcon}
                />
                <View style={styles.featuredContent}>
                  <Text style={[styles.featuredTitle, { color: colors.text }]}>{item.title}</Text>
                  <View style={styles.featuredMeta}>
                    <MaterialCommunityIcons name="eye" size={14} color={colors.textMuted} />
                    <Text style={[styles.featuredViews, { color: colors.textMuted }]}>{item.views} views</Text>
                  </View>
                </View>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* ── Categories Grid ── */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Legal Categories</Text>
          <View style={styles.grid}>
            {categories.map((category) => (
              <TouchableOpacity
                key={category.id}
                style={[styles.categoryCard, { backgroundColor: colors.surface }]}
                onPress={() => handleCategoryPress(category.id)}
              >
                <View style={styles.iconContainer}>
                  <MaterialCommunityIcons name={category.icon as any} size={28} color={COLORS.white} />
                </View>
                <Text style={[styles.categoryTitle, { color: colors.text }]}>{category.title}</Text>
                <Text style={[styles.categoryDescription, { color: colors.textSecond }]} numberOfLines={2}>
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
            { opacity: fadeAnim, transform: [{ scale: scaleAnim }], backgroundColor: colors.surface },
          ]}
        >
          {/* User summary at top of dropdown */}
          <LinearGradient colors={GRADIENTS.primary} style={styles.dropdownHeader}>
            <View style={styles.dropdownAvatar}>
              {user?.imageUrl ? (
                <Image
                  source={{ uri: user.imageUrl }}
                  style={{ width: 46, height: 46, borderRadius: 23 }}
                />
              ) : (
                <MaterialCommunityIcons
                  name={isSignedIn ? 'account' : 'account-outline'}
                  size={30}
                  color={COLORS.primary}
                />
              )}
            </View>
            <View style={styles.dropdownUserInfo}>
              <Text style={styles.dropdownName}>
                {isSignedIn ? displayName : 'Welcome, Guest'}
              </Text>
              <Text style={styles.dropdownEmail}>
                {isSignedIn ? displayEmail : 'Sign in to access all features'}
              </Text>
            </View>
          </LinearGradient>

          {/* Sign in prompt when not authenticated */}
          {!isSignedIn && (
            <View style={styles.signInPrompt}>
              <TouchableOpacity
                style={styles.signInBtn}
                onPress={() => { closeMenu(); setTimeout(() => router.push('/(auth)/sign-in'), 150); }}
                activeOpacity={0.85}
              >
                <MaterialCommunityIcons name="login" size={16} color={COLORS.white} />
                <Text style={styles.signInBtnText}>Sign In</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.signUpBtn}
                onPress={() => { closeMenu(); setTimeout(() => router.push('/(auth)/sign-up'), 150); }}
                activeOpacity={0.85}
              >
                <MaterialCommunityIcons name="account-plus" size={16} color={COLORS.primary} />
                <Text style={styles.signUpBtnText}>Create Account</Text>
              </TouchableOpacity>
            </View>
          )}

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
                    { color: colors.text },
                    item.highlight && styles.dropdownItemLabelHighlight,
                  ]}>
                    {item.label}
                  </Text>
                  <MaterialCommunityIcons
                    name="chevron-right"
                    size={16}
                    color={item.highlight ? COLORS.primary : colors.textMuted}
                  />
                </TouchableOpacity>
                {index < QUICK_MENU.length - 1 && (
                  <View style={[styles.dropdownDivider, { backgroundColor: colors.divider }]} />
                )}
              </React.Fragment>
            ))}
          </View>

          {/* Sign out row — only when signed in */}
          {isSignedIn && (
            <TouchableOpacity style={styles.dropdownSignOut} onPress={handleSignOut}>
              <MaterialCommunityIcons name="logout" size={16} color="#DC2626" />
              <Text style={styles.dropdownSignOutText}>Sign Out</Text>
            </TouchableOpacity>
          )}
        </Animated.View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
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
  greeting:  { fontSize: 16 },
  title: { fontSize: 24, fontWeight: 'bold' },

  // Profile button
  profileButton: { marginLeft: 12, position: 'relative' },
  profileGradient: {
    width: 44, height: 44, borderRadius: 22,
    justifyContent: 'center', alignItems: 'center',
  },
  profileAvatar: {
    width: 44, height: 44, borderRadius: 22,
  },
  profileOnlineDot: {
    position: 'absolute', bottom: 1, right: 1,
    width: 12, height: 12, borderRadius: 6,
    backgroundColor: '#22C55E',
    borderWidth: 2, borderColor: 'transparent',
  },

  // Sign-in prompt inside dropdown
  signInPrompt: {
    flexDirection: 'row',
    gap: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#F1F5F9',
  },
  signInBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.primary,
    borderRadius: 10,
    paddingVertical: 9,
    gap: 6,
  },
  signInBtnText: { fontSize: 13, fontWeight: '700', color: COLORS.white },
  signUpBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#EFF6FF',
    borderRadius: 10,
    paddingVertical: 9,
    borderWidth: 1.5,
    borderColor: COLORS.primary,
    gap: 6,
  },
  signUpBtnText: { fontSize: 13, fontWeight: '700', color: COLORS.primary },

  // Search
  searchContainer: {
    flexDirection: 'row', alignItems: 'center',
    borderRadius: 12,
    marginHorizontal: 16, marginVertical: 16,
    paddingHorizontal: 16, paddingVertical: 12,
  },
  searchInput: { flex: 1, fontSize: 16, marginLeft: 8, padding: 0 },

  // Sections
  section: { paddingHorizontal: 16, marginBottom: 24 },
  sectionTitle: { fontSize: 20, fontWeight: 'bold', marginBottom: 16 },
  featuredScrollView: { flexGrow: 0 },
  featuredCard: {
    flexDirection: 'row',
    padding: 16, borderRadius: 12, marginRight: 12, width: 280,
    ...SHADOWS.small,
  },
  featuredIcon: { marginRight: 12 },
  featuredContent: { flex: 1 },
  featuredTitle: { fontSize: 16, fontWeight: '600', marginBottom: 8 },
  featuredMeta: { flexDirection: 'row', alignItems: 'center' },
  featuredViews: { fontSize: 14, marginLeft: 4 },

  // Grid
  grid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' },
  categoryCard: {
    width: '48%',
    borderRadius: 12, padding: 16, marginBottom: 16,
    ...SHADOWS.small,
  },
  iconContainer: {
    width: 56, height: 56, borderRadius: 28,
    backgroundColor: COLORS.primary,
    justifyContent: 'center', alignItems: 'center', marginBottom: 12,
  },
  categoryTitle: { fontSize: 16, fontWeight: '600', marginBottom: 8 },
  categoryDescription: { fontSize: 14, lineHeight: 18 },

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
    top: 70,
    right: 16,
    width: 272,
    borderRadius: 16,
    overflow: 'hidden',
    ...SHADOWS.medium,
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
    flex: 1, fontSize: 14, fontWeight: '500',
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
