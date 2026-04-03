import { useChatStore } from '../store/useChatStore';
import { useContactStore } from '../store/useContactStore';

export function useChatActions(chatId: string) {
  const sendMessage = useChatStore((state) => state.sendMessage);
  const updateLastMessage = useContactStore((state) => state.updateLastMessage);

  const handleSend = (content: string) => {
    if (!content.trim()) return;
    sendMessage(chatId, content);
    updateLastMessage(chatId, content);
  };

  return { handleSend };
}