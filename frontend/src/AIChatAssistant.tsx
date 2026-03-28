import React from 'react';
import { Send, Bot, User, Sparkles, Loader2, Trash2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { GoogleGenAI } from "@google/genai";
import Markdown from 'react-markdown';

interface Message {
  role: 'user' | 'model';
  text: string;
}

export default function AIChatAssistant() {
  const [messages, setMessages] = React.useState<Message[]>([
    { role: 'model', text: 'Greetings, Analyst. I am the Golden Dossier Intelligence Assistant. How can I assist with your investigation today?' }
  ]);
  const [input, setInput] = React.useState('');
  const [isLoading, setIsLoading] = React.useState(false);
  const scrollRef = React.useRef<HTMLDivElement>(null);
  const textareaRef = React.useRef<HTMLTextAreaElement>(null);

  const ai = React.useMemo(() => new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY }), []);

  React.useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMessage }]);
    setIsLoading(true);

    try {
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: [...messages.map(m => ({ role: m.role, parts: [{ text: m.text }] })), { role: 'user', parts: [{ text: userMessage }] }],
        config: {
          systemInstruction: "You are the Golden Dossier Intelligence Assistant. You are professional, analytical, and slightly mysterious. You help analysts decipher complex data, find connections in dossiers, and provide strategic insights. Your tone is formal and precise. Use terms like 'Analyst', 'Dossier', 'Intel', and 'Protocol'.",
        }
      });

      const modelText = response.text || "I apologize, Analyst. I encountered a protocol error while processing that request.";
      setMessages(prev => [...prev, { role: 'model', text: modelText }]);
    } catch (error) {
      console.error("AI Error:", error);
      setMessages(prev => [...prev, { role: 'model', text: "Protocol failure: Connection to the neural network was interrupted." }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto h-[calc(100vh-8rem)] flex flex-col bg-surface border border-border rounded-sm overflow-hidden shadow-2xl">
      {/* Header */}
      <div className="p-4 border-b border-border bg-bg/30 flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-gold/10 rounded-full flex items-center justify-center border border-gold/20">
            <Sparkles className="text-gold" size={18} />
          </div>
          <div>
            <h3 className="text-sm font-serif italic text-gold">Intelligence Assistant</h3>
            <p className="text-[9px] uppercase tracking-widest text-ink-muted">Neural Link Active • v7.4.2</p>
          </div>
        </div>
        <button 
          onClick={() => setMessages([{ role: 'model', text: 'Session cleared. Ready for new inquiry, Analyst.' }])}
          className="p-2 text-ink-muted hover:text-red-500 transition-colors"
          title="Clear Session"
        >
          <Trash2 size={16} />
        </button>
      </div>

      {/* Messages */}
      <div 
        ref={scrollRef}
        className="flex-1 overflow-y-auto p-6 space-y-6 custom-scrollbar bg-bg/10"
      >
        <AnimatePresence initial={false}>
          {messages.map((msg, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div className={`flex space-x-3 max-w-[80%] ${msg.role === 'user' ? 'flex-row-reverse space-x-reverse' : ''}`}>
                <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 border ${
                  msg.role === 'user' ? 'bg-gold text-bg border-gold' : 'bg-surface-light text-gold border-border'
                }`}>
                  {msg.role === 'user' ? <User size={14} /> : <Bot size={14} />}
                </div>
                <div className={`p-4 rounded-sm text-sm leading-relaxed ${
                  msg.role === 'user' ? 'bg-gold/10 border border-gold/20 text-ink' : 'bg-surface border border-border text-ink-muted'
                }`}>
                  <div className="markdown-body">
                    <Markdown>{msg.text}</Markdown>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
        {isLoading && (
          <div className="flex justify-start">
            <div className="flex space-x-3">
              <div className="w-8 h-8 rounded-full bg-surface-light text-gold border border-border flex items-center justify-center animate-pulse">
                <Bot size={14} />
              </div>
              <div className="p-4 bg-surface border border-border rounded-sm flex items-center space-x-2">
                <Loader2 size={14} className="animate-spin text-gold" />
                <span className="text-[10px] uppercase tracking-widest text-ink-muted">Processing Intel...</span>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Input */}
      <div className="p-6 border-t border-border bg-bg/30 space-y-4">
        <div className="relative">
          <textarea
            ref={textareaRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                handleSend();
              }
            }}
            placeholder="Transmit query to the neural network..."
            className="w-full bg-bg border border-border p-4 pr-12 rounded-sm text-sm focus:outline-none focus:border-gold/50 transition-all font-mono min-h-[120px] resize-none"
          />
          <button 
            onClick={handleSend}
            disabled={isLoading || !input.trim()}
            className={`absolute bottom-3 right-3 p-2 rounded-sm transition-all ${
              isLoading || !input.trim() ? 'text-ink-muted opacity-50' : 'text-gold hover:bg-gold/10'
            }`}
          >
            <Send size={20} />
          </button>
        </div>
        <div className="flex justify-between items-center px-1">
          <span className="text-[9px] uppercase tracking-widest text-ink-muted">Secure Transmission Protocol Enabled</span>
          <span className="text-[9px] uppercase tracking-widest text-ink-muted">Press Enter to Transmit</span>
        </div>
      </div>
    </div>
  );
}
