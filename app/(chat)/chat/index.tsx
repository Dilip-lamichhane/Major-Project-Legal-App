import React, { useState, useRef, useCallback } from 'react';
import { View, Text, StyleSheet, FlatList, KeyboardAvoidingView, Platform, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { StatusBar } from 'expo-status-bar';
import AnimatedInput from '../../../components/ui/AnimatedInput';
import ChatMessage, { MessageData } from '../../../components/ui/ChatMessage';
import { COLORS } from '../../../utils/theme';

const SAMPLE_MESSAGES: MessageData[] = [
  {
    id: '1',
    text: 'Hello! How can I help with your legal questions today?',
    sender: 'assistant',
    timestamp: new Date(Date.now() - 3600000), // 1 hour ago
  },
  {
    id: '2',
    text: 'I have a question about my rental agreement. My landlord wants to increase the rent by 15% with only 2 weeks notice. Is this legal?',
    sender: 'user',
    timestamp: new Date(Date.now() - 3540000), // 59 minutes ago
    status: 'seen' as const,
  },
  {
    id: '3',
    text: "In most jurisdictions, rent increases must be given with proper notice, typically 30-90 days depending on your location. Additionally, there may be caps on how much rent can be increased annually. Could you share what city and state you're located in so I can provide more specific information?",
    sender: 'assistant',
    timestamp: new Date(Date.now() - 3480000), // 58 minutes ago
  },
];

export default function ChatScreen() {
  const [messages, setMessages] = useState<MessageData[]>(SAMPLE_MESSAGES);
  const [inputText, setInputText] = useState('');
  const flatListRef = useRef<FlatList>(null);
  const router = useRouter();

  const handleSend = useCallback((text: string) => {
    if (!text.trim()) return;
    
    // Add user message
    const userMessage: MessageData = {
      id: Date.now().toString(),
      text: text.trim(),
      sender: 'user',
      timestamp: new Date(),
      status: 'sending',
    };
    
    setMessages(prev => [...prev, userMessage]);
    setInputText('');
    
    // Scroll to bottom
    setTimeout(() => {
      flatListRef.current?.scrollToEnd({ animated: true });
    }, 100);
    
    // Simulate response
    setTimeout(() => {
      // Update status of user message to 'seen'
      setMessages(prev => 
        prev.map(msg => 
          msg.id === userMessage.id 
            ? { ...msg, status: 'sent' as const } 
            : msg
        )
      );
      
      setTimeout(() => {
        setMessages(prev => 
          prev.map(msg => 
            msg.id === userMessage.id 
              ? { ...msg, status: 'delivered' as const } 
              : msg
          )
        );
        
        setTimeout(() => {
          setMessages(prev => 
            prev.map(msg => 
              msg.id === userMessage.id 
                ? { ...msg, status: 'seen' as const } 
                : msg
            )
          );
          
          // Add assistant response
          const assistantMessage: MessageData = {
            id: (Date.now() + 1).toString(),
            text: "I'm analyzing your question about rental increases. Please note that rental laws vary significantly by location. I'll need more details to provide accurate information. This is for demonstration purposes only, and not actual legal advice.",
            sender: 'assistant',
            timestamp: new Date(),
          };
          
          setMessages(prev => [...prev, assistantMessage]);
          
          // Scroll to bottom again
          setTimeout(() => {
            flatListRef.current?.scrollToEnd({ animated: true });
          }, 100);
        }, 500);
      }, 500);
    }, 1000);
  }, []);

  const renderMessage = ({ item }: { item: MessageData }) => (
    <ChatMessage
      message={item}
      onLongPress={(message) => console.log('Long pressed message:', message.id)}
      key={item.id}
    />
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="dark" />
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <Ionicons name="chevron-back" size={24} color={COLORS.black} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Legal Assistant</Text>
        <TouchableOpacity style={styles.menuButton}>
          <Ionicons name="ellipsis-vertical" size={24} color={COLORS.black} />
        </TouchableOpacity>
      </View>
      
      <FlatList
        ref={flatListRef}
        data={messages}
        renderItem={renderMessage}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.messagesContainer}
        showsVerticalScrollIndicator={false}
        initialNumToRender={10}
        onLayout={() => flatListRef.current?.scrollToEnd({ animated: false })}
      />
      
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 90 : 0}
      >
        <View style={styles.inputContainer}>
          <AnimatedInput
            onSend={handleSend}
            placeholder="Type your message..."
            containerStyle={styles.inputInner}
          />
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  backButton: {
    padding: 4,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: COLORS.black,
  },
  menuButton: {
    padding: 4,
  },
  messagesContainer: {
    paddingTop: 10,
    paddingBottom: 10,
  },
  inputContainer: {
    borderTopWidth: 1,
    borderTopColor: '#f0f0f0',
    paddingVertical: 8,
    paddingHorizontal: 12,
    backgroundColor: '#fff',
  },
  inputInner: {
    marginVertical: 4,
  },
}); 