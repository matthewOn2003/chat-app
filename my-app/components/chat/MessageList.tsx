"use client";

import { Virtuoso } from 'react-virtuoso';
import { Message } from '../../types/chat';
import ChatBubble from './ChatBubble';
import { useChatScroll } from '../../hooks/useChatScroll';

export default function MessageList({ messages }: { messages: Message[] }) {
  const virtuosoRef = useChatScroll(messages.length);

  return (
    <div className="flex-1 w-full">
      <Virtuoso
        ref={virtuosoRef}
        data={messages}
        initialTopMostItemIndex={messages.length - 1}
        itemContent={(_index, message) => <ChatBubble message={message} />}
        followOutput="auto"
        alignToBottom
        className="no-scrollbar"
      />
    </div>
  );
}