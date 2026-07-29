/**
 * RAG Chat pipeline — Nepal Legal Assistant "Nyaya"
 *
 * Flow:
 *  1. Detect intent (greeting / clarification / legal question / out-of-scope)
 *  2. Embed query → openai/text-embedding-3-small (768-dim)
 *  3. Vector search → Supabase match_legal_documents()
 *  4. Build a tight, intent-aware prompt
 *  5. Complete → google/gemma-4-26b-a4b-it:free (with fallbacks)
 */

import { supabase } from './supabase';

// Loaded from EXPO_PUBLIC_OPENROUTER_API_KEY in .env (never committed)
const OPENROUTER_KEY =
  process.env.EXPO_PUBLIC_OPENROUTER_API_KEY ||
  process.env.OPENROUTER_API_KEY ||
  '';

const EMBEDDING_MODEL = 'openai/text-embedding-3-small';
const CHAT_MODELS = [
  'google/gemma-4-26b-a4b-it:free',
  'meta-llama/llama-3.3-70b-instruct:free',
  'mistralai/mistral-7b-instruct:free',
];

const OPENROUTER_BASE = 'https://openrouter.ai/api/v1';

// ── Types ─────────────────────────────────────────────────────────────────────

export interface ChatMessage {
  role: 'user' | 'assistant' | 'system';
  content: string;
}

export interface RagResult {
  answer: string;
  sources: SourceRef[];
  followUpQuestions: string[];
}

export interface SourceRef {
  entryId:    string;
  rightName:  string;
  articleRef: string;
  laws:       string[];
  similarity: number;
}

// ── Intent detection ──────────────────────────────────────────────────────────

type Intent =
  | 'greeting'       // "hi", "hello", "namaste"
  | 'thanks'         // "thank you", "thanks"
  | 'clarification'  // short follow-up answer to a previous question
  | 'legal'          // the main case — a legal question or situation
  | 'out_of_scope';  // clearly unrelated to Nepal law

const GREETING_RE  = /^(hi|hello|hey|namaste|namaskar|good\s*(morning|afternoon|evening)|howdy)[!.,\s]*$/i;
const THANKS_RE    = /^(thank(s| you)|thx|shukriya|dhanyabad)[!.,\s]*$/i;
const SHORT_RE     = /^.{1,30}$/; // very short messages are likely clarifications

function detectIntent(text: string, historyLen: number): Intent {
  const t = text.trim();
  if (GREETING_RE.test(t)) return 'greeting';
  if (THANKS_RE.test(t))   return 'thanks';
  // Short reply after at least one assistant turn = clarification context
  if (SHORT_RE.test(t) && historyLen >= 2) return 'clarification';
  return 'legal';
}

// ── System prompt (intent-aware, concise) ─────────────────────────────────────

function buildSystemPrompt(intent: Intent, context: any[]): string {
  const BASE = `You are Nyaya, a concise and warm AI legal assistant for Nepal civil rights law (Constitution of Nepal 2015).

RULES:
- Keep responses SHORT and conversational — 3 to 6 sentences for simple questions, up to 10 for complex ones. Never write essays.
- Match the user's tone. If they ask a one-line question, give a one-paragraph answer.
- Only cite laws that are in the CONTEXT block below. Never invent section numbers.
- If you need more detail before answering, ask ONE short question only.
- End every legal answer with exactly one line: "⚠️ This is general information, not legal advice — consult a Nepali lawyer for your specific case."
- Never use bullet-point lists longer than 4 items.
- Never repeat yourself.`;

  if (intent === 'greeting') {
    return `${BASE}

The user just greeted you. Respond warmly in 1–2 sentences, introduce yourself briefly, and invite them to share their legal question.`;
  }

  if (intent === 'thanks') {
    return `${BASE}

The user is thanking you. Respond warmly in 1 sentence and offer further help.`;
  }

  const contextBlock = context.length
    ? context
        .slice(0, 3) // top 3 sources only — keeps prompt tight
        .map((c, i) => `[${i + 1}] ${c.articleRef} — ${c.rightName}: ${c.content}`)
        .join('\n')
    : 'No specific legal context retrieved — answer from general Nepal constitutional knowledge.';

  if (intent === 'clarification') {
    return `${BASE}

CONTEXT:
${contextBlock}

The user is giving more detail or answering a follow-up question you asked. Use this new information together with the conversation history to now give a direct, focused answer. Do NOT ask another question unless absolutely necessary.`;
  }

  // Default: full legal question
  return `${BASE}

CONTEXT:
${contextBlock}

Instructions:
1. First, show you understood the situation in one sentence.
2. State the most relevant constitutional right and article number.
3. If helpful, mention 1–2 practical steps the user can take.
4. If you genuinely need one key piece of info to give a better answer, ask for it.
5. Close with the ⚠️ disclaimer line.`;
}

// ── Network helpers ───────────────────────────────────────────────────────────

async function fetchWithTimeout(
  url: string,
  options: RequestInit,
  ms: number,
): Promise<Response> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), ms);
  try {
    return await fetch(url, { ...options, signal: controller.signal });
  } finally {
    clearTimeout(timer);
  }
}

// ── Embedding ─────────────────────────────────────────────────────────────────

