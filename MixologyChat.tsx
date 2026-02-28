'use client';
// components/MixologyChat.tsx
import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Send, Sparkles, Loader2 } from 'lucide-react';
import type { Drink, MixologyMessage } from '@/lib/types';
import { useCart } from './CartProvider';

interface Props {
  open: boolean;
  onClose: () => void;
  drinks: Drink[];
}

const MOODS = ['😌 Calm', '⚡ Energized', '🎯 Focused', '😊 Happy', '🌊 Refreshed', '🧘 Zen'];

export default function MixologyChat({ open, onClose, drinks }: Props) {
  const [messages, setMessages] = useState<MixologyMessage[]>([
    {
      role: 'assistant',
      content: "Hey! I'm your Aura Mixologist 🌿 Tell me how you're feeling or pick a mood below, and I'll find your perfect drink.",
    },
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [recommendation, setRecommendation] = useState<Drink | null>(null);
  const bottomRef = useRef<HTMLDivElement>(null);
  const { add } = useCart();

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  async function send(text?: string) {
    const msg = text || input.trim();
    if (!msg || loading) return;
    setInput('');

    const userMsg: MixologyMessage = { role: 'user', content: msg };
    setMessages(prev => [...prev, userMsg]);
    setLoading(true);

    try {
      const res = await fetch('/api/ai-mixology', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: [...messages, userMsg],
          drinks,
        }),
      });
      const data = await res.json();
      setMessages(prev => [...prev, { role: 'assistant', content: data.reply }]);

      // If a drink ID was returned, highlight it
      if (data.recommendedDrinkId) {
        const found = drinks.find(d => d.id === data.recommendedDrinkId);
        if (found) setRecommendation(found);
      }
    } catch {
      setMessages(prev => [
        ...prev,
        { role: 'assistant', content: 'Sorry, I had trouble connecting. Try again!' },
      ]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <AnimatePresence>
      {open && (
        <>
          {/* Backdrop */}
          <motion.div
            className="fixed inset-0 bg-[#2C2416]/30 backdrop-blur-sm z-50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />

          {/* Chat panel */}
          <motion.div
            className="fixed bottom-6 right-6 z-50 w-[360px] max-h-[560px] glass-card flex flex-col shadow-2xl"
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ type: 'spring', stiffness: 300, damping: 25 }}
          >
            {/* Header */}
            <div className="flex items-center justify-between p-4 border-b border-[#2C2416]/10">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-[#4A6741] flex items-center justify-center">
                  <Sparkles size={16} className="text-white" />
                </div>
                <div>
                  <p className="text-sm font-semibold">Mixology AI</p>
                  <p className="text-[10px] text-[#9E9082]">Powered by OpenAI</p>
                </div>
              </div>
              <button
                onClick={onClose}
                className="w-7 h-7 rounded-full hover:bg-[#2C2416]/10 flex items-center justify-center transition-colors"
              >
                <X size={16} />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3 scrollbar-thin min-h-0">
              {messages.map((m, i) => (
                <div
                  key={i}
                  className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[80%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${
                      m.role === 'user'
                        ? 'bg-[#2C2416] text-[#F5F0E8] rounded-tr-sm'
                        : 'bg-[#2C2416]/8 text-[#2C2416] rounded-tl-sm'
                    }`}
                  >
                    {m.content}
                  </div>
                </div>
              ))}

              {loading && (
                <div className="flex justify-start">
                  <div className="bg-[#2C2416]/8 rounded-2xl rounded-tl-sm px-4 py-3">
                    <Loader2 size={16} className="animate-spin text-[#9E9082]" />
                  </div>
                </div>
              )}

              {/* Recommended drink card */}
              {recommendation && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="border border-[#2C2416]/15 rounded-xl p-3 flex items-center gap-3"
                >
                  <div
                    className="w-10 h-10 rounded-xl flex-shrink-0"
                    style={{ background: recommendation.color }}
                  />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold truncate">{recommendation.name}</p>
                    <p className="text-[10px] text-[#9E9082]">{recommendation.tagline}</p>
                  </div>
                  <button
                    onClick={() => { add(recommendation); setRecommendation(null); }}
                    className="text-[11px] btn-earth py-1.5 px-3 flex-shrink-0"
                  >
                    Add
                  </button>
                </motion.div>
              )}

              <div ref={bottomRef} />
            </div>

            {/* Mood quick-picks */}
            <div className="px-4 pb-2 flex gap-1.5 overflow-x-auto flavor-scroll">
              {MOODS.map(m => (
                <button
                  key={m}
                  onClick={() => send(m)}
                  className="text-[11px] flex-shrink-0 px-3 py-1.5 rounded-full bg-[#2C2416]/8 hover:bg-[#2C2416]/15 transition-colors whitespace-nowrap"
                >
                  {m}
                </button>
              ))}
            </div>

            {/* Input */}
            <div className="p-3 border-t border-[#2C2416]/10 flex gap-2">
              <input
                value={input}
                onChange={e => setInput(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && send()}
                placeholder="Describe your vibe..."
                className="flex-1 bg-[#2C2416]/8 rounded-full px-4 py-2 text-sm outline-none placeholder:text-[#9E9082] focus:ring-1 focus:ring-[#4A6741]/50"
              />
              <button
                onClick={() => send()}
                disabled={!input.trim() || loading}
                className="w-9 h-9 bg-[#4A6741] rounded-full flex items-center justify-center text-white disabled:opacity-40 transition-opacity hover:bg-[#3d5736]"
              >
                <Send size={15} />
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
