import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, Animated, Easing } from 'react-native';
import { COLORS } from '../../utils/theme';

interface MessageBubbleProps {
  message: string;
  isUser: boolean;
  timestamp?: string;
  status?: 'sent' | 'delivered' | 'read' | 'error';
  showAvatar?: boolean;
}

export default function MessageBubble({
  message,
  isUser,
  timestamp,
  status = 'sent',
  showAvatar = true,
}: MessageBubbleProps) {
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const translateY = useRef(new Animated.Value(20)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 300,
        easing: Easing.out(Easing.ease),
        useNativeDriver: true,
      }),
      Animated.timing(translateY, {
        toValue: 0,
        duration: 300,
        easing: Easing.out(Easing.back(1.5)),
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  const renderStatus = () => {
    if (!isUser) return null;
    
    let statusIcon = '✓';
    let statusColor = COLORS.gray;
    
    switch (status) {
      case 'delivered':
        statusIcon = '✓✓';
        break;
      case 'read':
        statusIcon = '✓✓';
        statusColor = COLORS.primary;
        break;
      case 'error':
        statusIcon = '!';
        statusColor = 'red';
        break;
    }
    
    return (
      <Text style={[styles.status, { color: statusColor }]}>
        {statusIcon}
      </Text>
    );
  };

  return (
    <Animated.View
      style={[
        styles.container,
        isUser ? styles.userContainer : styles.botContainer,
        { opacity: fadeAnim, transform: [{ translateY }] }
      ]}
    >
      {!isUser && showAvatar && (
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>AI</Text>
        </View>
      )}
      
      <View style={[
        styles.bubble,
        isUser ? styles.userBubble : styles.botBubble,
      ]}>
        <Text style={[
          styles.message,
          isUser ? styles.userMessage : styles.botMessage
        ]}>
          {message}
        </Text>
        
        <View style={styles.metaContainer}>
          {timestamp && (
            <Text style={styles.timestamp}>
              {timestamp}
            </Text>
          )}
          {renderStatus()}
        </View>
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginVertical: 5,
    paddingHorizontal: 15,
    flexDirection: 'row',
    alignItems: 'flex-end',
  },
  userContainer: {
    justifyContent: 'flex-end',
  },
  botContainer: {
    justifyContent: 'flex-start',
  },
  bubble: {
    maxWidth: '80%',
    paddingHorizontal: 15,
    paddingVertical: 10,
    borderRadius: 20,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.2,
    shadowRadius: 1.5,
    elevation: 2,
  },
  userBubble: {
    backgroundColor: COLORS.primary,
    borderBottomRightRadius: 5,
  },
  botBubble: {
    backgroundColor: 'white',
    borderBottomLeftRadius: 5,
  },
  message: {
    fontSize: 16,
    lineHeight: 22,
  },
  userMessage: {
    color: 'white',
  },
  botMessage: {
    color: 'black',
  },
  metaContainer: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    alignItems: 'center',
    marginTop: 5,
  },
  timestamp: {
    fontSize: 11,
    color: 'rgba(0,0,0,0.5)',
    marginRight: 5,
  },
  status: {
    fontSize: 12,
  },
  avatar: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: COLORS.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 8,
  },
  avatarText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 13,
  }
}); 