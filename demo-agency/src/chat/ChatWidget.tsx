import { useState, useRef, useEffect } from 'react';
import { useAppContext } from '../contexts/AppContext';
import { siteSettings } from '../contents/siteContents';
import { sendChatMessage } from '../lib/chat'; 

interface Message {
  id: string;
  sender: 'user' | 'bot';
  text: string;
}

const MAX_MESSAGES_PER_HOUR = 10;

export function ChatWidget() {
  const { language } = useAppContext();
  const settings = siteSettings();
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'welcome',
      sender: 'bot',
      text: language === 'am'
        ? 'ሰላም! 👋 ስለ አገልግሎቶቻችን፣ ዋጋ ወይም ፖሊሲዎቻችን ማንኛውንም ነገር ይጠይቁን!'
        : 'Hi! 👋 Ask me anything about our services, pricing, or policies!',
    },
  ]);
  const [input, setInput] = useState('');
  const [isPending, setIsPending] = useState(false);
  const [messageCount, setMessageCount] = useState(0);
  const [rateLimited, setRateLimited] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  // Check if chat is enabled
  if (!settings?.enableChat) return null;

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isPending]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isPending || rateLimited) return;

    const userText = input;
    setInput('');
    setIsPending(true);

    // Add user message
    const userMessage: Message = {
      id: crypto.randomUUID(),
      sender: 'user',
      text: userText,
    };
    setMessages((prev) => [...prev, userMessage]);

    try {
      // Get last 6 messages for context (3 user + 3 AI)
      const contextMessages = messages.slice(-6);
      const result = await sendChatMessage(userText, contextMessages, language);

      // Add bot response
      setMessages((prev) => [
        ...prev,
        { id: crypto.randomUUID(), sender: 'bot', text: result.reply },
      ]);

      // Increment message count
      const newCount = messageCount + 1;
      setMessageCount(newCount);
      if (newCount >= MAX_MESSAGES_PER_HOUR) {
        setRateLimited(true);
        setTimeout(() => {
          setRateLimited(false);
          setMessageCount(0);
        }, 60 * 60 * 1000); // Reset after 1 hour
      }
    } catch (error) {
      console.error('Chat error:', error);
      setMessages((prev) => [
        ...prev,
        {
          id: crypto.randomUUID(),
          sender: 'bot',
          text: language === 'am'
            ? 'ይቅርታ፣ አገልግሎቱ በአሁኑ ጊዜ አይገኝም። እባክዎ ቆይተው ይሞክሩ።'
            : 'Sorry, the service is currently unavailable. Please try again later.',
        },
      ]);
    } finally {
      setIsPending(false);
    }
  };

  return (
    <div className="fixed bottom-6 left-6 z-50">
      {!isOpen ? (
        <button
          onClick={() => setIsOpen(true)}
          className="relative flex h-14 w-14 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-xl transition-transform hover:scale-105 active:scale-95 group cursor-pointer"
          aria-label="Open support chat"
        >
          <span className="absolute inset-0 rounded-full bg-primary/40 animate-ping-slow -z-10" />
          <svg
            className="h-6 w-6 transition-transform group-hover:rotate-12"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
            />
          </svg>
        </button>
      ) : (
        <div className="flex flex-col h-[500px] w-[360px] sm:w-[400px] rounded-2xl border border-border bg-card shadow-2xl overflow-hidden transition-all animate-in fade-in slide-in-from-bottom-4 duration-200">
          {/* Header */}
          <div className="flex items-center justify-between bg-primary text-primary-foreground p-4">
            <div className="flex items-center gap-2">
              <div className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
              <span className="font-semibold tracking-tight">
                {language === 'am' ? 'AI ድጋፍ' : 'AI Support'}
              </span>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="rounded-md p-1 opacity-80 hover:opacity-100 hover:bg-white/10 transition-colors cursor-pointer"
            >
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* Messages */}
          <div ref={scrollRef} className="flex-1 p-4 overflow-y-auto space-y-4 bg-background">
            {messages.map((msg) => {
              const isUser = msg.sender === 'user';
              return (
                <div key={msg.id} className={`flex w-full ${isUser ? 'justify-end' : 'justify-start'}`}>
                  <div
                    className={`max-w-[85%] rounded-xl px-4 py-2.5 text-sm shadow-xs leading-relaxed transition-all ${
                      isUser
                        ? 'bg-primary text-primary-foreground rounded-br-none'
                        : 'bg-muted text-foreground border border-border rounded-bl-none'
                    }`}
                  >
                    {msg.text}
                  </div>
                </div>
              );
            })}
            {isPending && (
              <div className="flex w-full justify-start animate-pulse">
                <div className="bg-muted text-muted-foreground rounded-xl rounded-bl-none px-4 py-2 text-xs italic border border-border">
                  {language === 'am' ? 'በመጻፍ ላይ...' : 'Typing...'}
                </div>
              </div>
            )}
            {rateLimited && (
              <div className="text-center text-xs text-muted-foreground bg-muted/50 rounded-lg p-2">
                {language === 'am'
                  ? 'የጥያቄ ገደብ ደርሰዋል። እባክዎ ከ1 ሰዓት በኋላ እንደገና ይሞክሩ።'
                  : 'Message limit reached. Please try again in 1 hour.'}
              </div>
            )}
          </div>

          {/* Input */}
          <form onSubmit={handleSubmit} className="p-3 border-t border-border bg-card flex gap-2 items-center">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={language === 'am' ? 'ጥያቄ ይጠይቁ...' : 'Ask a question...'}
              className="flex-1 min-w-0 bg-background text-foreground text-sm border border-border rounded-md px-3 py-2 outline-hidden focus:ring-1 focus:ring-ring"
              disabled={isPending || rateLimited}
            />
            <button
              type="submit"
              disabled={isPending || !input.trim() || rateLimited}
              className="inline-flex items-center justify-center bg-primary text-primary-foreground rounded-md px-3 py-2 hover:bg-primary-dark disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
            >
              <svg className="h-4 w-4 transform rotate-90" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
              </svg>
            </button>
          </form>
        </div>
      )}
    </div>
  );
}