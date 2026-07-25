import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter, Stack } from 'expo-router';
import { COLORS, SHADOWS } from '../../../utils/theme';

// ─── Shared Mock Data (imported inline to keep self-contained) ────────────────

const CASES: Record<string, CaseItem[]> = {
  pending: [
    { id: 'p1', title: 'Land Boundary Dispute', client: 'Sita Devi Thapa', filed: '2024-05-10', type: 'Property', description: 'Client seeks resolution over a disputed 3 ropani plot in Lalitpur. The neighbouring party has erected a wall allegedly encroaching on the registered boundary. Evidence includes the land registration certificate (lalpurja) and recent survey documents.', urgency: 'High', court: 'District Court, Lalitpur', nextHearing: '2024-06-12', caseNo: 'DCL-2024-3812' },
    { id: 'p2', title: 'Employment Termination', client: 'Bikram Rai', filed: '2024-05-14', type: 'Employment', description: 'Wrongful termination claim. Client was dismissed without proper notice or severance payment after 7 years of continuous service at a private company. Labor Act 2017, Section 67 applies.', urgency: 'Medium', court: 'Labor Court, Kathmandu', nextHearing: '2024-06-20', caseNo: 'LC-2024-0214' },
    { id: 'p3', title: 'Defamation — Online Post', client: 'Anita Gurung', filed: '2024-05-18', type: 'Civil', description: 'Client requests injunction and damages after false allegations were posted on a social media platform causing reputational and financial harm to her business.', urgency: 'Low', court: 'District Court, Kathmandu', nextHearing: '2024-06-28', caseNo: 'DCK-2024-4451' },
  ],
  accepted: [
    { id: 'a1', title: 'Assault & Battery (Criminal)', client: 'Mohan Shrestha', filed: '2024-04-02', type: 'Criminal', description: 'Defending client charged under Criminal Code 2017, Section 122 for physical assault. Initial hearing completed. Evidence collection phase ongoing — CCTV footage and witness statements secured.', urgency: 'High', court: 'District Court, Bhaktapur', nextHearing: '2024-06-05', caseNo: 'DCB-2024-1104' },
    { id: 'a2', title: 'Divorce & Child Custody', client: 'Kamala Poudel', filed: '2024-04-20', type: 'Family', description: 'Mutual divorce petition. Child custody and asset division currently under mediation. Court date scheduled for 2024-06-05. Marriage Act 2017, Section 82 governs maintenance claims.', urgency: 'Medium', court: 'Family Court, Kathmandu', nextHearing: '2024-06-05', caseNo: 'FCK-2024-0882' },
  ],
  rejected: [
    { id: 'r1', title: 'Tax Evasion Defence', client: 'Ram Bahadur KC', filed: '2024-03-15', type: 'Criminal', description: 'Case declined due to conflict of interest — a related party is an existing client of the firm. Referred the client to a qualified colleague.', urgency: 'Low', court: 'N/A', nextHearing: 'N/A', caseNo: 'N/A' },
  ],
};

// ─── Types ────────────────────────────────────────────────────────────────────

type CaseItem = {
  id: string; title: string; client: string; filed: string; type: string;
  description: string; urgency: string; court: string; nextHearing: string; caseNo: string;
};

const STATUS_CONFIG = {
  pending:  { color: '#D97706', bg: '#FEF3C7', icon: 'clock-outline' as const, label: 'Pending' },
  accepted: { color: '#059669', bg: '#D1FAE5', icon: 'check-circle-outline' as const, label: 'Accepted' },
  rejected: { color: '#DC2626', bg: '#FEE2E2', icon: 'close-circle-outline' as const, label: 'Rejected' },
};

const CATEGORY_ICON: Record<string, string> = {
  Property: 'home-city', Employment: 'briefcase', Family: 'account-group',
  Criminal: 'gavel', Business: 'store', Civil: 'scale-balance',
};

// ─── Component ────────────────────────────────────────────────────────────────

