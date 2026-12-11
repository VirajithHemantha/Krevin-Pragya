'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Copy, Check, Link as LinkIcon, Sparkles, User, Settings, MessageCircle } from 'lucide-react';
import { PREFIXES, GROOM_NAME, BRIDE_NAME, buildDisplayName } from '@/lib/guest';

function buildMessage(displayName: string, link: string) {
  return `Dear ${displayName} ❤️

With joyful hearts, we warmly invite you to celebrate one of the most special days of our lives as we begin our journey together.

Please view our wedding invitation and all the event details through the link below 🌐:

${link}

Your presence would truly mean the world to us, and we would be honored to celebrate this beautiful moment together.

With love,
❤️ ${GROOM_NAME} & ${BRIDE_NAME}`;
}

export default function AdminPage() {
  const [name, setName] = useState('');
  const [prefix, setPrefix] = useState<string>('Mr.');
  const [generatedLink, setGeneratedLink] = useState('');
  const [message, setMessage] = useState('');
  const [toast, setToast] = useState('');

  const generateLink = () => {
    const trimmed = name.trim();
    if (!trimmed) return;
    const params = new URLSearchParams({ to: trimmed });
    if (prefix) params.set('t', prefix);
    const url = `${window.location.origin}/?${params.toString()}`;
    setGeneratedLink(url);
    setMessage(buildMessage(buildDisplayName(prefix, trimmed), url));
  };

  const copy = async (text: string, label: string) => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      ta.remove();
    }
    setToast(label);
    setTimeout(() => setToast(''), 2000);
  };

  const hasLink = !!generatedLink;

  return (
    <div className="min-h-screen bg-[#0f110e] text-white selection:bg-primary/30">
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary/5 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-secondary/5 rounded-full blur-[120px]" />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-6 py-12 md:py-20">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="flex flex-col items-center mb-12">
          <div className="p-3 rounded-2xl bg-primary/10 border border-primary/20 mb-6">
            <Settings className="w-8 h-8 text-primary" />
          </div>
          <h1 className="font-serif text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-white via-primary to-white bg-clip-text text-transparent">
            Invitation Link Generator
          </h1>
          <p className="text-white/60 text-center max-w-md">
            Generate a personalized invitation link and WhatsApp message for each guest.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Form */}
          <div className="p-8 rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl shadow-2xl space-y-6 h-fit">
            <div>
              <label className="block text-xs font-bold uppercase tracking-widest text-primary mb-3">Select Prefix</label>
              <select
                value={prefix}
                onChange={(e) => setPrefix(e.target.value)}
                className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-primary/50 cursor-pointer"
              >
                {PREFIXES.map((p) => (
                  <option key={p} value={p} className="bg-[#1a1c1a]">{p}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-widest text-primary mb-3">Guest Name</label>
              <div className="relative">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && generateLink()}
                  placeholder="e.g. Sanjaya"
                  className="w-full bg-black/40 border border-white/10 rounded-xl pl-12 pr-4 py-3 outline-none focus:border-primary/50 placeholder:text-white/20"
                />
              </div>
              {name.trim() && (
                <p className="mt-3 text-xs text-white/50">
                  Greeting: <span className="text-white/80">Dear {buildDisplayName(prefix, name)} ❤️</span>
                </p>
              )}
            </div>

            <button
              onClick={generateLink}
              disabled={!name.trim()}
              className="w-full rounded-xl bg-primary px-6 py-4 font-bold text-[#0f110e] transition-all hover:scale-[1.02] active:scale-[0.98] disabled:opacity-50 disabled:hover:scale-100 flex items-center justify-center gap-2"
            >
              <Sparkles className="w-4 h-4" /> Generate Link
            </button>

            <div className="grid grid-cols-2 gap-3">
              <button
                onClick={() => copy(generatedLink, 'Link copied!')}
                disabled={!hasLink}
                className="flex items-center justify-center gap-2 px-4 py-3 rounded-xl border border-primary/30 bg-primary/10 hover:bg-primary/20 text-primary text-sm font-semibold disabled:opacity-40 disabled:cursor-not-allowed"
              >
                <Copy className="w-4 h-4" /> Copy Link Only
              </button>
              <button
                onClick={() => copy(message, 'Message copied!')}
                disabled={!hasLink}
                className="flex items-center justify-center gap-2 px-4 py-3 rounded-xl border border-primary/30 bg-primary/10 hover:bg-primary/20 text-primary text-sm font-semibold disabled:opacity-40 disabled:cursor-not-allowed"
              >
                <MessageCircle className="w-4 h-4" /> Copy Full Message
              </button>
            </div>
          </div>

          {/* Output */}
          <div className="p-8 rounded-3xl border border-dashed border-primary/20 bg-primary/5 backdrop-blur-xl flex flex-col gap-6">
            {hasLink ? (
              <>
                <div>
                  <div className="flex items-center gap-2 text-primary mb-3">
                    <LinkIcon className="w-4 h-4" />
                    <span className="text-xs font-bold uppercase tracking-widest">Generated Link</span>
                  </div>
                  <a href={generatedLink} target="_blank" rel="noreferrer" className="block p-4 rounded-xl bg-black/60 border border-white/5 break-all text-sm font-mono text-white/80 hover:text-primary">
                    {generatedLink}
                  </a>
                </div>
                <div>
                  <div className="flex items-center gap-2 text-primary mb-3">
                    <MessageCircle className="w-4 h-4" />
                    <span className="text-xs font-bold uppercase tracking-widest">Full Message Preview</span>
                  </div>
                  <pre className="p-4 rounded-xl bg-black/60 border border-white/5 whitespace-pre-wrap break-words text-sm text-white/85 leading-relaxed font-sans">
                    {message}
                  </pre>
                </div>
              </>
            ) : (
              <div className="flex-1 flex flex-col items-center justify-center text-center opacity-50 py-16">
                <LinkIcon className="w-6 h-6 text-white/30 mb-4" />
                <p className="text-sm">The link and full message will appear here after generation</p>
              </div>
            )}
          </div>
        </div>
      </div>

      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="fixed bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-2 px-5 py-3 rounded-full bg-green-500/90 text-white text-sm font-semibold shadow-lg"
          >
            <Check className="w-4 h-4" /> {toast}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
