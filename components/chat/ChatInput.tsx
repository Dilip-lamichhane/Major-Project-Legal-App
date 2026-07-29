import React, { useState, useRef, useEffect } from 'react';
import { 
  View, 
  TextInput, 
  TouchableOpacity, 
  StyleSheet, 
  ActivityIndicator, 
  Animated,
  Text,
  ScrollView,
  Keyboard
} from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { COLORS, SHADOWS } from '../../utils/theme';
import { useTheme } from '../../utils/ThemeContext';

interface ChatInputProps {
  onSendMessage: (text: string) => void;
  isLoading: boolean;
  categoryId: string;
  onOffTopic?: () => void;
}

// Sample quick suggestions based on category
const SUGGESTIONS = {
  property: [
    "What documents do I need for land registration?",
    "How to resolve property boundary disputes?"
  ],
  family: [
    "What are the divorce procedures in Nepal?",
    "How does child custody work in Nepal?"
  ],
  criminal: [
    "What are my rights if arrested?",
    "How does self-defense law work in Nepal?"
  ],
  employment: [
    "What compensation am I entitled to if wrongfully terminated?",
    "What are the working hour regulations?"
  ],
  business: [
    "How to register a company in Nepal?",
    "What taxes apply to small businesses?"
  ],
  civil: [
    "How to file a civil lawsuit?",
    "What are contract breach remedies?"
  ]
};

const ChatInput: React.FC<ChatInputProps> = ({
  onSendMessage,
  isLoading,
  categoryId,
  onOffTopic,
}) => {
  const { colors } = useTheme();
  const [message, setMessage] = useState('');
  const [isFocused, setIsFocused] = useState(false);
  const [showSuggestions, setShowSuggestions] = useState(true);
  
  const inputRef = useRef<TextInput>(null);
  const focusAnim = useRef(new Animated.Value(0)).current;
  
  useEffect(() => {
    Animated.timing(focusAnim, {
      toValue: isFocused ? 1 : 0,
      duration: 200,
      useNativeDriver: false,
    }).start();
  }, [isFocused]);
  
  // Hide suggestions when keyboard appears or when user has sent a message
  useEffect(() => {
    const keyboardDidShowListener = Keyboard.addListener(
      'keyboardDidShow',
      () => {
        setShowSuggestions(false);
      }
    );
    
    return () => {
      keyboardDidShowListener.remove();
    };
  }, []);

  const handleSend = () => {
    if (!message.trim()) return;
    
    // Check if message is related to the category
    // This is a simple simulation - in a real app, you would use NLP or AI
    const isOnTopic = simulateTopicCheck(message, categoryId);
    
    if (!isOnTopic && onOffTopic) {
      onOffTopic();
      return;
    }
    
    onSendMessage(message.trim());
    setMessage('');
    setShowSuggestions(false);
  };
  
  const handleSuggestionPress = (suggestion: string) => {
    onSendMessage(suggestion);
    setShowSuggestions(false);
  };
  
  // Simple simulation of topic checking
  const simulateTopicCheck = (text: string, category: string): boolean => {
    // In a real app, this would be a sophisticated NLP check
    // For this demo, we'll just assume everything is on topic
    return true;
  };

  const inputContainerStyle = {
    borderColor: focusAnim.interpolate({
      inputRange: [0, 1],
      outputRange: [colors.border, COLORS.primary]
    }),
    borderWidth: 1,
    backgroundColor: focusAnim.interpolate({
      inputRange: [0, 1],
      outputRange: [colors.surface2, colors.surface]
    })
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.surface, borderTopColor: colors.border }]}>
      {showSuggestions && SUGGESTIONS[categoryId] && (
        <ScrollView 
          horizontal 
          showsHorizontalScrollIndicator={false}
          style={styles.suggestionsContainer}
          contentContainerStyle={styles.suggestionsContent}
        >
          {SUGGESTIONS[categoryId].map((suggestion, index) => (
            <TouchableOpacity
              key={index}
              style={styles.suggestionChip}
              onPress={() => handleSuggestionPress(suggestion)}
              activeOpacity={0.7}
            >
              <Text style={styles.suggestionText} numberOfLines={1}>
                {suggestion}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      )}
    
      <Animated.View style={[styles.inputContainer, inputContainerStyle]}>
        <MaterialCommunityIcons 
          name="text-box-outline" 
          size={22} 
          color="#64748B" 
          style={styles.inputIcon}
        />
        
        <TextInput
          ref={inputRef}
          style={[styles.input, { color: colors.text }]}
          placeholder={`Ask about ${categoryId} law...`}
          placeholderTextColor={colors.placeholder}
          value={message}
          onChangeText={setMessage}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          multiline
          blurOnSubmit={false}
          maxLength={500}
        />
        
        <TouchableOpacity
          style={[
            styles.sendButton,
            (!message.trim() || isLoading) && styles.disabledButton
          ]}
          onPress={handleSend}
          disabled={!message.trim() || isLoading}
        >
          {isLoading ? (
            <ActivityIndicator size="small" color={COLORS.white} />
          ) : (
            <MaterialCommunityIcons name="send" size={20} color={COLORS.white} />
          )}
        </TouchableOpacity>
      </Animated.View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 12,
    borderTopWidth: 1,
  },
  suggestionsContainer: {
    marginBottom: 10,
  },
  suggestionsContent: {
    paddingHorizontal: 4,
  },
  suggestionChip: {
    backgroundColor: 'rgba(30, 58, 138, 0.08)',
    borderRadius: 16,
    paddingHorizontal: 12,
    paddingVertical: 8,
    marginRight: 8,
    maxWidth: 200,
    borderWidth: 1,
    borderColor: 'rgba(30, 58, 138, 0.15)',
  },
  suggestionText: {
    color: COLORS.primary,
    fontSize: 14,
    fontWeight: '500',
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 24,
    paddingLeft: 12,
    paddingRight: 6,
    paddingVertical: 6,
    ...SHADOWS.small,
  },
  inputIcon: {
    marginRight: 8,
  },
  input: {
    flex: 1,
    fontSize: 16,
    paddingVertical: 8,
    maxHeight: 120,
  },
  sendButton: {
    width: 40,
    height: 40,
    backgroundColor: COLORS.primary,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 8,
    ...SHADOWS.small,
  },
  disabledButton: {
    backgroundColor: '#94A3B8',
  },
});

export default ChatInput; 