export default function CaseListScreen() {
  const { status } = useLocalSearchParams<{ status: string }>();
  const router = useRouter();
  const key = (Array.isArray(status) ? status[0] : status ?? 'pending') as keyof typeof STATUS_CONFIG;
  const cfg = STATUS_CONFIG[key] ?? STATUS_CONFIG.pending;
  const cases = CASES[key] ?? [];

  const handlePress = (id: string) => {
    router.push(`/(lawyer)/cases/detail/${id}`);
  };

  const renderItem = ({ item }: { item: CaseItem }) => (
    <TouchableOpacity style={styles.card} onPress={() => handlePress(item.id)} activeOpacity={0.78}>
      <View style={[styles.cardAccent, { backgroundColor: cfg.color }]} />
      <View style={styles.cardBody}>
        {/* top row */}
        <View style={styles.cardTopRow}>
          <View style={[styles.typeBadge, { backgroundColor: cfg.bg }]}>
            <MaterialCommunityIcons
              name={CATEGORY_ICON[item.type] as any ?? 'folder'}
              size={13} color={cfg.color}
            />
            <Text style={[styles.typeText, { color: cfg.color }]}>{item.type}</Text>
          </View>
          <Text style={styles.caseNo}>{item.caseNo}</Text>
        </View>

        <Text style={styles.cardTitle}>{item.title}</Text>

        <View style={styles.cardMetaRow}>
          <MaterialCommunityIcons name="account" size={14} color="#64748B" />
          <Text style={styles.cardMeta}>{item.client}</Text>
          <Text style={styles.dot}>·</Text>
          <MaterialCommunityIcons name="calendar" size={14} color="#64748B" />
          <Text style={styles.cardMeta}>{item.filed}</Text>
        </View>

        <Text style={styles.cardDesc} numberOfLines={3}>{item.description}</Text>

        {/* footer row */}
        <View style={styles.cardBottomRow}>
          <View style={styles.urgencyRow}>
            <View style={[styles.urgencyDot, {
              backgroundColor: item.urgency === 'High' ? '#DC2626' : item.urgency === 'Medium' ? '#D97706' : '#059669'
            }]} />
            <Text style={styles.urgencyText}>{item.urgency}</Text>
          </View>
          <View style={styles.courtRow}>
            <MaterialCommunityIcons name="bank" size={13} color="#94A3B8" />
            <Text style={styles.courtText} numberOfLines={1}>{item.court}</Text>
          </View>
          <MaterialCommunityIcons name="chevron-right" size={20} color={COLORS.primary} />
        </View>
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <Stack.Screen options={{ headerShown: false }} />

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <MaterialCommunityIcons name="arrow-left" size={24} color={COLORS.primary} />
        </TouchableOpacity>
        <View style={[styles.statusDot, { backgroundColor: cfg.bg }]}>
          <MaterialCommunityIcons name={cfg.icon} size={20} color={cfg.color} />
        </View>
        <View style={styles.headerText}>
          <Text style={styles.headerTitle}>{cfg.label} Cases</Text>
          <Text style={styles.headerSub}>{cases.length} case{cases.length !== 1 ? 's' : ''} found</Text>
        </View>
      </View>

      {/* List */}
      {cases.length === 0 ? (
        <View style={styles.empty}>
          <MaterialCommunityIcons name={cfg.icon} size={56} color="#CBD5E1" />
          <Text style={styles.emptyText}>No {key} cases at this time.</Text>
        </View>
      ) : (
        <FlatList
          data={cases}
          keyExtractor={(item) => item.id}
          renderItem={renderItem}
          contentContainerStyle={styles.list}
          showsVerticalScrollIndicator={false}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8FAFC' },

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 14,
    backgroundColor: COLORS.white,
    borderBottomWidth: 1,
    borderBottomColor: '#E2E8F0',
  },
  backBtn: { padding: 4, marginRight: 12 },
  statusDot: { width: 40, height: 40, borderRadius: 20, justifyContent: 'center', alignItems: 'center', marginRight: 12 },
  headerText: { flex: 1 },
  headerTitle: { fontSize: 18, fontWeight: '700', color: '#1E293B' },
  headerSub: { fontSize: 12, color: '#64748B', marginTop: 1 },

  list: { padding: 16 },

  card: {
    flexDirection: 'row',
    backgroundColor: COLORS.white,
    borderRadius: 12,
    marginBottom: 14,
    overflow: 'hidden',
    ...SHADOWS.small,
  },
  cardAccent: { width: 4 },
  cardBody: { flex: 1, padding: 14 },
  cardTopRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 6 },
  typeBadge: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 8, paddingVertical: 3, borderRadius: 6 },
  typeText: { fontSize: 11, fontWeight: '600', marginLeft: 4 },
  caseNo: { fontSize: 11, color: '#94A3B8', fontWeight: '500' },
  cardTitle: { fontSize: 16, fontWeight: '700', color: '#1E293B', marginBottom: 6 },
  cardMetaRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 8, flexWrap: 'wrap' },
  cardMeta: { fontSize: 12, color: '#64748B', marginLeft: 4 },
  dot: { fontSize: 12, color: '#CBD5E1', marginHorizontal: 6 },
  cardDesc: { fontSize: 13, color: '#475569', lineHeight: 19, marginBottom: 10 },
  cardBottomRow: { flexDirection: 'row', alignItems: 'center' },
  urgencyRow: { flexDirection: 'row', alignItems: 'center', marginRight: 12 },
  urgencyDot: { width: 8, height: 8, borderRadius: 4, marginRight: 5 },
  urgencyText: { fontSize: 12, color: '#64748B' },
  courtRow: { flex: 1, flexDirection: 'row', alignItems: 'center' },
  courtText: { fontSize: 11, color: '#94A3B8', marginLeft: 4, flex: 1 },

  empty: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 32 },
  emptyText: { marginTop: 16, fontSize: 16, color: '#94A3B8', textAlign: 'center' },
});