async function embedQuery(text: string): Promise<number[]> {
  let res: Response;
  try {
    res = await fetchWithTimeout(
      `${OPENROUTER_BASE}/embeddings`,
      {
        method: 'POST',
        headers: {
          Authorization:  `Bearer ${OPENROUTER_KEY}`,
          'Content-Type': 'application/json',
          'HTTP-Referer': 'https://github.com/legal-app',
        },
        body: JSON.stringify({
          model:      EMBEDDING_MODEL,
          input:      text.slice(0, 8000),
          dimensions: 768,
        }),
      },
      30000,
    );
  } catch (err: any) {
    console.error('[RAG] embed network error:', err?.message);
    throw new Error(`Embedding network error: ${err?.message}`);
  }

  if (!res.ok) {
    const err = await res.text();
    console.error('[RAG] embed HTTP error:', res.status, err);
    throw new Error(`Embedding failed (${res.status}): ${err}`);
  }

  const json = await res.json();
  return json.data[0].embedding as number[];
}

// ── Vector search ─────────────────────────────────────────────────────────────

async function retrieveContext(embedding: number[]): Promise<any[]> {
  const { data, error } = await (supabase as any).rpc('match_legal_documents', {
    query_embedding: embedding,
    match_count:     3,
    min_similarity:  0.3,
  });

  if (error) {
    console.error('[RAG] RPC error:', JSON.stringify(error));
    throw new Error(`Vector search failed: ${error.message}`);
  }

  return (data || []).map((row: any) => ({
    entryId:    row.entry_id,
    rightName:  row.right_name,
    articleRef: row.article_ref,
    laws:       row.laws || [],
    followUp:   row.follow_up || [],
    content:    row.content,
    similarity: row.similarity,
  }));
}

// ── Chat completion ───────────────────────────────────────────────────────────

async function chatComplete(
  messages: ChatMessage[],
  systemPrompt: string,
  intent: Intent,
): Promise<string> {
  // Greetings/thanks don't need much — skip retrieval context call overhead
  const maxTokens = intent === 'greeting' || intent === 'thanks' ? 80 : 350;

  let lastError: Error = new Error('No models available');

  for (const model of CHAT_MODELS) {
    try {
      const res = await fetchWithTimeout(
        `${OPENROUTER_BASE}/chat/completions`,
        {
          method: 'POST',
          headers: {
            Authorization:  `Bearer ${OPENROUTER_KEY}`,
            'Content-Type': 'application/json',
            'HTTP-Referer': 'https://github.com/legal-app',
            'X-Title':      'Nepal Legal Assistant',
          },
          body: JSON.stringify({
            model,
            messages:    [{ role: 'system', content: systemPrompt }, ...messages],
            max_tokens:  maxTokens,
            temperature: 0.4,
            top_p:       0.9,
          }),
        },
        55000,
      );

      if (!res.ok) {
        const err = await res.text();
        if (res.status === 429 || res.status === 503 || res.status === 524) {
          lastError = new Error(`Model ${model} unavailable (${res.status})`);
          continue;
        }
        throw new Error(`Chat failed (${res.status}): ${err}`);
      }

      const json    = await res.json();
      const content = json.choices?.[0]?.message?.content;
      if (!content) throw new Error('Empty response from model');
      return content as string;

    } catch (err: any) {
      if (err.name === 'AbortError') {
        lastError = new Error(`Model ${model} timed out`);
        continue;
      }
      throw err;
    }
  }

  throw lastError;
}

// ── Public API ────────────────────────────────────────────────────────────────

export async function ragChat(
  conversationHistory: ChatMessage[],
  latestUserMessage:   string,
): Promise<RagResult> {
  const intent = detectIntent(latestUserMessage, conversationHistory.length);

  // Greetings and thanks don't need vector search
  let sources: any[] = [];
  if (intent === 'legal' || intent === 'clarification') {
    const embedding = await embedQuery(latestUserMessage);
    sources = await retrieveContext(embedding);
  }

  const systemPrompt = buildSystemPrompt(intent, sources);
  const answer       = await chatComplete(conversationHistory, systemPrompt, intent);

  // Pull follow-up questions from top source only (1 max)
  const followUpQuestions: string[] =
    intent === 'legal' && sources[0]?.followUp?.length
      ? [sources[0].followUp[0]]
      : [];

  return {
    answer,
    sources: sources.map(s => ({
      entryId:    s.entryId,
      rightName:  s.rightName,
      articleRef: s.articleRef,
      laws:       s.laws,
      similarity: s.similarity,
    })),
    followUpQuestions,
  };
}

// ── Welcome message ───────────────────────────────────────────────────────────

export function getWelcomeMessage(categoryId?: string): string {
  const topics: Record<string, string> = {
    vehicle:    'vehicle and transport law',
    land:       'land and property rights',
    women:      "women's rights",
    theft:      'theft and criminal law',
    cybercrime: 'cybercrime and digital law',
    family:     'family and marriage law',
  };
  const topic = topics[categoryId || ''] || 'Nepal civil rights';
  return `Namaste 🙏 I'm Nyaya, your legal assistant for ${topic}.\n\nTell me your situation and I'll point you to the right law. How can I help?`;
}
