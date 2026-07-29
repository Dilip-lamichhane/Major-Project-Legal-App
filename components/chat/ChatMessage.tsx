import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Linking } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { COLORS, SHADOWS, GRADIENTS } from '../../utils/theme';
import { useTheme } from '../../utils/ThemeContext';

interface ChatMessageProps {
  message: string;
  isUser: boolean;
  timestamp: string;
  lawReference?: string;
}

const ChatMessage: React.FC<ChatMessageProps> = ({
  message,
  isUser,
  timestamp,
  lawReference,
}) => {
  const { colors } = useTheme();
  const handleReferencePress = () => {
    // In a real app, you might open a detail view of the law reference
    if (lawReference) {
      // This is a placeholder for demonstration
      alert(`You tapped on: ${lawReference}`);
    }
  };

  return (
    <View style={[
      styles.container,
      isUser ? styles.userMessageContainer : styles.aiMessageContainer
    ]}>
      {!isUser && (
        <View style={styles.avatarContainer}>
          <LinearGradient
            colors={['#1E3A8A', '#2563EB']}
            style={styles.avatarGradient}
          >
            <MaterialCommunityIcons name="robot" size={20} color={COLORS.white} />
          </LinearGradient>
        </View>
      )}
      
      {isUser ? (
        <LinearGradient
          colors={GRADIENTS.primary}
          style={[styles.messageContainer, styles.userMessage]}
        >
          <Text style={[styles.messageText, styles.userMessageText]}>
            {message}
          </Text>
          <Text style={styles.userTimestamp}>{timestamp}</Text>
        </LinearGradient>
      ) : (
        <View style={[styles.messageContainer, styles.aiMessage, { backgroundColor: colors.surface }]}>
          <Text style={[styles.messageText, { color: colors.text }]}>
            {message}
          </Text>
          
          {lawReference && (
            <TouchableOpacity 
              style={styles.referenceContainer}
              onPress={handleReferencePress}
              activeOpacity={0.7}
            >
              <MaterialCommunityIcons 
                name="file-document-outline" 
                size={16} 
                color={COLORS.primary} 
              />
              <Text style={styles.referenceText}>{lawReference}</Text>
              <MaterialCommunityIcons 
                name="chevron-right" 
                size={14} 
                color={COLORS.primary} 
                style={styles.referenceIcon}
              />
            </TouchableOpacity>
          )}
          
          <Text style={[styles.timestamp, { color: colors.textMuted }]}>{timestamp}</Text>
        </View>
      )}
      
      {isUser && (
        <View style={styles.avatarContainer}>
          <LinearGradient
            colors={['#1E3A8A', '#2563EB']}
            style={styles.avatarGradient}
          >
            <MaterialCommunityIcons name="account" size={20} color={COLORS.white} />
          </LinearGradient>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    marginBottom: 20,
    alignItems: 'flex-start',
  },
  userMessageContainer: {
    justifyContent: 'flex-end',
  },
  aiMessageContainer: {
    justifyContent: 'flex-start',
  },
  avatarContainer: {
    marginHorizontal: 8,
    ...SHADOWS.small,
  },
  avatarGradient: {
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
  },
  messageContainer: {
    maxWidth: '75%',
    padding: 14,
    borderRadius: 18,
    ...SHADOWS.small,
  },
  userMessage: {
    borderBottomRightRadius: 4,
  },
  aiMessage: {
    borderBottomLeftRadius: 4,
  },
  messageText: {
    fontSize: 15,
    lineHeight: 22,
  },
  userMessageText: {
    color: COLORS.white,
    fontWeight: '500',
  },
  aiMessageText: {},
  timestamp: {
    fontSize: 12,
    marginTop: 6,
    alignSelf: 'flex-end',
  },
  userTimestamp: {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.8)',
    marginTop: 6,
    alignSelf: 'flex-end',
  },
  referenceContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(30, 58, 138, 0.08)',
    padding: 10,
    borderRadius: 10,
    marginTop: 10,
    borderWidth: 1,
    borderColor: 'rgba(30, 58, 138, 0.15)',
  },
  referenceText: {
    fontSize: 13,
    color: COLORS.primary,
    marginLeft: 8,
    flex: 1,
    fontWeight: '500',
  },
  referenceIcon: {
    marginLeft: 4,
  },
});

export default ChatMessage; 