import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { COLORS, SHADOWS } from '../../utils/theme';

interface ChatHeaderProps {
  categoryId: string;
  isLocked: boolean;
  onLockToggle: () => void;
  onBackPress: () => void;
}

const getCategoryIcon = (categoryId: string): string => {
  const icons: Record<string, string> = {
    property: 'home-city',
    family: 'account-group',
    criminal: 'gavel',
    employment: 'briefcase',
    business: 'store',
    civil: 'scale-balance',
  };
  
  return icons[categoryId] || 'folder';
};

const getCategoryTitle = (categoryId: string): string => {
  return categoryId.charAt(0).toUpperCase() + categoryId.slice(1) + ' Law';
};

const ChatHeader: React.FC<ChatHeaderProps> = ({
  categoryId,
  isLocked,
  onLockToggle,
  onBackPress,
}) => {
  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <TouchableOpacity style={styles.backButton} onPress={onBackPress}>
          <MaterialCommunityIcons name="arrow-left" size={24} color="#1E293B" />
        </TouchableOpacity>
        
        <View style={styles.titleContainer}>
          <View style={styles.iconContainer}>
            <MaterialCommunityIcons
              name={getCategoryIcon(categoryId)}
              size={20}
              color={COLORS.white}
            />
          </View>
          <Text style={styles.title}>{getCategoryTitle(categoryId)}</Text>
        </View>
        
        <TouchableOpacity
          style={styles.lockButton}
          onPress={onLockToggle}
        >
          <MaterialCommunityIcons
            name={isLocked ? 'lock' : 'lock-open'}
            size={20}
            color={isLocked ? COLORS.primary : '#94A3B8'}
          />
        </TouchableOpacity>
      </View>
      
      <View style={styles.divider} />
      
      <View style={styles.subheader}>
        <Text style={styles.disclaimer}>
          AI-powered legal information assistant
        </Text>
        <View style={styles.statusContainer}>
          <View style={styles.statusDot} />
          <Text style={styles.statusText}>Online</Text>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: COLORS.white,
    ...SHADOWS.small,
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  backButton: {
    marginRight: 12,
  },
  titleContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconContainer: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: COLORS.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1E293B',
  },
  lockButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#F1F5F9',
    justifyContent: 'center',
    alignItems: 'center',
  },
  divider: {
    height: 1,
    backgroundColor: '#E2E8F0',
  },
  subheader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 8,
    backgroundColor: '#F8FAFC',
  },
  disclaimer: {
    fontSize: 13,
    color: '#64748B',
  },
  statusContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#10B981',
    marginRight: 6,
  },
  statusText: {
    fontSize: 13,
    color: '#10B981',
    fontWeight: '500',
  },
});

export default ChatHeader; 