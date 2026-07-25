import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Modal,
  Animated,
  Pressable,
  Dimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { COLORS, SHADOWS, GRADIENTS } from '../../utils/theme';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const SIDEBAR_WIDTH = SCREEN_WIDTH * 0.78;

// ─── Mock Data ────────────────────────────────────────────────────────────────

const LAWYER = {
  name: 'Adv. Rajesh Sharma',
  barId: 'NBA-2019-04521',
  specialization: 'Criminal & Civil Law',
  experience: '11 years',
  education: 'LLB, Tribhuvan University\nLLM (International Law), KU',
  phone: '+977-9841-XXXXXX',
  email: 'rajesh.sharma@nba.org.np',
  rating: 4.8,
  totalCases: 214,
  winRate: '87%',
  bio: 'Senior advocate with over a decade of practice in the Supreme Court of Nepal and District Courts. Specialises in criminal defence, civil disputes, and constitutional matters. Member of the Nepal Bar Association and the South Asian Law Society.',
};

const CASES = {
  pending: [
    { id: 'p1', title: 'Land Boundary Dispute', client: 'Sita Devi Thapa', filed: '2024-05-10', type: 'Property', description: 'Client seeks resolution over a disputed 3 ropani plot in Lalitpur. The neighbouring party has erected a wall allegedly encroaching on the registered boundary. Evidence includes the land registration certificate (lalpurja) and recent survey documents.', urgency: 'High' },
    { id: 'p2', title: 'Employment Termination', client: 'Bikram Rai', filed: '2024-05-14', type: 'Employment', description: 'Wrongful termination claim. Client was dismissed without proper notice or severance payment after 7 years of continuous service at a private company. Labor Act 2017, Section 67 applies.', urgency: 'Medium' },
    { id: 'p3', title: 'Defamation — Online Post', client: 'Anita Gurung', filed: '2024-05-18', type: 'Civil', description: 'Client requests injunction and damages after false allegations were posted on a social media platform causing reputational and financial harm to her business.', urgency: 'Low' },
  ],
  accepted: [
    { id: 'a1', title: 'Assault & Battery (Criminal)', client: 'Mohan Shrestha', filed: '2024-04-02', type: 'Criminal', description: 'Defending client charged under Criminal Code 2017, Section 122 for physical assault. Initial hearing completed. Evidence collection phase ongoing — CCTV footage and witness statements secured.', urgency: 'High' },
    { id: 'a2', title: 'Divorce & Child Custody', client: 'Kamala Poudel', filed: '2024-04-20', type: 'Family', description: 'Mutual divorce petition. Child custody and asset division currently under mediation. Court date scheduled for 2024-06-05. Marriage Act 2017, Section 82 governs maintenance claims.', urgency: 'Medium' },
  ],
  rejected: [
    { id: 'r1', title: 'Tax Evasion Defence', client: 'Ram Bahadur KC', filed: '2024-03-15', type: 'Criminal', description: 'Case declined due to conflict of interest — a related party is an existing client of the firm. Referred the client to a qualified colleague.', urgency: 'Low' },
  ],
};

const PAST_CASES = [
  { id: 'pc1', title: 'Inheritance Property Split', client: 'Hari Prasad Adhikari', year: '2023', type: 'Property', outcome: 'Won', summary: 'Secured rightful inheritance for client after prolonged family dispute over ancestral land in Chitwan.' },
  { id: 'pc2', title: 'Corporate Fraud Defence', client: 'TechVenture Pvt. Ltd.', year: '2023', type: 'Business', outcome: 'Won', summary: 'Successfully defended company directors against fraud charges; all charges dismissed at District Court level.' },
  { id: 'pc3', title: 'Road Accident Compensation', client: 'Sarita Bhandari', year: '2022', type: 'Civil', outcome: 'Settled', summary: 'Negotiated a NPR 2.1M settlement for client injured in a hit-and-run accident.' },
  { id: 'pc4', title: 'Domestic Violence Protection Order', client: 'Confidential', year: '2022', type: 'Family', outcome: 'Won', summary: 'Obtained restraining order and custody rights for client within 10 days under the Domestic Violence Act 2066.' },
  { id: 'pc5', title: 'Company Registration Dispute', client: 'Himalayan Exports', year: '2021', type: 'Business', outcome: 'Lost', summary: 'Regulatory appeal denied by the Supreme Court. Case helped set precedent for future company name dispute regulations.' },
];

