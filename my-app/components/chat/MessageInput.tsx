"use client";

import { useState, KeyboardEvent } from 'react';
import { SendHorizonal } from 'lucide-react';

export default function MessageInput({ onSend }: { onSend: (val: string) => void }) {
  const [text, setText] = useState('');

  const submit = () => {
    if (text.trim()) {
      onSend(text);
      setText('');
    }
  };

  const handleKeyDown = (e: KeyboardEvent) => {
    if (e.key === 'Enter') {
      if (e.altKey || e.shiftKey) {
        // 允许换行，不操作即默认行为
      } else {
        e.preventDefault();
        submit();
      }
    }
  };

  return (
    <div className="p-4 bg-white border-t border-slate-200">
      <div className="flex items-end gap-2 max-w-6xl mx-auto bg-slate-50 rounded-2xl p-2 border border-slate-200 focus-within:border-blue-400 transition-colors">
        <textarea
          rows={1}
          placeholder="Type a message... (Enter to send, Alt+Enter for new line)"
          className="flex-1 bg-transparent border-none focus:ring-0 resize-none py-2 px-3 text-sm max-h-32"
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={handleKeyDown}
        />
        <button
          onClick={submit}
          disabled={!text.trim()}
          className="p-2 bg-blue-600 text-white rounded-xl hover:bg-blue-700 disabled:opacity-50 disabled:hover:bg-blue-600 transition-all"
        >
          <SendHorizonal className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
}