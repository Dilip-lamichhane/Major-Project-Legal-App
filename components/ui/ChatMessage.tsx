import React from 'react';
import { View, Text, StyleSheet, ActivityIndicator } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { format } from 'date-fns';
import { COLORS } from '../../utils/theme';

export type MessageType = {
  id: string;
  text: string;
  sender: 'user' | 'assistant';
  timestamp: Date;
  status?: 'sending' | 'sent' | 'delivered' | 'seen' | 'error';
};

// Alias so callers can use either name
export type MessageData = MessageType;

interface ChatMessageProps {
  message: MessageType;
  isLastMessage?: boolean;
  onLongPress?: (message: MessageType) => void;
}

const ChatMessage: React.FC<ChatMessageProps> = ({
  message,
  isLastMessage = false,
  onLongPress,
}) => {
  const isUser = message.sender === 'user';
  
  const renderMessageStatus = () => {
    if (!isUser) return null;
    
    switch (message.status) {
      case 'sending':
        return <ActivityIndicator size="small" color="#999" />;
      case 'sent':
        return <Ionicons name="checkmark" size={16} color="#999" />;
      case 'delivered':
        return <Ionicons name="checkmark-done" size={16} color="#999" />;
      case 'seen':
        return <Ionicons name="checkmark-done" size={16} color={COLORS.primary} />;
      case 'error':
        return <Ionicons name="alert-circle" size={16} color="#D32F2F" />;
      default:
        return null;
    }
  };

  return (
    <View style={[
      styles.container,
      isUser ? styles.userContainer : styles.assistantContainer,
    ]}
      onStartShouldSetResponder={() => false}
    >
      <View style={[
        styles.bubble,
        isUser ? styles.userBubble : styles.assistantBubble,
      ]}>
        <Text style={[
          styles.messageText,
          isUser ? styles.userText : styles.assistantText,
        ]}>
          {message.text}
        </Text>
      </View>
      
      <View style={styles.metadataContainer}>
        <Text style={styles.timestamp}>
          {format(message.timestamp, 'h:mm a')}
        </Text>
        
        {renderMessageStatus()}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginVertical: 4,
    maxWidth: '80%',
  },
  userContainer: {
    alignSelf: 'flex-end',
    marginRight: 12,
  },
  assistantContainer: {
    alignSelf: 'flex-start',
    marginLeft: 12,
  },
  bubble: {
    borderRadius: 18,
    paddingHorizontal: 14,
    paddingVertical: 10,
    marginBottom: 4,
  },
  userBubble: {
    backgroundColor: COLORS.primary,
  },
  assistantBubble: {
    backgroundColor: '#F5F5F5',
  },
  messageText: {
    fontSize: 16,
    lineHeight: 22,
  },
  userText: {
    color: '#FFFFFF',
  },
  assistantText: {
    color: '#212121',
  },
  metadataContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
    marginRight: 4,
  },
  timestamp: {
    fontSize: 12,
    color: '#999',
    marginRight: 4,
  },
});

export default ChatMessage; 