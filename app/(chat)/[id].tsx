import React, { useState, useRef, useEffect } from 'react';
import { 
  View, 
  FlatList, 
  Text, 
  StyleSheet, 
  Alert, 
  SafeAreaView, 
  Animated, 
  Image, 
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform
} from 'react-native';
import { useLocalSearchParams, Stack, useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { LinearGradient } from 'expo-linear-gradient';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import ChatHeader from '../../components/chat/ChatHeader';
import ChatMessage from '../../components/chat/ChatMessage';
import ChatInput from '../../components/chat/ChatInput';
import LoadingAnimation from '../../components/ui/LoadingAnimation';
import { COLORS, SHADOWS, GRADIENTS } from '../../utils/theme';

// Sample legal references
const legalReferences = {
  property: [
    { citation: "Land Act, 2021, Section 23", description: "Land ownership rights" },
    { citation: "Property Registration Act, 2019, Section 5-7", description: "Property registration procedures" }
  ],
  family: [
    { citation: "Marriage Act, 2017, Section 12", description: "Divorce procedures and alimony" },
    { citation: "Child Rights Act, 2018, Section 31", description: "Child custody rights" }
  ],
  criminal: [
    { citation: "Criminal Code, 2017, Section 45", description: "Self-defense provisions" },
    { citation: "Criminal Procedure Code, 2017, Section 23", description: "Rights of the accused" }
  ],
  employment: [
    { citation: "Labor Act, 2017, Section 67", description: "Termination of employment" },
    { citation: "Employment Regulations, 2018, Rule 24", description: "Working hours and overtime" }
  ],
  business: [
    { citation: "Companies Act, 2006, Section 12", description: "Company registration requirements" },
    { citation: "Commercial Code, 2017, Section 53", description: "Business contracts enforcement" }
  ],
  civil: [
    { citation: "Civil Code, 2017, Section 237", description: "Breach of contract remedies" },
    { citation: "Civil Procedure Rules, 2018, Rule 45", description: "Filing civil complaints" }
  ]
};

// Category specific imagery for empty state
const categoryImages = {
  property: require('../../assets/images/icon.png'),
  family: require('../../assets/images/icon.png'),
  criminal: require('../../assets/images/icon.png'),
  employment: require('../../assets/images/icon.png'),
  business: require('../../assets/images/icon.png'),
  civil: require('../../assets/images/icon.png')
};

export default function ChatScreen() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const categoryId = Array.isArray(id) ? id[0] : id || '';
  const formattedCategory = categoryId.charAt(0).toUpperCase() + categoryId.slice(1);
  
  const [messages, setMessages] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isCategoryLocked, setIsCategoryLocked] = useState(true);
  
  const listRef = useRef(null);
  const headerShakeAnim = useRef(new Animated.Value(0)).current;
  const fadeAnim = useRef(new Animated.Value(0)).current;
  
  // Add welcome message on component mount
  useEffect(() => {
    // Fade in animation for content
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 500,
      useNativeDriver: true
    }).start();
    
    // Add welcome message with slight delay
    setTimeout(() => {
      const welcomeMessage = {
        id: 'welcome',
        text: `Welcome to Nepal Legal Adviser. I'm your AI legal assistant for ${formattedCategory} Law. How can I help you today?`,
        isUser: false,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };
      setMessages([welcomeMessage]);
    }, 500);
  }, []);
  
  // Always scroll to bottom when new messages are added
  useEffect(() => {
    if (messages.length > 0 && listRef.current) {
      setTimeout(() => {
        listRef.current?.scrollToEnd({ animated: true });
      }, 100);
    }
  }, [messages]);
  
  // Handle sending a new message
  const handleSendMessage = async (text) => {
    const userMessageId = Date.now().toString();
    const userMessage = {
      id: userMessageId,
      text,
      isUser: true,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };
    
    setMessages(prev => [...prev, userMessage]);
    setIsLoading(true);
    
    try {
      // Simulate API response with delay
      setTimeout(() => {
        // Get random legal reference for the category
        const references = legalReferences[categoryId] || [];
        const randomRefIndex = Math.floor(Math.random() * references.length);
        const reference = references.length > 0 ? references[randomRefIndex] : null;
        
        setMessages(prev => [
          ...prev, 
          {
            id: Date.now().toString(),
            text: `Here is some information about ${formattedCategory} law in Nepal. This is just a placeholder response. In a real app, this would connect to a legal AI trained on Nepali law.`,
            isUser: false,
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            lawReference: reference ? `${reference.citation} - ${reference.description}` : undefined
          }
        ]);
        setIsLoading(false);
      }, 1500);
    } catch (error) {
      Alert.alert("Error", "Failed to get response. Please try again.");
      setIsLoading(false);
    }
  };
  
  // Handle off-topic messages
  const handleOffTopic = () => {
    // Use React Native's Animated API for shake animation
    Animated.sequence([
      Animated.timing(headerShakeAnim, { toValue: -10, duration: 100, useNativeDriver: true }),
      Animated.timing(headerShakeAnim, { toValue: 10, duration: 100, useNativeDriver: true }),
      Animated.timing(headerShakeAnim, { toValue: -10, duration: 100, useNativeDriver: true }),
      Animated.timing(headerShakeAnim, { toValue: 10, duration: 100, useNativeDriver: true }),
      Animated.timing(headerShakeAnim, { toValue: -5, duration: 100, useNativeDriver: true }),
      Animated.timing(headerShakeAnim, { toValue: 5, duration: 100, useNativeDriver: true }),
      Animated.timing(headerShakeAnim, { toValue: 0, duration: 100, useNativeDriver: true }),
    ]).start();
    
    Alert.alert(
      "Off-topic Question",
      `Please stay within ${formattedCategory} laws. Your question appears to be outside this category.`,
      [{ text: "Okay", style: "default" }]
    );
  };

  // Save the current consultation
  const handleSave = () => {
    Alert.alert(
      "Consultation Saved",
      "This consultation has been saved to your account.",
      [{ text: "OK", style: "default" }]
    );
  };
  
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="dark" />
      <Stack.Screen 
        options={{
          headerShown: false,
        }}
      />
      
      <Animated.View style={{ transform: [{ translateX: headerShakeAnim }] }}>
        <ChatHeader 
          categoryId={categoryId} 
          isLocked={isCategoryLocked}
          onLockToggle={() => setIsCategoryLocked(!isCategoryLocked)}
          onBackPress={() => router.back()}
        />
      </Animated.View>
      
      <KeyboardAvoidingView 
        style={styles.keyboardAvoidingContainer}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 90 : 0}
      >
        <Animated.View 
          style={[styles.content, { opacity: fadeAnim }]}
        >
          {messages.length === 0 ? (
            <View style={styles.emptyContainer}>
              <Image 
                source={categoryImages[categoryId]} 
                style={styles.emptyImage}
                resizeMode="contain"
              />
              <Text style={styles.emptyTitle}>
                Ask about {formattedCategory} Law
              </Text>
              <Text style={styles.emptyText}>
                Get AI-powered information about Nepali {formattedCategory.toLowerCase()} laws and regulations
              </Text>
            </View>
          ) : (
            <FlatList
              ref={listRef}
              data={messages}
              keyExtractor={(item) => item.id}
              renderItem={({ item }) => (
                <ChatMessage
                  message={item.text}
                  isUser={item.isUser}
                  timestamp={item.timestamp}
                  lawReference={item.lawReference}
                />
              )}
              contentContainerStyle={styles.messageList}
              showsVerticalScrollIndicator={false}
            />
          )}
          
          {isLoading && (
            <View style={styles.loadingContainer}>
              <LoadingAnimation size="small" />
            </View>
          )}
        </Animated.View>
        
        <ChatInput 
          onSendMessage={handleSendMessage}
          isLoading={isLoading}
          categoryId={categoryId}
          onOffTopic={isCategoryLocked ? handleOffTopic : undefined}
        />
      </KeyboardAvoidingView>
      
      {messages.length > 1 && (
        <TouchableOpacity 
          style={styles.saveButton}
          onPress={handleSave}
          activeOpacity={0.8}
        >
          <LinearGradient
            colors={GRADIENTS.primary}
            style={styles.saveButtonGradient}
          >
            <MaterialCommunityIcons name="bookmark-outline" size={24} color="#FFFFFF" />
          </LinearGradient>
        </TouchableOpacity>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  keyboardAvoidingContainer: {
    flex: 1,
  },
  content: {
    flex: 1,
    position: 'relative',
  },
  messageList: {
    padding: 16,
    paddingBottom: 80, // Extra padding at bottom for floating button
  },
  loadingContainer: {
    position: 'absolute',
    bottom: 16,
    left: 16,
    backgroundColor: COLORS.white,
    borderRadius: 20,
    padding: 10,
    ...SHADOWS.small,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  emptyImage: {
    width: 100,
    height: 100,
    marginBottom: 24,
    opacity: 0.8,
  },
  emptyTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: COLORS.primary,
    marginBottom: 12,
  },
  emptyText: {
    textAlign: 'center',
    fontSize: 16,
    color: '#64748B',
    maxWidth: '80%',
  },
  saveButton: {
    position: 'absolute',
    bottom: 80,
    right: 16,
    ...SHADOWS.medium,
  },
  saveButtonGradient: {
    width: 56,
    height: 56,
    borderRadius: 28,
    justifyContent: 'center',
    alignItems: 'center',
  },
}); 