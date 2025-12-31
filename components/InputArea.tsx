
import React, { useState, FormEvent, KeyboardEvent } from 'react';

interface InputAreaProps {
  onSendMessage: (text: string) => void;
  disabled?: boolean;
}

const InputArea: React.FC<InputAreaProps> = ({ onSendMessage, disabled }) => {
  const [inputValue, setInputValue] = useState('');

  const handleSubmit = (e?: FormEvent) => {
    if (e) e.preventDefault();
    if (inputValue.trim() && !disabled) {
      onSendMessage(inputValue.trim());
      setInputValue('');
    }
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleSubmit();
    }
  };

  return (
    <div className="bg-white border-t border-slate-200 p-4 sticky bottom-0 z-20 w-full max-w-4xl mx-auto rounded-t-3xl shadow-[0_-10px_25px_-5px_rgba(0,0,0,0.05)]">
      <form onSubmit={handleSubmit} className="flex items-center gap-3 relative">
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Enter your response..."
          disabled={disabled}
          className="
            flex-1 bg-slate-50 border-2 border-slate-100 focus:border-emerald-600 focus:bg-white
            rounded-2xl px-6 py-4 text-slate-900 placeholder:text-slate-400 font-medium
            transition-all outline-none text-base w-full shadow-sm disabled:opacity-50
          "
        />
        <button
          type="submit"
          disabled={!inputValue.trim() || disabled}
          className="
            bg-emerald-800 hover:bg-emerald-900 disabled:bg-slate-200 disabled:text-slate-400
            text-white h-14 w-14 rounded-2xl flex items-center justify-center 
            transition-all transform active:scale-95 shadow-lg disabled:shadow-none
          "
          aria-label="Send message"
        >
          <i className="fa-solid fa-paper-plane text-xl"></i>
        </button>
      </form>
    </div>
  );
};

export default InputArea;
