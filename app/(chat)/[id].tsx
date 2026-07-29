import React, { useState, useRef, useEffect, useCallback } from 'react';
import {
  View,
  FlatList,
  Text,
  StyleSheet,
  Alert,
  Animated,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  StatusBar as RNStatusBar,
} from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { useLocalSearchParams, Stack, useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { LinearGradient } from 'expo-linear-gradient';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useUser } from '@clerk/clerk-expo';
import ChatHeader from '../../components/chat/ChatHeader';
import ChatMessage from '../../components/chat/ChatMessage';
import ChatInput from '../../components/chat/ChatInput';
import LoadingAnimation from '../../components/ui/LoadingAnimation';
import { COLORS, SHADOWS, GRADIENTS } from '../../utils/theme';
import { useTheme } from '../../utils/ThemeContext';
import { ragChat, getWelcomeMessage } from '../../utils/ragChat';
import type { ChatMessage as RagMessage } from '../../utils/ragChat';
import {
  createSession,
  loadMessages,
  appendMessage,
  saveConsultation,
} from '../../utils/chatHistory';

interface Message {
  id: string;
  text: string;
  isUser: boolean;
  timestamp: string;
  lawReference?: string;
  followUpQuestions?: string[];
}

export default function ChatScreen() {
  const { id, sessionId: existingSessionId } = useLocalSearchParams();
  const router  = useRouter();
  const { colors } = useTheme();
  const { user } = useUser();
  const insets  = useSafeAreaInsets();

  const categoryId  = Array.isArray(id) ? id[0] : id || '';
  const resumeId    = Array.isArray(existingSessionId) ? existingSessionId[0] : existingSessionId;

  const [messages, setMessages]           = useState<Message[]>([]);
  const [isLoading, setIsLoading]         = useState(false);
  const [isCategoryLocked, setIsCategoryLocked] = useState(false);
  const [isSaved, setIsSaved]             = useState(false);
  const [sessionId, setSessionId]         = useState<string | null>(resumeId ?? null);

  const conversationHistory = useRef<RagMessage[]>([]);
  const listRef             = useRef<FlatList>(null);
  const headerShakeAnim     = useRef(new Animated.Value(0)).current;
  const fadeAnim            = useRef(new Animated.Value(0)).current;

  // ── Mount ────────────────────────────────────────────────────────────────
  useEffect(() => {
    Animated.timing(fadeAnim, { toValue: 1, duration: 400, useNativeDriver: true }).start();

    if (resumeId) {
      // Resume existing session — load messages from DB
      loadSessionMessages(resumeId);
    } else {
      // New session — show welcome message immediately
      setMessages([{ id: 'welcome', text: getWelcomeMessage(categoryId), isUser: false, timestamp: now() }]);
    }
  }, []);

  const loadSessionMessages = async (sid: string) => {
    try {
      const rows = await loadMessages(sid);
      if (rows.length === 0) {
        setMessages([{ id: 'welcome', text: getWelcomeMessage(categoryId), isUser: false, timestamp: now() }]);
        return;
      }
      const loaded: Message[] = rows.map(r => ({
        id:           String(r.id),
        text:         r.content,
        isUser:       r.role === 'user',
        timestamp:    new Date(r.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        lawReference: r.law_reference ?? undefined,
      }));
      // Rebuild LLM history from DB rows
      conversationHistory.current = rows
        .filter(r => r.role === 'user' || r.role === 'assistant')
        .map(r => ({ role: r.role, content: r.content }));
      setMessages(loaded);
    } catch {
      setMessages([{ id: 'welcome', text: getWelcomeMessage(categoryId), isUser: false, timestamp: now() }]);
    }
  };

  // ── Auto-scroll ──────────────────────────────────────────────────────────
  useEffect(() => {
    if (messages.length > 0) {
      setTimeout(() => listRef.current?.scrollToEnd({ animated: true }), 120);
    }
  }, [messages]);

  // ── Ensure session exists in DB (best-effort, never blocks chat) ─────────
  const ensureSession = useCallback(async (firstUserMessage: string): Promise<string> => {
    if (sessionId) return sessionId;
    if (!user?.id) return '';
    try {
      const title = firstUserMessage.slice(0, 60) + (firstUserMessage.length > 60 ? '…' : '');
      const sid = await createSession(user.id, categoryId, title);
      setSessionId(sid);
      return sid;
    } catch (e: any) {
      console.warn('[Chat] createSession failed (non-fatal):', e?.message);
      return '';
    }
  }, [sessionId, user?.id, categoryId]);

  // ── Send message ──────────────────────────────────────────────────────────
  const handleSendMessage = async (text: string) => {
    const userMsg: Message = { id: Date.now().toString(), text, isUser: true, timestamp: now() };
    setMessages(prev => [...prev, userMsg]);
    setIsLoading(true);

    conversationHistory.current.push({ role: 'user', content: text });

    try {
      // DB persistence is fire-and-forget — never let it block or throw
      const sidPromise = ensureSession(text);

      // Run RAG and DB persist in parallel
      const result = await ragChat(conversationHistory.current, text);
      conversationHistory.current.push({ role: 'assistant', content: result.answer });

      const topSource  = result.sources[0];
      const lawRef = topSource
        ? `${topSource.articleRef} — ${topSource.rightName}${topSource.laws.length ? ` | ${topSource.laws.slice(0, 2).join(', ')}` : ''}`
        : undefined;

      // Persist messages after RAG (non-blocking)
      sidPromise.then(sid => {
        if (!sid) return;
        appendMessage(sid, 'user', text).catch(() => {});
        appendMessage(sid, 'assistant', result.answer, lawRef).catch(() => {});
      }).catch(() => {});

      const aiMsg: Message = {
        id:               (Date.now() + 1).toString(),
        text:             result.answer,
        isUser:           false,
        timestamp:        now(),
        lawReference:     lawRef,
        followUpQuestions: result.followUpQuestions,
      };
      setMessages(prev => [...prev, aiMsg]);
    } catch (err: any) {
      console.error('[Chat] handleSendMessage error:', err?.message, err);
      const msg = err?.message || '';
      const friendly = msg.includes('timed out')
        ? 'The AI is taking too long to respond. Please try again in a moment.'
        : msg.includes('Embedding')
        ? `Embedding error: ${msg}`
        : msg.includes('Vector search')
        ? `Search error: ${msg}`
        : `Error: ${msg || 'Unknown error'}`;
      Alert.alert('Error', friendly, [{ text: 'OK' }]);
    } finally {
      setIsLoading(false);
    }
  };

  // ── Save / bookmark ───────────────────────────────────────────────────────
  const handleSave = async () => {
    if (isSaved) {
      Alert.alert('Already Saved', 'This consultation is already in your saved list.');
      return;
    }
    if (!user?.id || !sessionId) {
      Alert.alert('Sign in required', 'Please sign in to save consultations.');
      return;
    }
    try {
      const userMessages = messages.filter(m => m.isUser);
      const title   = userMessages[0]?.text.slice(0, 60) || `${categoryId} Law Consultation`;
      const summary = messages.filter(m => !m.isUser).slice(1, 2)[0]?.text.slice(0, 120) || '';
      await saveConsultation(user.id, sessionId, title, categoryId, summary);
      setIsSaved(true);
      Alert.alert('Saved ✓', 'Added to your saved consultations.', [{ text: 'OK' }]);
    } catch {
      Alert.alert('Error', 'Could not save. Please try again.');
    }
  };

  const handleOffTopic = () => {
    Animated.sequence([
      Animated.timing(headerShakeAnim, { toValue: -8, duration: 80, useNativeDriver: true }),
      Animated.timing(headerShakeAnim, { toValue:  8, duration: 80, useNativeDriver: true }),
      Animated.timing(headerShakeAnim, { toValue: -6, duration: 80, useNativeDriver: true }),
      Animated.timing(headerShakeAnim, { toValue:  6, duration: 80, useNativeDriver: true }),
      Animated.timing(headerShakeAnim, { toValue:  0, duration: 80, useNativeDriver: true }),
    ]).start();
    Alert.alert('Off-topic', "I'm specialised in Nepal civil rights law. Please ask something within that scope.", [{ text: 'Got it' }]);
  };

  // ── Bottom padding for save FAB ───────────────────────────────────────────
  const fabBottom = insets.bottom + 72; // sits just above the input bar

  return (
    <View style={[styles.root, { backgroundColor: colors.bg }]}>
      <StatusBar style="auto" />
      <Stack.Screen options={{ headerShown: false }} />

      {/* Header with shake animation */}
      <Animated.View style={{ transform: [{ translateX: headerShakeAnim }] }}>
        <ChatHeader
          categoryId={categoryId}
          isLocked={isCategoryLocked}
          onLockToggle={() => setIsCategoryLocked(v => !v)}
          onBackPress={() => router.back()}
        />
      </Animated.View>

      {/* KeyboardAvoidingView wraps everything below the header */}
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 0}
      >
        {/* Message list */}
        <Animated.View style={[styles.flex, { opacity: fadeAnim }]}>
          <FlatList
            ref={listRef}
            data={messages}
            keyExtractor={item => item.id}
            renderItem={({ item }) => (
              <View>
                <ChatMessage
                  message={item.text}
                  isUser={item.isUser}
                  timestamp={item.timestamp}
                  lawReference={item.lawReference}
                />
                {!item.isUser && item.followUpQuestions && item.followUpQuestions.length > 0 && (
                  <View style={styles.followUpContainer}>
                    {item.followUpQuestions.map((q: string, i: number) => (
                      <TouchableOpacity
                        key={i}
                        style={styles.followUpChip}
                        onPress={() => handleSendMessage(q)}
                        activeOpacity={0.7}
                      >
                        <Text style={styles.followUpText}>{q}</Text>
                      </TouchableOpacity>
                    ))}
                  </View>
                )}
              </View>
            )}
            contentContainerStyle={styles.messageList}
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps="handled"
          />

          {isLoading && (
            <View style={styles.loadingRow}>
              <LoadingAnimation size="small" />
            </View>
          )}
        </Animated.View>

        {/* Input — always at bottom of KAV */}
        <ChatInput
          onSendMessage={handleSendMessage}
          isLoading={isLoading}
          categoryId={categoryId}
          onOffTopic={isCategoryLocked ? handleOffTopic : undefined}
        />
      </KeyboardAvoidingView>

      {/* Floating save / bookmark button */}
      {messages.length > 1 && (
        <TouchableOpacity
          style={[styles.fab, { bottom: fabBottom }]}
          onPress={handleSave}
          activeOpacity={0.85}
        >
          <LinearGradient
            colors={isSaved ? ['#059669', '#10B981'] : (GRADIENTS.primary as any)}
            style={styles.fabGradient}
          >
            <MaterialCommunityIcons
              name={isSaved ? 'bookmark-check' : 'bookmark-outline'}
              size={22}
              color="#fff"
            />
          </LinearGradient>
        </TouchableOpacity>
      )}
    </View>
  );
}

function now() {
  return new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

const styles = StyleSheet.create({
  root:    { flex: 1 },
  flex:    { flex: 1 },
  messageList: { padding: 16, paddingBottom: 16 },
  loadingRow: {
    paddingHorizontal: 16,
    paddingBottom: 8,
  },
  followUpContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 52,
    paddingBottom: 8,
    gap: 6,
  },
  followUpChip: {
    backgroundColor: 'rgba(30,58,138,0.08)',
    borderRadius: 14,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderWidth: 1,
    borderColor: 'rgba(30,58,138,0.2)',
  },
  followUpText: {
    color: COLORS.primary,
    fontSize: 13,
    fontWeight: '500',
  },
  fab: {
    position: 'absolute',
    right: 16,
    ...SHADOWS.medium,
  },
  fabGradient: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
