
import React, { useState, useRef, useEffect } from 'react';
import { getStyleAdvice } from '../services/geminiService';
import { Message } from '../types';

const Assistant: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([
    { role: 'model', text: "Bem-vindo ao Lounge do Groomer. Sou seu consultor de estilo por IA. Como posso ajudar a elevar seu visual hoje?" }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage = { role: 'user' as const, text: input };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    const advice = await getStyleAdvice([...messages, userMessage]);
    setMessages(prev => [...prev, { role: 'model', text: advice }]);
    setIsLoading(false);
  };

  return (
    <div className="flex flex-col h-[calc(100vh-140px)] animate-in fade-in duration-500">
      <div className="p-4 border-b border-white/5 bg-background-dark/50 backdrop-blur-sm">
        <div className="flex items-center gap-3">
          <div className="size-10 rounded-full bg-primary flex items-center justify-center">
            <span className="material-symbols-outlined text-white font-variation-fill">smart_toy</span>
          </div>
          <div>
            <h2 className="font-bold text-cream">The Groomer</h2>
            <p className="text-xs text-primary font-bold uppercase tracking-widest">Consultor Virtual</p>
          </div>
        </div>
      </div>

      <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-4 no-scrollbar">
        {messages.map((msg, i) => (
          <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[85%] p-4 rounded-2xl ${
              msg.role === 'user' 
                ? 'bg-primary text-white rounded-tr-none shadow-lg shadow-primary/10' 
                : 'bg-white/10 text-cream rounded-tl-none border border-white/5'
            }`}>
              <p className="text-sm leading-relaxed whitespace-pre-wrap">{msg.text}</p>
            </div>
          </div>
        ))}
        {isLoading && (
          <div className="flex justify-start">
            <div className="bg-white/10 p-4 rounded-2xl rounded-tl-none flex gap-1 border border-white/5">
              <span className="size-1.5 bg-primary rounded-full animate-bounce"></span>
              <span className="size-1.5 bg-primary rounded-full animate-bounce delay-100"></span>
              <span className="size-1.5 bg-primary rounded-full animate-bounce delay-200"></span>
            </div>
          </div>
        )}
      </div>

      <div className="p-4 bg-background-dark border-t border-white/5">
        <div className="flex gap-2 p-2 bg-white/5 rounded-xl border border-white/10 focus-within:border-primary/50 transition-colors">
          <input 
            type="text" 
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Pergunte sobre cortes, barbas..." 
            className="flex-1 bg-transparent border-none focus:ring-0 text-sm placeholder:text-white/30 text-cream"
          />
          <button 
            onClick={handleSend}
            disabled={isLoading}
            className="size-10 rounded-lg bg-primary flex items-center justify-center transition-all active:scale-90"
          >
            <span className="material-symbols-outlined text-xl text-white">send</span>
          </button>
        </div>
        <p className="text-[10px] text-center text-white/30 mt-3 uppercase tracking-tighter">A IA fornece apenas conselhos gerais de estilo</p>
      </div>
    </div>
  );
};

export default Assistant;
