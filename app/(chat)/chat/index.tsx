import React, { useState, useRef, useCallback, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  KeyboardAvoidingView,
  Platform,
  TouchableOpacity,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { StatusBar } from 'expo-status-bar';
import { useUser } from '@clerk/clerk-expo';
import AnimatedInput from '../../../components/ui/AnimatedInput';
import ChatMessage, { MessageData } from '../../../components/ui/ChatMessage';
import { COLORS } from '../../../utils/theme';
import { ragChat, getWelcomeMessage } from '../../../utils/ragChat';
import type { ChatMessage as RagMessage } from '../../../utils/ragChat';
import { createSession, appendMessage } from '../../../utils/chatHistory';

export default function ChatScreen() {
  const router = useRouter();
  const { user } = useUser();

  const [messages, setMessages] = useState<MessageData[]>([
    {
      id: 'welcome',
      text: getWelcomeMessage(),
      sender: 'assistant',
      timestamp: new Date(),
    },
  ]);
  const [isLoading, setIsLoading] = useState(false);

  const flatListRef         = useRef<FlatList>(null);
  const conversationHistory = useRef<RagMessage[]>([]);
  const sessionIdRef        = useRef<string | null>(null);

  const scrollToBottom = () => {
    setTimeout(() => flatListRef.current?.scrollToEnd({ animated: true }), 100);
  };

  const ensureSession = useCallback(async (firstMessage: string): Promise<string> => {
    if (sessionIdRef.current) return sessionIdRef.current;
    if (!user?.id) return '';
    try {
      const title = firstMessage.slice(0, 60);
      const sid = await createSession(user.id, 'general', title);
      sessionIdRef.current = sid;
      return sid;
    } catch (e: any) {
      console.warn('[Chat] createSession failed (non-fatal):', e?.message);
      return '';
    }
  }, [user?.id]);

  const handleSend = useCallback(async (text: string) => {
    if (!text.trim()) return;

    const userMessage: MessageData = {
      id: Date.now().toString(),
      text: text.trim(),
      sender: 'user',
      timestamp: new Date(),
      status: 'sending',
    };

    setMessages(prev => [...prev, userMessage]);
    setIsLoading(true);
    scrollToBottom();

    setMessages(prev =>
      prev.map(m => (m.id === userMessage.id ? { ...m, status: 'sent' as const } : m)),
    );

    conversationHistory.current.push({ role: 'user', content: text.trim() });

    try {
      // DB persistence is fire-and-forget
      const sidPromise = ensureSession(text.trim());

      const result = await ragChat(conversationHistory.current, text.trim());
      conversationHistory.current.push({ role: 'assistant', content: result.answer });

      setMessages(prev =>
        prev.map(m => (m.id === userMessage.id ? { ...m, status: 'seen' as const } : m)),
      );

      sidPromise.then(sid => {
        if (!sid) return;
        appendMessage(sid, 'user', text.trim()).catch(() => {});
        appendMessage(sid, 'assistant', result.answer).catch(() => {});
      }).catch(() => {});

      const assistantMessage: MessageData = {
        id: (Date.now() + 1).toString(),
        text: result.answer,
        sender: 'assistant',
        timestamp: new Date(),
      };
      setMessages(prev => [...prev, assistantMessage]);
      scrollToBottom();

      if (result.followUpQuestions.length > 0) {
        const followUpMsg: MessageData = {
          id: (Date.now() + 2).toString(),
          text:
            'To give you more specific guidance, could you also tell me:\n• ' +
            result.followUpQuestions.join('\n• '),
          sender: 'assistant',
          timestamp: new Date(),
        };
        setTimeout(() => {
          setMessages(prev => [...prev, followUpMsg]);
          scrollToBottom();
        }, 800);
      }
    } catch {
      const errMsg: MessageData = {
        id: (Date.now() + 1).toString(),
        text: "I'm sorry, I couldn't retrieve an answer right now. Please check your internet connection and try again.",
        sender: 'assistant',
        timestamp: new Date(),
      };
      setMessages(prev => [...prev, errMsg]);
      scrollToBottom();
    } finally {
      setIsLoading(false);
    }
  }, [ensureSession]);

  const renderMessage = ({ item }: { item: MessageData }) => (
    <ChatMessage
      message={item}
      onLongPress={msg => console.log('Long pressed:', msg.id)}
      key={item.id}
    />
  );

  return (
    <View style={styles.root}>
      <StatusBar style="dark" />

      {/* Fixed header — outside KAV so it never moves */}
      <SafeAreaView edges={['top']} style={styles.headerSafe}>
        <View style={styles.header}>
          <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
            <Ionicons name="chevron-back" size={24} color={COLORS.black} />
          </TouchableOpacity>
          <View style={styles.headerTitleContainer}>
            <Text style={styles.headerTitle} numberOfLines={1}>Nyaya Legal Assistant</Text>
            <View style={styles.onlineRow}>
              <View style={styles.onlineDot} />
              <Text style={styles.onlineText}>Nepal Civil Rights AI</Text>
            </View>
          </View>
          <View style={styles.headerSpacer} />
        </View>
      </SafeAreaView>

      {/* KAV only wraps the message list + input */}
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={0}
      >
        <FlatList
          ref={flatListRef}
          data={messages}
          renderItem={renderMessage}
          keyExtractor={item => item.id}
          contentContainerStyle={styles.messagesContainer}
          showsVerticalScrollIndicator={false}
          initialNumToRender={10}
          keyboardShouldPersistTaps="handled"
          onLayout={() => flatListRef.current?.scrollToEnd({ animated: false })}
        />

        {isLoading && (
          <View style={styles.typingRow}>
            <View style={styles.typingDot} />
            <View style={[styles.typingDot, { marginHorizontal: 3 }]} />
            <View style={styles.typingDot} />
          </View>
        )}

        <SafeAreaView edges={['bottom']} style={styles.inputSafe}>
          <View style={styles.inputContainer}>
            <AnimatedInput
              onSend={handleSend}
              placeholder="Ask about your civil rights in Nepal…"
              containerStyle={styles.inputInner}
            />
          </View>
        </SafeAreaView>
      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: '#fff' },
  flex: { flex: 1 },

  headerSafe: { backgroundColor: '#fff' },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  backButton:           { padding: 6, marginRight: 4 },
  headerTitleContainer: { flex: 1, alignItems: 'center' },
  headerSpacer:         { width: 36 },
  headerTitle:          { fontSize: 16, fontWeight: '600', color: COLORS.black },
  onlineRow:            { flexDirection: 'row', alignItems: 'center', marginTop: 2 },
  onlineDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#10B981',
    marginRight: 4,
  },
  onlineText: { fontSize: 11, color: '#10B981', fontWeight: '500' },

  messagesContainer: { paddingTop: 8, paddingBottom: 8 },
  typingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 6,
  },
  typingDot: {
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: '#94A3B8',
  },

  inputSafe:      { backgroundColor: '#fff' },
  inputContainer: {
    borderTopWidth: 1,
    borderTopColor: '#f0f0f0',
    paddingVertical: 8,
    paddingHorizontal: 12,
    backgroundColor: '#fff',
  },
  inputInner: { marginVertical: 4 },
});
