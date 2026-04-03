"use client";

import { useParams } from 'next/navigation';
import { useChatStore } from '../../../store/useChatStore';
import { useContactStore } from '../../../store/useContactStore';
import { useChatActions } from '../../../hooks/useChatActions';
import MessageList from '../../../components/chat/MessageList';
import MessageInput from '../../../components/chat/MessageInput';
import { Avatar } from '../../../components/ui/atoms';

// 1. 在组件外定义一个静态空数组，确保引用地址永远不变
const EMPTY_MESSAGES: string[] = [];

export default function ChatDetailPage() {
  const { chatId } = useParams() as { chatId: string };
  
  // 2. 修复联系人选择器：虽然这里不是数组，但也建议保持逻辑简洁
  const contact = useContactStore((state) => 
    state.contacts.find(c => c.id === chatId)
  );
  
  // 3. 修复消息选择器：使用外部静态变量
  const messages = useChatStore((state) => 
    state.messages[chatId] || EMPTY_MESSAGES
  );
  
  const { handleSend } = useChatActions(chatId);

  if (!contact) return <div className="p-8 text-slate-500">Conversation not found.</div>;

  return (
    <div className="flex flex-col h-full bg-slate-50">
      {/* Header */}
      <header className="h-16 border-b border-slate-200 bg-white/80 backdrop-blur-sm px-6 flex items-center justify-between z-10 shrink-0">
        <div className="flex items-center gap-3">
          <Avatar src={contact.avatar} fallback={contact.name} isOnline={contact.isOnline} />
          <div>
            <h3 className="font-bold text-slate-800 leading-none">{contact.name}</h3>
            <span className="text-[10px] text-slate-400">
              {contact.isOnline ? 'Active now' : 'Away'}
            </span>
          </div>
        </div>
      </header>

      {/* Messages */}
      <div className="flex-1 overflow-hidden relative flex flex-col">
        <MessageList messages={messages} />
      </div>

      {/* Input */}
      <div className="shrink-0">
        <MessageInput onSend={handleSend} />
      </div>
    </div>
  );
}