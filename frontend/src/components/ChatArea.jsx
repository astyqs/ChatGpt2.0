import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, Loader, Cpu } from 'lucide-react';

export default function ChatArea({ messages, onSendMessage, loading }) {
  const [input, setInput] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!input.trim() || loading) return;
    onSendMessage(input);
    setInput('');
  };

  return (
    <div className="flex-1 flex flex-col h-screen bg-darkBg text-slate-100">
      <div className="flex-1 overflow-y-auto p-6 space-y-6">
        <AnimatePresence>
          {messages.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-slate-500">
              <Cpu size={48} className="mb-4 text-sky-500 animate-pulse" />
              <p className="text-lg">How can NeuroChat assist you today?</p>
            </div>
          ) : (
            messages.map((msg) => (
              <div key={msg.id} className="space-y-3">
                <div className="flex justify-end">
                  <div className="bg-sky-600 text-white rounded-2xl px-4 py-2.5 max-w-xl text-sm">{msg.message}</div>
                </div>
                <div className="flex justify-start">
                  <div className="bg-darkCard border border-slate-800 rounded-2xl px-4 py-3 max-w-xl text-sm space-y-1">
                    <p>{msg.ai_response}</p>
                    <div className="text-[10px] text-slate-500 font-mono pt-1">Confidence: {msg.confidence * 100}%</div>
                  </div>
                </div>
              </div>
            ))
          )}
          {loading && (
            <div className="flex justify-start">
              <div className="bg-darkCard border border-slate-800 rounded-2xl px-4 py-2 flex items-center gap-2">
                <Loader size={14} className="animate-spin text-sky-400" />
                <span className="text-xs text-slate-400">Generating...</span>
              </div>
            </div>
          )}
        </AnimatePresence>
      </div>
      <form onSubmit={handleSubmit} className="p-4 border-t border-slate-800/80">
        <div className="max-w-4xl mx-auto relative flex items-center">
          <input type="text" value={input} onChange={(e) => setInput(e.target.value)} placeholder="Send a message..." className="w-full bg-darkCard border border-slate-800 rounded-2xl py-3.5 pl-5 pr-14 text-sm focus:outline-none focus:border-sky-500" />
          <button type="submit" className="absolute right-3 p-2 bg-sky-600 text-white rounded-xl"><Send size={14} /></button>
        </div>
      </form>
    </div>
  );
}