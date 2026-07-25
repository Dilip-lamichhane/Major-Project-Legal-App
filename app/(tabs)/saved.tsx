import React from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { COLORS } from '../../utils/theme';

const SAVED_CONSULTATIONS = [
  {
    id: '1',
    title: 'Property Rights Consultation',
    date: '2024-04-18',
    category: 'property',
    summary: 'Discussion about land ownership rights and documentation requirements.',
  },
  {
    id: '2',
    title: 'Employment Contract Review',
    date: '2024-04-17',
    category: 'employment',
    summary: 'Analysis of employment contract terms and conditions.',
  },
];

export default function SavedScreen() {
  const router = useRouter();

  const getCategoryIcon = (category: string) => {
    const icons: { [key: string]: string } = {
      property: 'home-city',
      employment: 'briefcase',
      family: 'account-group',
      criminal: 'gavel',
      business: 'store',
      civil: 'scale-balance',
    };
    return icons[category] || 'folder';
  };

  const handleConsultationPress = (id: string) => {
    router.push(`/(chat)/${id}`);
  };

  const renderItem = ({ item }: { item: typeof SAVED_CONSULTATIONS[0] }) => (
    <TouchableOpacity
      style={styles.card}
      onPress={() => handleConsultationPress(item.id)}
    >
      <View style={styles.cardHeader}>
        <MaterialCommunityIcons
          name={getCategoryIcon(item.category)}
          size={24}
          color={COLORS.primary}
        />
        <Text style={styles.date}>{item.date}</Text>
      </View>
      <Text style={styles.title}>{item.title}</Text>
      <Text style={styles.summary} numberOfLines={2}>
        {item.summary}
      </Text>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Saved Consultations</Text>
      </View>

      {SAVED_CONSULTATIONS.length > 0 ? (
        <FlatList
          data={SAVED_CONSULTATIONS}
          renderItem={renderItem}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.list}
        />
      ) : (
        <View style={styles.emptyState}>
          <MaterialCommunityIcons
            name="bookmark-outline"
            size={48}
            color={COLORS.gray}
          />
          <Text style={styles.emptyText}>No saved consultations yet</Text>
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.white,
  },
  header: {
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#E2E8F0',
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1E293B',
  },
  list: {
    padding: 16,
  },
  card: {
    backgroundColor: '#F8FAFC',
    padding: 16,
    borderRadius: 12,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  date: {
    color: '#64748B',
    fontSize: 14,
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1E293B',
    marginBottom: 8,
  },
  summary: {
    color: '#64748B',
    fontSize: 14,
    lineHeight: 20,
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  emptyText: {
    marginTop: 16,
    fontSize: 16,
    color: '#64748B',
    textAlign: 'center',
  },
}); 