// ─── Helper ───────────────────────────────────────────────────────────────────

const STATUS_CONFIG = {
  pending:  { color: '#D97706', bg: '#FEF3C7', icon: 'clock-outline' as const },
  accepted: { color: '#059669', bg: '#D1FAE5', icon: 'check-circle-outline' as const },
  rejected: { color: '#DC2626', bg: '#FEE2E2', icon: 'close-circle-outline' as const },
};

const OUTCOME_COLOR: Record<string, string> = {
  Won: '#059669',
  Settled: '#D97706',
  Lost: '#DC2626',
};

const CATEGORY_ICON: Record<string, string> = {
  Property: 'home-city',
  Employment: 'briefcase',
  Family: 'account-group',
  Criminal: 'gavel',
  Business: 'store',
  Civil: 'scale-balance',
};

// ─── Sub-components ───────────────────────────────────────────────────────────

const StatBadge = ({ value, label }: { value: string | number; label: string }) => (
  <View style={styles.statBadge}>
    <Text style={styles.statValue}>{value}</Text>
    <Text style={styles.statLabel}>{label}</Text>
  </View>
);

const CaseCard = ({
  item,
  status,
  onPress,
}: {
  item: (typeof CASES.pending)[0];
  status: keyof typeof STATUS_CONFIG;
  onPress: () => void;
}) => {
  const cfg = STATUS_CONFIG[status];
  return (
    <TouchableOpacity style={styles.caseCard} onPress={onPress} activeOpacity={0.75}>
      <View style={[styles.caseCardAccent, { backgroundColor: cfg.color }]} />
      <View style={styles.caseCardBody}>
        <View style={styles.caseCardRow}>
          <View style={[styles.caseTypeBadge, { backgroundColor: cfg.bg }]}>
            <MaterialCommunityIcons name={cfg.icon} size={13} color={cfg.color} />
            <Text style={[styles.caseTypeText, { color: cfg.color }]}>{item.type}</Text>
          </View>
          <Text style={styles.caseDate}>{item.filed}</Text>
        </View>
        <Text style={styles.caseTitle} numberOfLines={1}>{item.title}</Text>
        <Text style={styles.caseClient}>
          <MaterialCommunityIcons name="account" size={13} color="#64748B" /> {item.client}
        </Text>
        <Text style={styles.caseDesc} numberOfLines={2}>{item.description}</Text>
        <View style={styles.caseFooterRow}>
          <View style={[styles.urgencyDot, { backgroundColor: item.urgency === 'High' ? '#DC2626' : item.urgency === 'Medium' ? '#D97706' : '#059669' }]} />
          <Text style={styles.urgencyText}>{item.urgency} priority</Text>
          <MaterialCommunityIcons name="chevron-right" size={18} color={COLORS.primary} style={{ marginLeft: 'auto' }} />
        </View>
      </View>
    </TouchableOpacity>
  );
};

const PastCaseRow = ({ item }: { item: (typeof PAST_CASES)[0] }) => (
  <View style={styles.pastRow}>
    <View style={[styles.pastIconWrap, { backgroundColor: '#EFF6FF' }]}>
      <MaterialCommunityIcons name={CATEGORY_ICON[item.type] || 'folder'} size={22} color={COLORS.primary} />
    </View>
    <View style={styles.pastContent}>
      <View style={styles.pastHeaderRow}>
        <Text style={styles.pastTitle} numberOfLines={1}>{item.title}</Text>
        <View style={[styles.outcomeBadge, { backgroundColor: OUTCOME_COLOR[item.outcome] + '22' }]}>
          <Text style={[styles.outcomeText, { color: OUTCOME_COLOR[item.outcome] }]}>{item.outcome}</Text>
        </View>
      </View>
      <Text style={styles.pastMeta}>{item.client} · {item.year}</Text>
      <Text style={styles.pastSummary} numberOfLines={2}>{item.summary}</Text>
    </View>
  </View>
);

// ─── Main Screen ──────────────────────────────────────────────────────────────

