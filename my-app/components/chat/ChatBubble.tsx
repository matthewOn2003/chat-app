import { Message } from '../../types/chat';
import { CURRENT_USER_ID } from '../../constants/mock-users';
import { formatChatTime, cn } from '../../lib/utils';
import { motion } from 'framer-motion';

export default function ChatBubble({ message }: { message: Message }) {
  const isMe = message.senderId === CURRENT_USER_ID;

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className={cn("flex w-full mb-4 px-4", isMe ? "justify-end" : "justify-start")}
    >
      <div className={cn(
        "max-w-[70%] rounded-2xl px-4 py-2 shadow-sm relative",
        isMe ? "bg-blue-600 text-white rounded-tr-none" : "bg-white text-slate-800 rounded-tl-none border border-slate-100"
      )}>
        <p className="text-sm leading-relaxed whitespace-pre-wrap break-words">
          {message.content}
        </p>
        <div className={cn(
          "text-[10px] mt-1 flex items-center gap-1",
          isMe ? "text-blue-100 justify-end" : "text-slate-400 justify-start"
        )}>
          {formatChatTime(message.timestamp)}
          {isMe && <span className="opacity-70">· {message.status}</span>}
        </div>
      </div>
    </motion.div>
  );
}