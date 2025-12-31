
import React, { useState, useEffect, useRef } from 'react';
import { Message, Role } from '../types';
import ChatBubble from '../components/ChatBubble';
import InputArea from '../components/InputArea';

const ChatInterface: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [step, setStep] = useState(0);
  const [userData, setUserData] = useState<Record<string, string>>({});
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  const botResponses = [
    "Namaste! I am your SchemeSetu assistant. I'll help you find government schemes you qualify for. What is your full name?",
    (name: string) => `Nice to meet you, ${name}! How old are you?`,
    "Thank you. What is your current profession? (e.g., Farmer, Student, Laborer, etc.)",
    "Understood. What is your approximate annual family income?",
    "Finally, which State or UT do you reside in?",
    "Processing your details... One moment please."
  ];

  useEffect(() => {
    // Initial greeting
    const initialMsg: Message = {
      id: '1',
      role: 'assistant',
      text: botResponses[0] as string,
      timestamp: new Date()
    };
    setMessages([initialMsg]);
  }, []);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const handleSendMessage = (text: string) => {
    const userMsg: Message = {
      id: Date.now().toString(),
      role: 'user',
      text,
      timestamp: new Date()
    };
    
    setMessages(prev => [...prev, userMsg]);
    setIsTyping(true);

    // Simulated rule-based logic
    setTimeout(() => {
      const nextStep = step + 1;
      let botText = "";

      if (nextStep === 1) {
        botText = (botResponses[1] as Function)(text);
        setUserData(prev => ({ ...prev, name: text }));
      } else if (nextStep < botResponses.length - 1) {
        botText = botResponses[nextStep] as string;
      } else {
        botText = "Thank you for providing your details! Based on your profile, you may be eligible for: \n\n1. PM Kisan Samman Nidhi\n2. Ayushman Bharat Health Cover\n3. PM Awas Yojana\n\nYou can view more details in the 'Schemes' section.";
      }

      const botMsg: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        text: botText,
        timestamp: new Date()
      };

      setMessages(prev => [...prev, botMsg]);
      setStep(nextStep);
      setIsTyping(false);
    }, 1200);
  };

  return (
    <div className="flex flex-col h-[calc(100vh-80px)] max-w-4xl mx-auto bg-white sm:shadow-2xl sm:my-4 sm:rounded-[2.5rem] overflow-hidden border border-slate-100 relative">
      <div className="bg-emerald-900 p-6 text-white flex items-center justify-between shadow-md relative z-10">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-white flex items-center justify-center shadow-lg">
             <i className="fa-solid fa-dharmachakra text-blue-700 text-xl animate-spin-slow"></i>
          </div>
          <div>
            <h2 className="text-xl font-black tracking-tight">SchemeSetu Assistant</h2>
            <div className="flex items-center gap-1.5 opacity-70">
              <span className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse"></span>
              <span className="text-[10px] font-bold uppercase tracking-widest">Active Support</span>
            </div>
          </div>
        </div>
        <i className="fa-solid fa-shield-halved text-emerald-400 text-xl opacity-30"></i>
      </div>

      <div 
        ref={scrollRef}
        className="flex-1 overflow-y-auto p-6 space-y-2 no-scrollbar bg-slate-50/50"
      >
        {messages.map(msg => (
          <ChatBubble key={msg.id} message={msg} />
        ))}
        {isTyping && (
          <div className="flex justify-start animate-fadeIn">
            <div className="bg-white px-5 py-4 rounded-3xl rounded-bl-none border border-slate-100 shadow-sm flex gap-1">
              <span className="w-1.5 h-1.5 bg-slate-300 rounded-full animate-bounce"></span>
              <span className="w-1.5 h-1.5 bg-slate-300 rounded-full animate-bounce [animation-delay:0.2s]"></span>
              <span className="w-1.5 h-1.5 bg-slate-300 rounded-full animate-bounce [animation-delay:0.4s]"></span>
            </div>
          </div>
        )}
      </div>

      <InputArea onSendMessage={handleSendMessage} disabled={isTyping} />
    </div>
  );
};

export default ChatInterface;
