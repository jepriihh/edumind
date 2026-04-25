'use client';

import { useState, useEffect, useRef } from 'react';
import ChatBubble from '@/components/ChatBubble';
import { chatbotResponses } from '@/data/dummy';

export default function ChatbotPage() {
  const [messages, setMessages] = useState<Array<{ text: string; isBot: boolean }>>([
    { text: 'Halo! Aku EduMind, bagaimana kabarmu hari ini? 😊', isBot: true },
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const getBotResponse = (userMessage: string): string => {
    const lowerMessage = userMessage.toLowerCase();

    if (
      lowerMessage.includes('stres') ||
      lowerMessage.includes('tertekan') ||
      lowerMessage.includes('tertekan')
    ) {
      return chatbotResponses.stressed[
        Math.floor(Math.random() * chatbotResponses.stressed.length)
      ];
    }

    if (
      lowerMessage.includes('khawatir') ||
      lowerMessage.includes('cemas') ||
      lowerMessage.includes('gelisah')
    ) {
      return chatbotResponses.anxious[
        Math.floor(Math.random() * chatbotResponses.anxious.length)
      ];
    }

    if (
      lowerMessage.includes('senang') ||
      lowerMessage.includes('bahagia') ||
      lowerMessage.includes('gembira')
    ) {
      return chatbotResponses.happy[
        Math.floor(Math.random() * chatbotResponses.happy.length)
      ];
    }

    return chatbotResponses.default[
      Math.floor(Math.random() * chatbotResponses.default.length)
    ];
  };

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    // Add user message
    setMessages([...messages, { text: input, isBot: false }]);
    setInput('');
    setIsLoading(true);

    // Simulate bot response delay
    setTimeout(() => {
      const botResponse = getBotResponse(input);
      setMessages((prev) => [...prev, { text: botResponse, isBot: true }]);
      setIsLoading(false);
    }, 800);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-cyan-50 dark:from-slate-950 dark:via-black dark:to-slate-900 flex flex-col pt-6 pb-32 md:pb-12">
      {/* Header */}
      <div className="px-6 mb-6 flex-shrink-0">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
          💬 Chat dengan EduMind
        </h1>
        <p className="text-gray-600 dark:text-gray-400">
          Ceritakan perasaanmu, aku siap mendengarkan 👂
        </p>
      </div>

      {/* Messages Container */}
      <div className="flex-1 overflow-y-auto px-6 space-y-4 max-w-2xl mx-auto w-full">
        {messages.map((message, idx) => (
          <ChatBubble key={idx} message={message.text} isBot={message.isBot} />
        ))}
        {isLoading && (
          <div className="flex justify-start">
            <div className="bg-blue-100 dark:bg-blue-900 px-4 py-3 rounded-2xl rounded-bl-none">
              <div className="flex gap-2">
                <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce"></div>
                <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></div>
              </div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Section */}
      <div className="px-6 pt-6 pb-6 bg-white dark:bg-slate-900 border-t border-gray-200 dark:border-slate-700 max-w-2xl mx-auto w-full">
        <form onSubmit={handleSendMessage} className="flex gap-3">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ketik pesan kamu..."
            className="flex-1 px-4 py-3 rounded-2xl border border-gray-200 dark:border-slate-600 bg-gray-50 dark:bg-slate-800 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 dark:focus:ring-blue-800"
          />
          <button
            type="submit"
            disabled={isLoading || !input.trim()}
            className="bg-blue-500 hover:bg-blue-600 disabled:bg-gray-400 text-white font-semibold px-6 py-3 rounded-2xl transition-colors"
          >
            Kirim
          </button>
        </form>
        <p className="text-xs text-gray-500 dark:text-gray-400 mt-2 text-center">
          Aku di sini untuk mendukungmu 💙
        </p>
      </div>
    </div>
  );
}
