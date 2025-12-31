
import React from 'react';
import { Message } from '../types';

interface ChatBubbleProps {
  message: Message;
}

const ChatBubble: React.FC<ChatBubbleProps> = ({ message }) => {
  const isAssistant = message.role === 'assistant';

  return (
    <div className={`flex w-full mb-4 ${isAssistant ? 'justify-start' : 'justify-end'} animate-fadeIn`}>
      <div 
        className={`
          max-w-[80%] md:max-w-[70%] px-5 py-4 rounded-3xl shadow-sm text-base transition-all
          ${isAssistant 
            ? 'bg-white text-slate-900 rounded-bl-none border border-slate-100' 
            : 'bg-emerald-800 text-white rounded-br-none shadow-emerald-100 shadow-md'
          }
        `}
      >
        <p className="leading-relaxed font-medium whitespace-pre-wrap">{message.text}</p>
        <div className="flex items-center mt-2 gap-2 opacity-40">
           <span className={`text-[10px] font-bold uppercase tracking-wider ${isAssistant ? 'text-slate-500' : 'text-emerald-50'}`}>
             {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
           </span>
           {isAssistant && <i className="fa-solid fa-dharmachakra text-[8px] text-blue-600"></i>}
        </div>
      </div>
    </div>
  );
};

export default ChatBubble;
