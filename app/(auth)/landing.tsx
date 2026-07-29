import React, { useRef, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Animated,
  Dimensions,
  Image,
  ScrollView,
  Platform,
} from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { COLORS, GRADIENTS } from '../../utils/theme';
import { useTheme } from '../../utils/ThemeContext';

const { width } = Dimensions.get('window');

const FEATURES = [
  {
    icon: 'robot-outline',
    title: 'AI Legal Adviser',
    desc: 'Get instant answers to legal questions powered by AI',
  },
  {
    icon: 'account-tie',
    title: 'Find Lawyers',
    desc: 'Connect with verified Nepali legal professionals',
  },
  {
    icon: 'shield-check',
    title: 'Secure & Private',
    desc: 'Your consultations are encrypted and confidential',
  },
  {
    icon: 'translate',
    title: 'Nepali & English',
    desc: 'Full support in both Nepali and English languages',
  },
];

export default function LandingScreen() {
  const router = useRouter();
  const { colors } = useTheme();

  // Staggered entrance animations
  const logoAnim  = useRef(new Animated.Value(0)).current;
  const titleAnim = useRef(new Animated.Value(0)).current;
  const cardAnim  = useRef(new Animated.Value(0)).current;
  const btnAnim   = useRef(new Animated.Value(0)).current;
  const logoScale = useRef(new Animated.Value(0.7)).current;

  useEffect(() => {
    Animated.sequence([
      Animated.parallel([
        Animated.timing(logoAnim,  { toValue: 1, duration: 600, useNativeDriver: Platform.OS !== 'web' }),
        Animated.spring(logoScale, { toValue: 1, friction: 6, tension: 50, useNativeDriver: Platform.OS !== 'web' }),
      ]),
      Animated.timing(titleAnim, { toValue: 1, duration: 500, useNativeDriver: Platform.OS !== 'web' }),
      Animated.timing(cardAnim,  { toValue: 1, duration: 400, useNativeDriver: Platform.OS !== 'web' }),
      Animated.timing(btnAnim,   { toValue: 1, duration: 350, useNativeDriver: Platform.OS !== 'web' }),
    ]).start();
  }, []);

  return (
    <SafeAreaView style={[styles.root, { backgroundColor: colors.bg }]}>
      <ScrollView
        contentContainerStyle={styles.scroll}
        showsVerticalScrollIndicator={false}
        bounces={false}
      >
        {/* ── Hero gradient ── */}
        <LinearGradient colors={GRADIENTS.primary} style={styles.hero}>
          {/* Logo */}
          <Animated.View
            style={[
              styles.logoWrap,
              {
                opacity: logoAnim,
                transform: [{ scale: logoScale }],
              },
            ]}
          >
            <View style={styles.logoRing}>
              <View style={styles.logoInner}>
                <MaterialCommunityIcons name="scale-balance" size={52} color={COLORS.primary} />
              </View>
            </View>
          </Animated.View>

          {/* Title block */}
          <Animated.View style={{ opacity: titleAnim, alignItems: 'center' }}>
            <Text style={styles.heroTitle}>Nepal Legal Adviser</Text>
            <Text style={styles.heroSub}>
              AI-powered legal assistance for{'\n'}every Nepali citizen
            </Text>

            {/* Pill badges */}
            <View style={styles.badgeRow}>
              {['Free to use', 'Trusted & Secure', 'Expert Guidance'].map((b) => (
                <View key={b} style={styles.badge}>
                  <MaterialCommunityIcons name="check-circle" size={12} color={COLORS.white} />
                  <Text style={styles.badgeText}>{b}</Text>
                </View>
              ))}
            </View>
          </Animated.View>
        </LinearGradient>

        {/* ── Feature cards ── */}
        <Animated.View style={[styles.featuresSection, { opacity: cardAnim }]}>
          <Text style={[styles.featuresTitle, { color: colors.text }]}>Everything you need</Text>
          <View style={styles.featureGrid}>
            {FEATURES.map((f) => (
              <View key={f.title} style={[styles.featureCard, { backgroundColor: colors.surface, borderColor: colors.border }]}>
                <View style={[styles.featureIconWrap, { backgroundColor: colors.iconBg }]}>
                  <MaterialCommunityIcons name={f.icon as any} size={26} color={COLORS.primary} />
                </View>
                <Text style={[styles.featureCardTitle, { color: colors.text }]}>{f.title}</Text>
                <Text style={[styles.featureCardDesc, { color: colors.textSecond }]}>{f.desc}</Text>
              </View>
            ))}
          </View>
        </Animated.View>

        {/* ── CTA buttons ── */}
        <Animated.View style={[styles.ctaSection, { opacity: btnAnim }]}>
          <TouchableOpacity
            style={styles.primaryBtn}
            onPress={() => router.push('/(auth)/sign-up')}
            activeOpacity={0.85}
          >
            <LinearGradient colors={GRADIENTS.primary} style={styles.primaryBtnGradient}>
              <MaterialCommunityIcons name="account-plus" size={20} color={COLORS.white} />
              <Text style={styles.primaryBtnText}>Get Started — It's Free</Text>
            </LinearGradient>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.secondaryBtn}
            onPress={() => router.push('/(auth)/sign-in')}
            activeOpacity={0.8}
          >
            <MaterialCommunityIcons name="login" size={20} color={COLORS.primary} />
            <Text style={styles.secondaryBtnText}>I already have an account</Text>
          </TouchableOpacity>

          <Text style={[styles.termsText, { color: colors.textMuted }]}>
            By continuing you agree to our{' '}
            <Text style={styles.termsLink}>Terms of Service</Text>
            {' '}and{' '}
            <Text style={styles.termsLink}>Privacy Policy</Text>
          </Text>
        </Animated.View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root:   { flex: 1 },
  scroll: { flexGrow: 1 },

  // ── Hero ──────────────────────────────────────────────────────
  hero: {
    alignItems: 'center',
    paddingTop: 52,
    paddingBottom: 44,
    paddingHorizontal: 24,
  },
  logoWrap: { marginBottom: 28 },
  logoRing: {
    width: 110,
    height: 110,
    borderRadius: 55,
    backgroundColor: 'rgba(255,255,255,0.22)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  logoInner: {
    width: 90,
    height: 90,
    borderRadius: 45,
    backgroundColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
  },
  heroTitle: {
    fontSize: 30,
    fontWeight: '900',
    color: '#fff',
    textAlign: 'center',
    letterSpacing: -0.5,
    marginBottom: 10,
  },
  heroSub: {
    fontSize: 15,
    color: 'rgba(255,255,255,0.85)',
    textAlign: 'center',
    lineHeight: 22,
    marginBottom: 20,
  },
  badgeRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: 8,
  },
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.2)',
    borderRadius: 20,
    paddingHorizontal: 10,
    paddingVertical: 5,
    gap: 5,
  },
  badgeText: { fontSize: 11, color: '#fff', fontWeight: '600' },

  // ── Features ──────────────────────────────────────────────────
  featuresSection: {
    paddingHorizontal: 20,
    paddingTop: 32,
    paddingBottom: 8,
  },
  featuresTitle: {
    fontSize: 20,
    fontWeight: '800',
    marginBottom: 18,
    textAlign: 'center',
  },
  featureGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: 12,
  },
  featureCard: {
    width: (width - 52) / 2,
    borderRadius: 16,
    padding: 18,
    borderWidth: 1,
    shadowColor: '#1E40AF',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
  },
  featureIconWrap: {
    width: 48,
    height: 48,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  featureCardTitle: {
    fontSize: 14,
    fontWeight: '700',
    marginBottom: 5,
  },
  featureCardDesc: {
    fontSize: 12,
    lineHeight: 17,
  },

  // ── CTA ───────────────────────────────────────────────────────
  ctaSection: {
    paddingHorizontal: 24,
    paddingTop: 28,
    paddingBottom: 36,
    alignItems: 'center',
  },
  primaryBtn: {
    width: '100%',
    borderRadius: 14,
    overflow: 'hidden',
    marginBottom: 14,
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 5,
  },
  primaryBtnGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    height: 56,
    gap: 10,
  },
  primaryBtnText: {
    fontSize: 17,
    fontWeight: '800',
    color: '#fff',
    letterSpacing: 0.2,
  },
  secondaryBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
    height: 52,
    borderRadius: 14,
    borderWidth: 2,
    borderColor: COLORS.primary,
    backgroundColor: 'transparent',
    gap: 8,
    marginBottom: 20,
  },
  secondaryBtnText: {
    fontSize: 16,
    fontWeight: '700',
    color: COLORS.primary,
  },
  termsText: {
    fontSize: 12,
    textAlign: 'center',
    lineHeight: 18,
  },
  termsLink: {
    color: COLORS.primary,
    fontWeight: '600',
  },
});
