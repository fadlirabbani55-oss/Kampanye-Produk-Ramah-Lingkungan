import { Fragment, useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react';
import {
  AlertCircle,
  Leaf,
  Loader2,
  MessageCircle,
  RefreshCw,
  RotateCcw,
  Send,
  X,
} from 'lucide-react';

interface ChatMessage {
  id: string;
  role: 'assistant' | 'user';
  text: string;
  timestamp: string;
  isError?: boolean;
  retryPrompt?: string;
}

const STARTER_PROMPTS = [
  'Tips praktis memulai hidup minim sampah di rumah',
  'Cara memilah sampah dan mendaur ulang untuk pemula',
  'Rekomendasi produk ramah lingkungan Bumi Lestari',
];

function createSessionId(): string {
  const randomPart = Math.random().toString(36).slice(2, 10);
  return `bumilestari-${Date.now().toString(36)}-${randomPart}`;
}

function formatTime(date: Date): string {
  return date.toLocaleTimeString('id-ID', {
    hour: '2-digit',
    minute: '2-digit',
  });
}

function renderInlineMarkdown(line: string): ReactNode[] {
  const tokens = line.split(/(\*\*[^*]+\*\*|\*[^*]+\*)/g);
  return tokens.map((token, idx) => {
    if (token.startsWith('**') && token.endsWith('**') && token.length > 4) {
      return (
        <strong key={idx} className="font-semibold text-[#1F2937]">
          {token.slice(2, -2)}
        </strong>
      );
    }
    if (token.startsWith('*') && token.endsWith('*') && token.length > 2) {
      return (
        <em key={idx} className="italic">
          {token.slice(1, -1)}
        </em>
      );
    }
    return <Fragment key={idx}>{token}</Fragment>;
  });
}

function FormattedMessage({ text, isUser }: { text: string; isUser: boolean }) {
  if (isUser) {
    return <>{text}</>;
  }

  const lines = text.split('\n');
  return (
    <div className="space-y-1.5">
      {lines.map((line, index) => {
        const trimmed = line.trim();
        if (!trimmed) {
          return <div key={index} className="h-1" aria-hidden="true" />;
        }
        if (/^[-•]\s+/.test(trimmed)) {
          const content = trimmed.replace(/^[-•]\s+/, '');
          return (
            <div key={index} className="flex items-start gap-2 pl-1">
              <span className="text-[#4A6B53] font-semibold select-none" aria-hidden="true">
                –
              </span>
              <span className="flex-1">{renderInlineMarkdown(content)}</span>
            </div>
          );
        }
        return <p key={index}>{renderInlineMarkdown(line)}</p>;
      })}
    </div>
  );
}

function createWelcomeMessage(): ChatMessage {
  return {
    id: 'welcome',
    role: 'assistant',
    text: 'Halo! Selamat datang di BumiLestari. Tanyakan apa saja seputar kampanye hidup minim sampah (zero waste), edukasi sustainability, atau produk ramah lingkungan kami.',
    timestamp: formatTime(new Date()),
  };
}

export function ChatAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [sessionId, setSessionId] = useState<string>(() => createSessionId());
  const [messages, setMessages] = useState<ChatMessage[]>(() => [
    createWelcomeMessage(),
  ]);
  const [input, setInput] = useState('');
  const [isSending, setIsSending] = useState(false);

  const messagesEndRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
      window.setTimeout(() => inputRef.current?.focus(), 120);
    }
  }, [isOpen, messages.length, isSending]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  const sendMessage = async (textToSend: string, isRetry = false) => {
    const trimmed = textToSend.trim();
    if (!trimmed || isSending) return;

    const now = formatTime(new Date());

    if (!isRetry) {
      const userMsg: ChatMessage = {
        id: `user-${Date.now()}`,
        role: 'user',
        text: trimmed,
        timestamp: now,
      };
      setMessages((prev) => [...prev, userMsg]);
      setInput('');
    } else {
      // Remove the previous error bubble before retrying
      setMessages((prev) =>
        prev.filter((m) => !(m.isError && m.retryPrompt === trimmed))
      );
    }

    setIsSending(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          message: trimmed,
          sessionId,
        }),
      });

      const data = (await response.json()) as {
        reply?: string;
        error?: string;
      };

      if (!response.ok || !data.reply) {
        const errorMsg: ChatMessage = {
          id: `err-${Date.now()}`,
          role: 'assistant',
          text:
            data.error ??
            'Maaf, terjadi kendala saat menghubungi asisten. Silakan coba lagi.',
          timestamp: formatTime(new Date()),
          isError: true,
          retryPrompt: trimmed,
        };
        setMessages((prev) => [...prev, errorMsg]);
        return;
      }

      const assistantMsg: ChatMessage = {
        id: `bot-${Date.now()}`,
        role: 'assistant',
        text: data.reply,
        timestamp: formatTime(new Date()),
      };
      setMessages((prev) => [...prev, assistantMsg]);
    } catch {
      const networkErr: ChatMessage = {
        id: `err-${Date.now()}`,
        role: 'assistant',
        text: 'Koneksi terputus sebelum menerima balasan. Periksa koneksi internet Anda lalu coba kembali.',
        timestamp: formatTime(new Date()),
        isError: true,
        retryPrompt: trimmed,
      };
      setMessages((prev) => [...prev, networkErr]);
    } finally {
      setIsSending(false);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    void sendMessage(input);
  };

  const handleReset = () => {
    setSessionId(createSessionId());
    setMessages([createWelcomeMessage()]);
    setInput('');
  };

  const hasUserMessages = messages.some((m) => m.role === 'user');

  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end">
      {/* Floating Chat Panel */}
      {isOpen && (
        <section
          aria-label="Asisten Chat BumiLestari"
          className="mb-3 w-[calc(100vw-2rem)] sm:w-[400px] h-[560px] max-h-[80vh] bg-[#FAF9F6] border border-[#2C4232]/15 rounded-2xl shadow-2xl flex flex-col overflow-hidden"
        >
          {/* Header */}
          <div className="px-5 py-4 bg-[#2C4232] text-[#FAF9F6] flex items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-9 h-9 rounded-lg bg-[#4A6B53] flex items-center justify-center shrink-0">
                <Leaf className="w-4 h-4 text-[#FAF9F6]" strokeWidth={2} aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <h2 className="font-display text-sm font-bold tracking-tight truncate">
                  Asisten BumiLestari
                </h2>
                <p className="text-xs text-[#FAF9F6]/75 truncate">
                  Panduan Zero Waste &amp; Katalog
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1 shrink-0">
              <button
                type="button"
                onClick={handleReset}
                title="Mulai percakapan baru"
                aria-label="Mulai percakapan baru"
                className="w-9 h-9 inline-flex items-center justify-center rounded-lg text-[#FAF9F6]/80 hover:text-[#FAF9F6] hover:bg-[#FAF9F6]/10 transition-colors cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label="Tutup jendela chat"
                className="w-9 h-9 inline-flex items-center justify-center rounded-lg text-[#FAF9F6]/80 hover:text-[#FAF9F6] hover:bg-[#FAF9F6]/10 transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Messages Stream */}
          <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3.5">
            {messages.map((msg) => {
              const isUser = msg.role === 'user';

              if (msg.isError) {
                return (
                  <div
                    key={msg.id}
                    className="rounded-xl bg-[#C86D51]/10 border border-[#C86D51]/30 p-3.5 text-sm text-[#1F2937]"
                  >
                    <div className="flex items-start gap-2.5">
                      <AlertCircle
                        className="w-4 h-4 text-[#C86D51] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <div className="flex-1 min-w-0">
                        <p className="text-xs font-semibold text-[#9C482E]">
                          Pesan Gagal Terkirim
                        </p>
                        <p className="mt-1 text-xs leading-relaxed text-[#1F2937]/80 whitespace-pre-wrap break-words">
                          {msg.text}
                        </p>
                        {msg.retryPrompt && (
                          <button
                            type="button"
                            onClick={() => void sendMessage(msg.retryPrompt!, true)}
                            disabled={isSending}
                            className="mt-2.5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#2C4232] hover:text-[#C86D51] transition-colors cursor-pointer disabled:opacity-50"
                          >
                            <RefreshCw className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>Coba Kirim Ulang</span>
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                );
              }

              return (
                <div
                  key={msg.id}
                  className={`flex flex-col ${isUser ? 'items-end' : 'items-start'}`}
                >
                  <div
                    className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-relaxed whitespace-pre-wrap break-words ${
                      isUser
                        ? 'bg-[#2C4232] text-[#FAF9F6] rounded-br-sm'
                        : 'bg-[#F3EFE6] text-[#1F2937] border border-[#2C4232]/10 rounded-bl-sm'
                    }`}
                  >
                    <FormattedMessage text={msg.text} isUser={isUser} />
                  </div>
                  <span className="mt-1 px-1 text-[11px] text-[#1F2937]/45 tabular-nums">
                    {isUser ? 'Anda' : 'Asisten'} · {msg.timestamp}
                  </span>
                </div>
              );
            })}

            {/* Starter Prompts (before first user turn) */}
            {!hasUserMessages && !isSending && (
              <div className="pt-2 space-y-2">
                <p className="text-xs font-medium text-[#4A6B53]">
                  Pertanyaan cepat untuk memulai
                </p>
                <div className="flex flex-col gap-2">
                  {STARTER_PROMPTS.map((prompt) => (
                    <button
                      key={prompt}
                      type="button"
                      onClick={() => void sendMessage(prompt)}
                      className="text-left text-xs leading-snug px-3.5 py-2.5 rounded-xl bg-[#FAF9F6] border border-[#2C4232]/15 text-[#2C4232] hover:bg-[#F3EFE6] hover:border-[#4A6B53]/40 transition-colors cursor-pointer"
                    >
                      {prompt}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Loading Indicator */}
            {isSending && (
              <div className="flex items-start">
                <div className="inline-flex items-center gap-2 rounded-2xl rounded-bl-sm bg-[#F3EFE6] border border-[#2C4232]/10 px-4 py-3 text-xs text-[#4A6B53] font-medium">
                  <Loader2 className="w-3.5 h-3.5 animate-spin" aria-hidden="true" />
                  <span>Asisten sedang mengetik...</span>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Input Composer */}
          <form
            onSubmit={handleSubmit}
            className="p-3 bg-[#F3EFE6] border-t border-[#2C4232]/10 flex items-center gap-2"
          >
            <label htmlFor="bumilestari-chat-input" className="sr-only">
              Tulis pesan untuk Asisten BumiLestari
            </label>
            <input
              ref={inputRef}
              id="bumilestari-chat-input"
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              disabled={isSending}
              placeholder="Tulis pertanyaan Anda..."
              maxLength={4000}
              className="flex-1 min-h-[42px] px-3.5 py-2 rounded-xl bg-[#FAF9F6] border border-[#2C4232]/18 text-sm text-[#1F2937] placeholder:text-[#1F2937]/45 focus:outline-none focus:border-[#4A6B53] focus:ring-2 focus:ring-[#4A6B53]/20 disabled:opacity-60"
            />
            <button
              type="submit"
              disabled={isSending || input.trim().length === 0}
              aria-label="Kirim pesan"
              className="w-[42px] h-[42px] rounded-xl bg-[#C86D51] text-[#FAF9F6] inline-flex items-center justify-center hover:bg-[#b55f44] disabled:opacity-45 disabled:cursor-not-allowed transition-colors shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C86D51]"
            >
              <Send className="w-4 h-4" strokeWidth={2} aria-hidden="true" />
            </button>
          </form>
        </section>
      )}

      {/* Floating Toggle Button */}
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        aria-label={isOpen ? 'Tutup Asisten BumiLestari' : 'Buka Asisten BumiLestari'}
        className="inline-flex items-center gap-2.5 min-h-[48px] px-4 sm:px-5 py-3 rounded-xl bg-[#2C4232] text-[#FAF9F6] text-sm font-semibold shadow-lg hover:bg-[#4A6B53] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2C4232]"
      >
        {isOpen ? (
          <>
            <X className="w-[18px] h-[18px]" strokeWidth={2} aria-hidden="true" />
            <span>Tutup Chat</span>
          </>
        ) : (
          <>
            <MessageCircle className="w-[18px] h-[18px]" strokeWidth={2} aria-hidden="true" />
            <span>Tanya Asisten</span>
          </>
        )}
      </button>
    </div>
  );
}
