import React, { useState, useRef, useEffect } from 'react';
import { ChatMessage } from '../types';
import { MessageSquare, Send, X, Bot, RefreshCw, Smile, ChevronDown, Check } from 'lucide-react';

export default function QistChatBot() {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'init-1',
      sender: 'assistant',
      text: "As-salamu alaykum! Welcome to QistHub Pakistan.\n\nI can calculate installment rates across Bank Alfalah, HBL, MCB, or explain our open-parcel **'Check Karo, Pay Karo'** policy! What can I compare for you today?",
      timestamp: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })
    }
  ]);
  const [inputVal, setInputVal] = useState<string>('');
  const [isTyping, setIsTyping] = useState<boolean>(false);
  
  const chatEndRef = useRef<HTMLDivElement>(null);

  const quickPrompts = [
    { label: 'Check Karo, Pay Karo?', query: "How does 'Check Karo, Pay Karo' open-parcel delivery work?" },
    { label: 'UBL or Alfalah EMI Fee?', query: "What are the processing fees and rates for UBL and Bank Alfalah?" },
    { label: 'How to pay installments?', query: "How do I pay my installments?" },
  ];

  const scrollToEnd = () => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToEnd();
    }
  }, [messages, isOpen]);

  const sendMessage = async (customQuery?: string) => {
    const query = (customQuery || inputVal).trim();
    if (!query) return;

    if (!customQuery) {
      setInputVal('');
    }

    const userMessage: ChatMessage = {
      id: 'usr-' + Date.now(),
      sender: 'user',
      text: query,
      timestamp: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMessage]);
    setIsTyping(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          messages: [...messages, userMessage]
        })
      });

      if (!response.ok) {
        throw new Error('Network response was not ok');
      }

      const data = await response.json();
      
      const botMessage: ChatMessage = {
        id: 'bot-' + Date.now(),
        sender: 'assistant',
        text: data.text || "I apologize, I could not calculate that installment plan. Please try an alternative format.",
        timestamp: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })
      };

      setMessages(prev => [...prev, botMessage]);

    } catch (err) {
      console.error("Chat Server Error:", err);
      const errorMessage: ChatMessage = {
        id: 'err-' + Date.now(),
        sender: 'assistant',
        text: "I am having temporary trouble connecting to the QistHub system network. Please use our manual Qist Calculator tab above to inspect bank schedules instantly!",
        timestamp: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {/* Closed State Circle */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="bg-sky-600 hover:bg-sky-700 text-white rounded-full p-4.5 shadow-2xl flex items-center justify-center cursor-pointer transition-all hover:scale-105 border border-white/20 relative group"
        >
          <MessageSquare className="h-6 w-6" />
          <span className="absolute -top-1 -left-1 bg-yellow-400 h-3 w-3 rounded-full border border-white animate-pulse"></span>
          <span className="absolute right-full mr-3 bg-slate-950 text-white text-[10px] font-bold py-1 px-2.5 rounded-lg whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity">
            Qist AI Assistant Chat
          </span>
        </button>
      )}

      {/* Opened State Chat Drawer */}
      {isOpen && (
        <div className="bg-white rounded-3xl border border-gray-100 shadow-2xl w-80 xs:w-96 h-[500px] flex flex-col overflow-hidden animate-fade-in">
          {/* Chat Header */}
          <div className="bg-sky-600 text-white px-5 py-4 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="bg-white/15 p-2 rounded-xl">
                <Bot className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-xs font-bold leading-none">QistHub AI Assistant</h3>
                <span className="text-[9px] text-sky-100 font-bold tracking-widest block uppercase mt-1">Live Bank Analyzer</span>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="text-white/70 hover:text-white p-1 rounded-full hover:bg-white/10 transition-colors cursor-pointer"
            >
              <ChevronDown className="h-5 w-5" />
            </button>
          </div>

          {/* Quick-Click recommendation links */}
          <div className="bg-gray-50 border-b border-gray-100/80 px-4 py-2 flex gap-1.5 overflow-x-auto scrollbar-none shrink-0">
            {quickPrompts.map((p) => (
              <button
                key={p.label}
                onClick={() => sendMessage(p.query)}
                className="text-[10px] font-semibold bg-white border border-gray-200/60 hover:border-sky-300 text-gray-600 hover:text-sky-600 px-2.5 py-1 rounded-lg shrink-0 transition-all cursor-pointer whitespace-nowrap"
              >
                {p.label}
              </button>
            ))}
          </div>

          {/* Messages box */}
          <div className="flex-1 p-4 overflow-y-auto space-y-4 bg-gray-50/50">
            {messages.map((m) => {
              const isUser = m.sender === 'user';
              return (
                <div key={m.id} className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[85%] rounded-2xl p-3 text-xs leading-relaxed shadow-xs ${
                    isUser
                      ? 'bg-sky-600 text-white rounded-tr-none'
                      : 'bg-white border border-gray-100 text-gray-800 rounded-tl-none font-medium'
                  }`}>
                    <p className="whitespace-pre-line">{m.text}</p>
                    <span className={`block text-[8px] mt-1.5 font-bold ${isUser ? 'text-sky-200 text-right' : 'text-gray-400'}`}>
                      {m.timestamp}
                    </span>
                  </div>
                </div>
              );
            })}

            {isTyping && (
              <div className="flex justify-start">
                <div className="bg-white border border-gray-100 rounded-2xl p-3 text-xs max-w-[85%] rounded-tl-none shadow-xs">
                  <div className="flex gap-1.5 py-1">
                    <span className="w-1.5 h-1.5 bg-sky-400 rounded-full animate-bounce"></span>
                    <span className="w-1.5 h-1.5 bg-sky-400 rounded-full animate-bounce delay-100"></span>
                    <span className="w-1.5 h-1.5 bg-sky-400 rounded-full animate-bounce delay-200"></span>
                  </div>
                </div>
              </div>
            )}
            <div ref={chatEndRef} />
          </div>

          {/* Input field actions */}
          <div className="p-3 border-t border-gray-100 flex items-center gap-2 bg-white">
            <input
              type="text"
              value={inputVal}
              onChange={(e) => setInputVal(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') sendMessage();
              }}
              placeholder="Ask about Markups, COD, PTA etc..."
              className="flex-1 text-xs px-3.5 py-2.5 bg-gray-50 border border-gray-200 rounded-2xl outline-none focus:bg-white focus:border-sky-500 transition-all"
            />
            <button
              onClick={() => sendMessage()}
              className="bg-sky-600 hover:bg-sky-700 text-white p-2.5 rounded-full shadow-md shadow-sky-100 cursor-pointer transition-colors"
            >
              <Send className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
