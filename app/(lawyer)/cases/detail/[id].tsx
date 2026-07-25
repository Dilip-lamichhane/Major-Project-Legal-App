import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter, Stack } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { COLORS, SHADOWS, GRADIENTS } from '../../../../utils/theme';

// ─── All cases in one flat map ─────────────────────────────────────────────────

const ALL_CASES: Record<string, CaseDetail> = {
  p1: { id: 'p1', status: 'pending', title: 'Land Boundary Dispute', client: 'Sita Devi Thapa', clientPhone: '+977-9841-111222', filed: '2024-05-10', type: 'Property', urgency: 'High', court: 'District Court, Lalitpur', nextHearing: '2024-06-12', caseNo: 'DCL-2024-3812', description: 'Client seeks resolution over a disputed 3 ropani plot in Lalitpur. The neighbouring party has erected a wall allegedly encroaching on the registered boundary. Evidence includes the land registration certificate (lalpurja) and recent survey documents.', legalBasis: 'Land Act, 2021 — Section 23 (Ownership Rights)\nLand Survey Act, 2019 — Section 14 (Boundary Demarcation)', timeline: [{ date: '2024-05-10', event: 'Case filed at District Court Lalitpur' }, { date: '2024-05-18', event: 'Initial documents submitted and case number assigned' }, { date: '2024-06-12', event: 'First hearing scheduled' }], notes: 'Obtain certified copy of the lalpurja. Arrange independent survey prior to hearing.' },
  p2: { id: 'p2', status: 'pending', title: 'Employment Termination', client: 'Bikram Rai', clientPhone: '+977-9852-334455', filed: '2024-05-14', type: 'Employment', urgency: 'Medium', court: 'Labor Court, Kathmandu', nextHearing: '2024-06-20', caseNo: 'LC-2024-0214', description: 'Wrongful termination claim. Client was dismissed without proper notice or severance payment after 7 years of continuous service at a private company. Labor Act 2017, Section 67 applies.', legalBasis: 'Labor Act, 2017 — Section 67 (Termination Procedure)\nEmployee Provident Fund Act, 2019 — Section 12 (Severance Benefits)', timeline: [{ date: '2024-05-01', event: 'Client dismissed without formal notice' }, { date: '2024-05-14', event: 'Complaint filed at Labor Court' }, { date: '2024-06-20', event: 'Conciliation hearing scheduled' }], notes: 'Gather employment contract, payslips, and any written communication from employer.' },
  p3: { id: 'p3', status: 'pending', title: 'Defamation — Online Post', client: 'Anita Gurung', clientPhone: '+977-9863-556677', filed: '2024-05-18', type: 'Civil', urgency: 'Low', court: 'District Court, Kathmandu', nextHearing: '2024-06-28', caseNo: 'DCK-2024-4451', description: 'Client requests injunction and damages after false allegations were posted on a social media platform causing reputational and financial harm to her business.', legalBasis: 'Civil Code, 2017 — Section 237 (Defamation Remedy)\nElectronic Transactions Act, 2008 — Section 47 (Online Offences)', timeline: [{ date: '2024-05-15', event: 'Defamatory post identified and screenshots preserved' }, { date: '2024-05-18', event: 'Case filed for injunction and damages' }, { date: '2024-06-28', event: 'First hearing scheduled' }], notes: 'Preserve all digital evidence. Consider applying for interim injunction before hearing.' },
  a1: { id: 'a1', status: 'accepted', title: 'Assault & Battery (Criminal)', client: 'Mohan Shrestha', clientPhone: '+977-9841-778899', filed: '2024-04-02', type: 'Criminal', urgency: 'High', court: 'District Court, Bhaktapur', nextHearing: '2024-06-05', caseNo: 'DCB-2024-1104', description: 'Defending client charged under Criminal Code 2017, Section 122 for physical assault. Initial hearing completed. Evidence collection phase ongoing — CCTV footage and witness statements secured.', legalBasis: 'Criminal Code, 2017 — Section 122 (Assault and Battery)\nCriminal Procedure Code, 2017 — Section 67 (Rights of the Accused)', timeline: [{ date: '2024-04-02', event: 'Client charged; case accepted' }, { date: '2024-04-15', event: 'Initial hearing — plea entered' }, { date: '2024-05-10', event: 'CCTV footage obtained from police records' }, { date: '2024-06-05', event: 'Evidence hearing scheduled' }], notes: 'Two eyewitness statements secured. Challenge prosecution timeline in next hearing.' },
  a2: { id: 'a2', status: 'accepted', title: 'Divorce & Child Custody', client: 'Kamala Poudel', clientPhone: '+977-9852-001122', filed: '2024-04-20', type: 'Family', urgency: 'Medium', court: 'Family Court, Kathmandu', nextHearing: '2024-06-05', caseNo: 'FCK-2024-0882', description: 'Mutual divorce petition. Child custody and asset division currently under mediation. Court date scheduled for 2024-06-05. Marriage Act 2017, Section 82 governs maintenance claims.', legalBasis: 'Marriage Act, 2017 — Section 82 (Maintenance Obligations)\nChild Rights Act, 2018 — Section 31 (Best Interests of the Child)', timeline: [{ date: '2024-04-20', event: 'Mutual divorce petition filed' }, { date: '2024-05-08', event: 'First mediation session — partial agreement on assets' }, { date: '2024-06-05', event: 'Court hearing on child custody' }], notes: 'Custody proposal drafted. Maintain focus on child welfare arguments.' },
  r1: { id: 'r1', status: 'rejected', title: 'Tax Evasion Defence', client: 'Ram Bahadur KC', clientPhone: '+977-9861-445566', filed: '2024-03-15', type: 'Criminal', urgency: 'Low', court: 'N/A', nextHearing: 'N/A', caseNo: 'N/A', description: 'Case declined due to conflict of interest — a related party is an existing client of the firm. Referred the client to a qualified colleague.', legalBasis: 'Nepal Bar Association Code of Conduct — Rule 15 (Conflict of Interest)', timeline: [{ date: '2024-03-15', event: 'Client approached firm for defence representation' }, { date: '2024-03-16', event: 'Conflict of interest identified; case declined' }, { date: '2024-03-17', event: 'Client referred to Advocate Priya Adhikari' }], notes: 'No further action required. Referral confirmed and accepted.' },
};

