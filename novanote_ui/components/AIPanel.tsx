import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Send, Sparkles, Loader2, Bot } from 'lucide-react';
import { GoogleGenAI } from '@google/genai';
import { AIChatMessage } from '../types';

interface AIPanelProps {
  isOpen: boolean;
  onClose: () => void;
  contextContent?: string;
}

export const AIPanel: React.FC<AIPanelProps> = ({ isOpen, onClose, contextContent }) => {
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<AIChatMessage[]>([
    { role: 'model', text: 'Hi! I\'m Nova. I can help you summarize notes, draft tasks, or schedule meetings. How can I help?' }
  ]);
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMsg = input;
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setIsLoading(true);

    try {
      const apiKey = process.env.API_KEY;
      if (!apiKey) {
        // Fallback simulation if no key (for UI demo purposes)
        setTimeout(() => {
          setMessages(prev => [...prev, { role: 'model', text: "I see you haven't configured an API Key, so I can't generate a real response. However, if I were connected, I would answer: " + userMsg }]);
          setIsLoading(false);
        }, 1000);
        return;
      }

      const ai = new GoogleGenAI({ apiKey });
      const systemInstruction = `You are Nova, an intelligent workspace assistant for a product called NovaNote. 
      The user is currently viewing a note with the following content: "${contextContent?.substring(0, 1000) || 'No active note context'}...".
      Be concise, helpful, and professional. Use markdown for formatting.`;

      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: userMsg,
        config: {
          systemInstruction,
        }
      });

      setMessages(prev => [...prev, { role: 'model', text: response.text || "I couldn't generate a response." }]);
    } catch (error) {
      console.error(error);
      setMessages(prev => [...prev, { role: 'model', text: "Sorry, I encountered an error connecting to the AI service." }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.5 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black z-40"
          />
          
          {/* Panel */}
          <motion.div 
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed right-0 top-0 bottom-0 w-[400px] bg-zinc-900 border-l border-zinc-800 z-50 flex flex-col shadow-2xl"
          >
            <div className="flex items-center justify-between p-4 border-b border-zinc-800 bg-zinc-900/90 backdrop-blur">
              <div className="flex items-center gap-2 text-white">
                <Sparkles className="w-5 h-5" />
                <h2 className="font-semibold text-zinc-100">Ask Nova</h2>
              </div>
              <button onClick={onClose} className="p-1 hover:bg-zinc-800 rounded-md text-zinc-500 hover:text-zinc-200">
                <X size={20} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-4">
               {messages.map((msg, idx) => (
                 <div key={idx} className={`flex gap-3 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${msg.role === 'user' ? 'bg-zinc-700' : 'bg-white'}`}>
                      {msg.role === 'user' ? 'Me' : <Bot size={16} className="text-black" />}
                    </div>
                    <div className={`max-w-[80%] rounded-2xl px-4 py-2 text-sm leading-relaxed ${msg.role === 'user' ? 'bg-zinc-800 text-white' : 'bg-zinc-800 border border-zinc-700 text-zinc-200'}`}>
                       {msg.text}
                    </div>
                 </div>
               ))}
               {isLoading && (
                 <div className="flex gap-3">
                    <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center shrink-0">
                      <Bot size={16} className="text-black" />
                    </div>
                    <div className="bg-zinc-800 border border-zinc-700 rounded-2xl px-4 py-3 flex items-center gap-2">
                       <Loader2 className="w-4 h-4 animate-spin text-white" />
                       <span className="text-xs text-zinc-500">Nova is thinking...</span>
                    </div>
                 </div>
               )}
               <div ref={messagesEndRef} />
            </div>

            <div className="p-4 border-t border-zinc-800 bg-zinc-900">
              {contextContent && (
                 <div className="mb-3 px-3 py-2 bg-zinc-800/50 rounded border border-zinc-700 text-xs text-zinc-400 flex justify-between items-center">
                    <span className="truncate max-w-[200px]">Context: Active Note</span>
                    <button className="text-zinc-500 hover:text-zinc-300"><X size={12} /></button>
                 </div>
              )}
              <div className="relative">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                  placeholder="Ask anything..."
                  className="w-full bg-zinc-950 border border-zinc-800 rounded-lg pl-4 pr-10 py-3 text-sm text-zinc-200 focus:outline-none focus:border-zinc-600 transition-colors"
                />
                <button 
                  onClick={handleSend}
                  disabled={!input.trim() || isLoading}
                  className="absolute right-2 top-2 p-1.5 bg-white hover:bg-zinc-200 disabled:opacity-50 disabled:hover:bg-white text-black rounded-md transition-colors"
                >
                  <Send size={14} />
                </button>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};