export default function LawyerDashboard() {
  const router = useRouter();
  const [sidebarVisible, setSidebarVisible] = useState(false);
  const slideAnim = useState(new Animated.Value(-SIDEBAR_WIDTH))[0];

  const openSidebar = () => {
    setSidebarVisible(true);
    Animated.spring(slideAnim, { toValue: 0, useNativeDriver: true, bounciness: 4 }).start();
  };

  const closeSidebar = () => {
    Animated.timing(slideAnim, { toValue: -SIDEBAR_WIDTH, duration: 220, useNativeDriver: true }).start(() =>
      setSidebarVisible(false)
    );
  };

  const handleStatusPress = (status: 'pending' | 'accepted' | 'rejected') => {
    router.push(`/(lawyer)/cases/${status}`);
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* ── Header ── */}
      <View style={styles.header}>
        <TouchableOpacity onPress={openSidebar} style={styles.menuBtn} accessibilityLabel="Open lawyer profile sidebar">
          <MaterialCommunityIcons name="menu" size={26} color={COLORS.primary} />
        </TouchableOpacity>
        <View style={styles.headerCenter}>
          <Text style={styles.headerGreeting}>Lawyer Dashboard</Text>
          <Text style={styles.headerSub}>Nepal Legal Adviser</Text>
        </View>
        <TouchableOpacity
          style={styles.profileBtn}
          onPress={() => router.push('/(tabs)/profile')}
          accessibilityLabel="Go to profile"
        >
          <LinearGradient colors={GRADIENTS.primary} style={styles.profileGradient}>
            <MaterialCommunityIcons name="account-tie" size={22} color={COLORS.white} />
          </LinearGradient>
          <View style={styles.onlineDot} />
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 32 }}>

        {/* ── Welcome Banner ── */}
        <LinearGradient colors={GRADIENTS.primary} style={styles.banner}>
          <View style={styles.bannerLeft}>
            <Text style={styles.bannerGreeting}>Welcome back,</Text>
            <Text style={styles.bannerName}>{LAWYER.name}</Text>
            <Text style={styles.bannerMeta}>{LAWYER.specialization}</Text>
          </View>
          <View style={styles.bannerRight}>
            <View style={styles.bannerIcon}>
              <MaterialCommunityIcons name="account-tie" size={52} color="rgba(255,255,255,0.85)" />
            </View>
          </View>
        </LinearGradient>

        {/* ── Stats Row ── */}
        <View style={styles.statsRow}>
          <StatBadge value={LAWYER.totalCases} label="Total Cases" />
          <View style={styles.statsDivider} />
          <StatBadge value={LAWYER.winRate} label="Win Rate" />
          <View style={styles.statsDivider} />
          <StatBadge value={LAWYER.rating} label="Rating" />
          <View style={styles.statsDivider} />
          <StatBadge value={LAWYER.experience} label="Experience" />
        </View>

        {/* ── Case Status Section ── */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Case Overview</Text>

          {(['pending', 'accepted', 'rejected'] as const).map((status) => {
            const cfg = STATUS_CONFIG[status];
            const count = CASES[status].length;
            return (
              <TouchableOpacity
                key={status}
                style={[styles.statusBanner, { borderColor: cfg.color }]}
                onPress={() => handleStatusPress(status)}
                activeOpacity={0.8}
              >
                <View style={[styles.statusIcon, { backgroundColor: cfg.bg }]}>
                  <MaterialCommunityIcons name={cfg.icon} size={26} color={cfg.color} />
                </View>
                <View style={styles.statusContent}>
                  <Text style={styles.statusLabel}>{status.charAt(0).toUpperCase() + status.slice(1)} Cases</Text>
                  <Text style={[styles.statusCount, { color: cfg.color }]}>{count} case{count !== 1 ? 's' : ''}</Text>
                </View>
                <MaterialCommunityIcons name="chevron-right" size={22} color={cfg.color} />
              </TouchableOpacity>
            );
          })}
        </View>

        {/* ── Recent Cases Preview ── */}
        <View style={styles.section}>
          <View style={styles.sectionHeaderRow}>
            <Text style={styles.sectionTitle}>Recent Cases</Text>
            <TouchableOpacity onPress={() => handleStatusPress('pending')}>
              <Text style={styles.seeAll}>See all</Text>
            </TouchableOpacity>
          </View>
          {CASES.pending.slice(0, 2).map((item) => (
            <CaseCard
              key={item.id}
              item={item}
              status="pending"
              onPress={() => router.push(`/(lawyer)/cases/detail/${item.id}`)}
            />
          ))}
        </View>

        {/* ── Past Cases Report ── */}
        <View style={[styles.section, styles.pastSection]}>
          <View style={styles.pastHeader}>
            <MaterialCommunityIcons name="history" size={22} color={COLORS.primary} />
            <Text style={[styles.sectionTitle, { marginBottom: 0, marginLeft: 8 }]}>Past Cases Report</Text>
          </View>
          <Text style={styles.pastSubtitle}>Completed & closed matters — {PAST_CASES.length} records</Text>

          {PAST_CASES.map((item, i) => (
            <React.Fragment key={item.id}>
              <PastCaseRow item={item} />
              {i < PAST_CASES.length - 1 && <View style={styles.pastDivider} />}
            </React.Fragment>
          ))}
        </View>
      </ScrollView>

      {/* ─── Sidebar Modal ─────────────────────────────────────────────────── */}
      <Modal visible={sidebarVisible} transparent animationType="none" onRequestClose={closeSidebar}>
        <View style={styles.overlay}>
          {/* Backdrop */}
          <Pressable style={styles.backdrop} onPress={closeSidebar} />

          {/* Drawer */}
          <Animated.View style={[styles.sidebar, { transform: [{ translateX: slideAnim }] }]}>
            <ScrollView showsVerticalScrollIndicator={false}>
              {/* Sidebar Header */}
              <LinearGradient colors={GRADIENTS.primary} style={styles.sidebarHeader}>
                <TouchableOpacity style={styles.sidebarCloseBtn} onPress={closeSidebar}>
                  <MaterialCommunityIcons name="close" size={22} color={COLORS.white} />
                </TouchableOpacity>
                <View style={styles.sidebarAvatar}>
                  <MaterialCommunityIcons name="account-tie" size={52} color={COLORS.white} />
                </View>
                <Text style={styles.sidebarName}>{LAWYER.name}</Text>
                <Text style={styles.sidebarBar}>{LAWYER.barId}</Text>
                <View style={styles.sidebarRatingRow}>
                  <MaterialCommunityIcons name="star" size={15} color={COLORS.secondary} />
                  <Text style={styles.sidebarRating}>{LAWYER.rating} / 5.0</Text>
                </View>
              </LinearGradient>

              {/* Lawyer Info Sections */}
              <View style={styles.sidebarBody}>

                <View style={styles.sidebarGroup}>
                  <Text style={styles.sidebarGroupTitle}>Specialization</Text>
                  <View style={styles.sidebarRow}>
                    <MaterialCommunityIcons name="gavel" size={18} color={COLORS.primary} />
                    <Text style={styles.sidebarValue}>{LAWYER.specialization}</Text>
                  </View>
                </View>

                <View style={styles.sidebarGroup}>
                  <Text style={styles.sidebarGroupTitle}>Education</Text>
                  <View style={styles.sidebarRow}>
                    <MaterialCommunityIcons name="school" size={18} color={COLORS.primary} />
                    <Text style={styles.sidebarValue}>{LAWYER.education}</Text>
                  </View>
                </View>

                <View style={styles.sidebarGroup}>
                  <Text style={styles.sidebarGroupTitle}>Contact</Text>
                  <View style={styles.sidebarRow}>
                    <MaterialCommunityIcons name="phone" size={18} color={COLORS.primary} />
                    <Text style={styles.sidebarValue}>{LAWYER.phone}</Text>
                  </View>
                  <View style={[styles.sidebarRow, { marginTop: 6 }]}>
                    <MaterialCommunityIcons name="email" size={18} color={COLORS.primary} />
                    <Text style={styles.sidebarValue}>{LAWYER.email}</Text>
                  </View>
                </View>

                <View style={styles.sidebarGroup}>
                  <Text style={styles.sidebarGroupTitle}>About</Text>
                  <Text style={styles.sidebarBio}>{LAWYER.bio}</Text>
                </View>

                <View style={styles.sidebarStatsRow}>
                  <View style={styles.sidebarStat}>
                    <Text style={styles.sidebarStatVal}>{LAWYER.totalCases}</Text>
                    <Text style={styles.sidebarStatLbl}>Cases</Text>
                  </View>
                  <View style={styles.sidebarStat}>
                    <Text style={styles.sidebarStatVal}>{LAWYER.winRate}</Text>
                    <Text style={styles.sidebarStatLbl}>Win Rate</Text>
                  </View>
                  <View style={styles.sidebarStat}>
                    <Text style={styles.sidebarStatVal}>{LAWYER.experience}</Text>
                    <Text style={styles.sidebarStatLbl}>Experience</Text>
                  </View>
                </View>

                <TouchableOpacity
                  style={styles.sidebarEditBtn}
                  onPress={() => { closeSidebar(); router.push('/(tabs)/profile'); }}
                >
                  <MaterialCommunityIcons name="pencil" size={16} color={COLORS.white} />
                  <Text style={styles.sidebarEditText}>Edit Profile</Text>
                </TouchableOpacity>
              </View>
            </ScrollView>
          </Animated.View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

// ─── Styles ───────────────────────────────────────────────────────────────────

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8FAFC' },
  scrollView: { flex: 1 },

  // Header
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 10,
    backgroundColor: COLORS.white,
    borderBottomWidth: 1,
    borderBottomColor: '#E2E8F0',
  },
  menuBtn: { padding: 4 },
  headerCenter: { flex: 1, marginLeft: 12 },
  headerGreeting: { fontSize: 17, fontWeight: '700', color: '#1E293B' },
  headerSub: { fontSize: 12, color: '#64748B', marginTop: 1 },
  profileBtn: { marginLeft: 12, position: 'relative' },
  profileGradient: {
    width: 42, height: 42, borderRadius: 21,
    justifyContent: 'center', alignItems: 'center',
  },
  onlineDot: {
    position: 'absolute', bottom: 1, right: 1,
    width: 11, height: 11, borderRadius: 6,
    backgroundColor: '#22C55E',
    borderWidth: 2, borderColor: COLORS.white,
  },

  // Banner
  banner: {
    margin: 16,
    borderRadius: 16,
    padding: 20,
    flexDirection: 'row',
    overflow: 'hidden',
    ...SHADOWS.small,
  },
  bannerLeft: { flex: 1 },
  bannerGreeting: { fontSize: 13, color: 'rgba(255,255,255,0.75)' },
  bannerName: { fontSize: 20, fontWeight: '700', color: COLORS.white, marginTop: 2 },
  bannerMeta: { fontSize: 13, color: 'rgba(255,255,255,0.8)', marginTop: 4 },
  bannerRight: { justifyContent: 'center', alignItems: 'flex-end', paddingLeft: 8 },
  bannerIcon: { opacity: 0.9 },

  // Stats
  statsRow: {
    flexDirection: 'row',
    backgroundColor: COLORS.white,
    marginHorizontal: 16,
    borderRadius: 14,
    paddingVertical: 14,
    paddingHorizontal: 8,
    marginBottom: 8,
    ...SHADOWS.small,
  },
  statBadge: { flex: 1, alignItems: 'center' },
  statValue: { fontSize: 18, fontWeight: '700', color: COLORS.primary },
  statLabel: { fontSize: 11, color: '#64748B', marginTop: 2 },
  statsDivider: { width: 1, backgroundColor: '#E2E8F0', marginVertical: 4 },

  // Section
  section: { paddingHorizontal: 16, marginTop: 20 },
  sectionHeaderRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 14 },
  sectionTitle: { fontSize: 18, fontWeight: '700', color: '#1E293B', marginBottom: 14 },
  seeAll: { fontSize: 14, color: COLORS.primary, fontWeight: '600' },

  // Status banners
  statusBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    borderRadius: 12,
    padding: 14,
    marginBottom: 10,
    borderWidth: 1,
    ...SHADOWS.small,
  },
  statusIcon: { width: 48, height: 48, borderRadius: 24, justifyContent: 'center', alignItems: 'center', marginRight: 14 },
  statusContent: { flex: 1 },
  statusLabel: { fontSize: 15, fontWeight: '600', color: '#1E293B' },
  statusCount: { fontSize: 13, fontWeight: '500', marginTop: 2 },

  // Case Cards
  caseCard: {
    flexDirection: 'row',
    backgroundColor: COLORS.white,
    borderRadius: 12,
    marginBottom: 12,
    overflow: 'hidden',
    ...SHADOWS.small,
  },
  caseCardAccent: { width: 4 },
  caseCardBody: { flex: 1, padding: 14 },
  caseCardRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 6 },
  caseTypeBadge: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 8, paddingVertical: 3, borderRadius: 6 },
  caseTypeText: { fontSize: 11, fontWeight: '600', marginLeft: 4 },
  caseDate: { fontSize: 12, color: '#94A3B8' },
  caseTitle: { fontSize: 16, fontWeight: '700', color: '#1E293B', marginBottom: 4 },
  caseClient: { fontSize: 13, color: '#64748B', marginBottom: 6 },
  caseDesc: { fontSize: 13, color: '#475569', lineHeight: 19, marginBottom: 8 },
  caseFooterRow: { flexDirection: 'row', alignItems: 'center' },
  urgencyDot: { width: 8, height: 8, borderRadius: 4, marginRight: 6 },
  urgencyText: { fontSize: 12, color: '#64748B' },

  // Past Cases
  pastSection: {
    backgroundColor: COLORS.white,
    borderRadius: 16,
    padding: 16,
    marginTop: 20,
    marginHorizontal: 16,
    ...SHADOWS.small,
  },
  pastHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 4 },
  pastSubtitle: { fontSize: 13, color: '#64748B', marginBottom: 16 },
  pastRow: { flexDirection: 'row', paddingVertical: 12 },
  pastIconWrap: { width: 44, height: 44, borderRadius: 22, justifyContent: 'center', alignItems: 'center', marginRight: 12 },
  pastContent: { flex: 1 },
  pastHeaderRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 3 },
  pastTitle: { fontSize: 15, fontWeight: '600', color: '#1E293B', flex: 1, marginRight: 8 },
  outcomeBadge: { paddingHorizontal: 8, paddingVertical: 2, borderRadius: 6 },
  outcomeText: { fontSize: 11, fontWeight: '700' },
  pastMeta: { fontSize: 12, color: '#94A3B8', marginBottom: 4 },
  pastSummary: { fontSize: 13, color: '#64748B', lineHeight: 18 },
  pastDivider: { height: 1, backgroundColor: '#F1F5F9' },

  // Sidebar / Modal
  overlay: { flex: 1, flexDirection: 'row' },
  backdrop: { flex: 1, backgroundColor: 'rgba(0,0,0,0.45)' },
  sidebar: {
    width: SIDEBAR_WIDTH,
    backgroundColor: COLORS.white,
    position: 'absolute',
    top: 0, left: 0, bottom: 0,
    ...SHADOWS.medium,
  },
  sidebarHeader: {
    paddingTop: 52,
    paddingBottom: 24,
    paddingHorizontal: 20,
    alignItems: 'center',
  },
  sidebarCloseBtn: {
    position: 'absolute', top: 14, right: 16,
    padding: 6,
  },
  sidebarAvatar: {
    width: 80, height: 80, borderRadius: 40,
    backgroundColor: 'rgba(255,255,255,0.2)',
    justifyContent: 'center', alignItems: 'center',
    marginBottom: 12,
  },
  sidebarName: { fontSize: 18, fontWeight: '700', color: COLORS.white, textAlign: 'center' },
  sidebarBar: { fontSize: 12, color: 'rgba(255,255,255,0.75)', marginTop: 4 },
  sidebarRatingRow: { flexDirection: 'row', alignItems: 'center', marginTop: 6 },
  sidebarRating: { fontSize: 13, color: COLORS.secondary, fontWeight: '600', marginLeft: 4 },

  sidebarBody: { padding: 20 },
  sidebarGroup: { marginBottom: 20 },
  sidebarGroupTitle: {
    fontSize: 11, fontWeight: '700', color: COLORS.primary,
    textTransform: 'uppercase', letterSpacing: 0.6, marginBottom: 8,
  },
  sidebarRow: { flexDirection: 'row', alignItems: 'flex-start' },
  sidebarValue: { fontSize: 14, color: '#334155', marginLeft: 10, flex: 1, lineHeight: 20 },
  sidebarBio: { fontSize: 14, color: '#475569', lineHeight: 21 },

  sidebarStatsRow: {
    flexDirection: 'row',
    backgroundColor: '#F8FAFC',
    borderRadius: 12,
    padding: 16,
    marginBottom: 20,
    justifyContent: 'space-around',
  },
  sidebarStat: { alignItems: 'center' },
  sidebarStatVal: { fontSize: 18, fontWeight: '700', color: COLORS.primary },
  sidebarStatLbl: { fontSize: 11, color: '#64748B', marginTop: 2 },

  sidebarEditBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.primary,
    borderRadius: 10,
    paddingVertical: 12,
    marginBottom: 40,
  },
  sidebarEditText: { color: COLORS.white, fontWeight: '700', fontSize: 15, marginLeft: 8 },
});