type CaseDetail = {
  id: string; status: string; title: string; client: string; clientPhone: string;
  filed: string; type: string; urgency: string; court: string; nextHearing: string;
  caseNo: string; description: string; legalBasis: string;
  timeline: { date: string; event: string }[];
  notes: string;
};

const STATUS_CONFIG = {
  pending:  { color: '#D97706', bg: '#FEF3C7', icon: 'clock-outline' as const },
  accepted: { color: '#059669', bg: '#D1FAE5', icon: 'check-circle-outline' as const },
  rejected: { color: '#DC2626', bg: '#FEE2E2', icon: 'close-circle-outline' as const },
};

const InfoRow = ({ icon, label, value }: { icon: string; label: string; value: string }) => (
  <View style={styles.infoRow}>
    <MaterialCommunityIcons name={icon as any} size={18} color={COLORS.primary} style={styles.infoIcon} />
    <View style={styles.infoText}>
      <Text style={styles.infoLabel}>{label}</Text>
      <Text style={styles.infoValue}>{value}</Text>
    </View>
  </View>
);

export default function CaseDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const caseId = Array.isArray(id) ? id[0] : id ?? '';
  const item = ALL_CASES[caseId];

  if (!item) {
    return (
      <SafeAreaView style={styles.container}>
        <Stack.Screen options={{ headerShown: false }} />
        <View style={styles.notFound}>
          <MaterialCommunityIcons name="file-alert-outline" size={56} color="#CBD5E1" />
          <Text style={styles.notFoundText}>Case not found.</Text>
          <TouchableOpacity onPress={() => router.back()} style={styles.backFallback}>
            <Text style={styles.backFallbackText}>Go Back</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  const statusKey = item.status as keyof typeof STATUS_CONFIG;
  const cfg = STATUS_CONFIG[statusKey] ?? STATUS_CONFIG.pending;

  return (
    <SafeAreaView style={styles.container}>
      <Stack.Screen options={{ headerShown: false }} />

      {/* ── Gradient Header ── */}
      <LinearGradient colors={GRADIENTS.primary} style={styles.gradHeader}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <MaterialCommunityIcons name="arrow-left" size={24} color={COLORS.white} />
        </TouchableOpacity>
        <View style={styles.gradHeaderContent}>
          <View style={[styles.statusChip, { backgroundColor: cfg.bg }]}>
            <MaterialCommunityIcons name={cfg.icon} size={13} color={cfg.color} />
            <Text style={[styles.statusChipText, { color: cfg.color }]}>
              {item.status.charAt(0).toUpperCase() + item.status.slice(1)}
            </Text>
          </View>
          <Text style={styles.gradTitle}>{item.title}</Text>
          <Text style={styles.gradCaseNo}>{item.caseNo}</Text>
        </View>
      </LinearGradient>

      <ScrollView style={styles.scroll} contentContainerStyle={{ paddingBottom: 40 }} showsVerticalScrollIndicator={false}>

        {/* ── Case Meta ── */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Case Information</Text>
          <InfoRow icon="account" label="Client" value={item.client} />
          <View style={styles.divider} />
          <InfoRow icon="phone" label="Contact" value={item.clientPhone} />
          <View style={styles.divider} />
          <InfoRow icon="briefcase" label="Case Type" value={item.type} />
          <View style={styles.divider} />
          <InfoRow icon="bank" label="Court" value={item.court} />
          <View style={styles.divider} />
          <InfoRow icon="calendar-clock" label="Filed On" value={item.filed} />
          <View style={styles.divider} />
          <InfoRow icon="calendar-check" label="Next Hearing" value={item.nextHearing} />
          <View style={styles.divider} />
          <InfoRow icon="flag" label="Urgency" value={item.urgency} />
        </View>

        {/* ── Description ── */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Case Description</Text>
          <Text style={styles.descText}>{item.description}</Text>
        </View>

        {/* ── Legal Basis ── */}
        <View style={styles.card}>
          <View style={styles.cardTitleRow}>
            <MaterialCommunityIcons name="book-open-variant" size={18} color={COLORS.primary} style={{ marginRight: 8 }} />
            <Text style={styles.cardTitle}>Legal Basis</Text>
          </View>
          <Text style={styles.legalText}>{item.legalBasis}</Text>
        </View>

        {/* ── Timeline ── */}
        <View style={styles.card}>
          <View style={styles.cardTitleRow}>
            <MaterialCommunityIcons name="timeline-clock" size={18} color={COLORS.primary} style={{ marginRight: 8 }} />
            <Text style={styles.cardTitle}>Case Timeline</Text>
          </View>
          {item.timeline.map((event, i) => (
            <View key={i} style={styles.timelineItem}>
              <View style={styles.timelineLeft}>
                <View style={[styles.timelineDot, { backgroundColor: i === item.timeline.length - 1 ? COLORS.primary : '#CBD5E1' }]} />
                {i < item.timeline.length - 1 && <View style={styles.timelineLine} />}
              </View>
              <View style={styles.timelineRight}>
                <Text style={styles.timelineDate}>{event.date}</Text>
                <Text style={styles.timelineEvent}>{event.event}</Text>
              </View>
            </View>
          ))}
        </View>

        {/* ── Notes ── */}
        <View style={[styles.card, { borderLeftWidth: 4, borderLeftColor: COLORS.secondary }]}>
          <View style={styles.cardTitleRow}>
            <MaterialCommunityIcons name="note-text" size={18} color={COLORS.secondary} style={{ marginRight: 8 }} />
            <Text style={[styles.cardTitle, { color: '#92400E' }]}>Lawyer Notes</Text>
          </View>
          <Text style={styles.notesText}>{item.notes}</Text>
        </View>

        {/* ── Action Buttons ── */}
        {item.status !== 'rejected' && (
          <View style={styles.actionRow}>
            <TouchableOpacity style={[styles.actionBtn, { backgroundColor: '#F1F5F9', borderWidth: 1, borderColor: '#CBD5E1' }]}>
              <MaterialCommunityIcons name="file-document-edit" size={20} color={COLORS.primary} />
              <Text style={[styles.actionText, { color: COLORS.primary }]}>Update Case</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.actionBtn, { backgroundColor: COLORS.primary }]}>
              <MaterialCommunityIcons name="message-text" size={20} color={COLORS.white} />
              <Text style={[styles.actionText, { color: COLORS.white }]}>Message Client</Text>
            </TouchableOpacity>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8FAFC' },
  scroll: { flex: 1 },

  // Header
  gradHeader: {
    paddingTop: 16, paddingBottom: 24, paddingHorizontal: 16,
  },
  backBtn: { padding: 4, alignSelf: 'flex-start', marginBottom: 12 },
  gradHeaderContent: {},
  statusChip: {
    flexDirection: 'row', alignItems: 'center',
    alignSelf: 'flex-start', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 20,
    marginBottom: 8,
  },
  statusChipText: { fontSize: 12, fontWeight: '700', marginLeft: 5 },
  gradTitle: { fontSize: 22, fontWeight: '800', color: COLORS.white, lineHeight: 28 },
  gradCaseNo: { fontSize: 12, color: 'rgba(255,255,255,0.7)', marginTop: 4 },

  // Cards
  card: {
    backgroundColor: COLORS.white, borderRadius: 14, padding: 16,
    marginHorizontal: 16, marginTop: 16, ...SHADOWS.small,
  },
  cardTitleRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 12 },
  cardTitle: { fontSize: 16, fontWeight: '700', color: '#1E293B', marginBottom: 12 },
  divider: { height: 1, backgroundColor: '#F1F5F9', marginVertical: 8 },

  // Info rows
  infoRow: { flexDirection: 'row', alignItems: 'flex-start', paddingVertical: 4 },
  infoIcon: { marginRight: 12, marginTop: 1 },
  infoText: { flex: 1 },
  infoLabel: { fontSize: 11, color: '#94A3B8', fontWeight: '600', textTransform: 'uppercase', letterSpacing: 0.4 },
  infoValue: { fontSize: 14, color: '#334155', fontWeight: '500', marginTop: 2 },

  // Text blocks
  descText: { fontSize: 14, color: '#475569', lineHeight: 22 },
  legalText: { fontSize: 14, color: '#334155', lineHeight: 22, fontStyle: 'italic' },
  notesText: { fontSize: 14, color: '#92400E', lineHeight: 21 },

  // Timeline
  timelineItem: { flexDirection: 'row', marginBottom: 4 },
  timelineLeft: { width: 20, alignItems: 'center', marginRight: 12 },
  timelineDot: { width: 12, height: 12, borderRadius: 6, marginTop: 4 },
  timelineLine: { width: 2, flex: 1, backgroundColor: '#E2E8F0', marginTop: 4 },
  timelineRight: { flex: 1, paddingBottom: 16 },
  timelineDate: { fontSize: 11, color: '#94A3B8', fontWeight: '600', marginBottom: 2 },
  timelineEvent: { fontSize: 14, color: '#334155', lineHeight: 20 },

  // Action buttons
  actionRow: { flexDirection: 'row', gap: 12, marginHorizontal: 16, marginTop: 20 },
  actionBtn: {
    flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center',
    paddingVertical: 13, borderRadius: 12, gap: 8,
  },
  actionText: { fontSize: 14, fontWeight: '700' },

  // Not found
  notFound: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 32 },
  notFoundText: { marginTop: 16, fontSize: 16, color: '#94A3B8', textAlign: 'center' },
  backFallback: { marginTop: 20, backgroundColor: COLORS.primary, borderRadius: 10, paddingHorizontal: 24, paddingVertical: 12 },
  backFallbackText: { color: COLORS.white, fontWeight: '700', fontSize: 15 },
});
