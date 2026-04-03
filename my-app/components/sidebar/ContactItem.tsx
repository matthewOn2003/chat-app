"use client";

import Link from 'next/link';
import { useParams } from 'next/navigation';
import { useSyncExternalStore } from 'react';
import { Contact } from '../../types/chat';
import { Avatar, Badge } from '../ui/atoms';
import { formatChatTime } from '../../lib/utils';
import { cn } from '../../lib/utils';
import { motion } from 'framer-motion';

// 1. 定义订阅器和快照函数（放在组件外，避免重复创建）
const subscribe = () => () => {}; 
const getSnapshot = () => true;      // 客户端渲染时返回 true
const getServerSnapshot = () => false; // 服务端渲染时返回 false

export default function ContactItem({ contact }: { contact: Contact }) {
  const params = useParams();
  const isActive = params.chatId === contact.id;

  // 2. 核心修复：使用 React 官方推荐的同步存储 Hook
  // 它能感知是在服务器还是客户端，且不会触发 useEffect 的级联渲染警告
  const isClient = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  return (
    <Link href={`/${contact.id}`}>
      <motion.div
        whileHover={{ backgroundColor: "rgba(241, 245, 249, 1)" }}
        className={cn(
          "flex items-center gap-3 px-4 py-3 cursor-pointer transition-colors relative",
          isActive ? "bg-blue-50 border-r-4 border-blue-600" : "bg-transparent"
        )}
      >
        <Avatar src={contact.avatar} fallback={contact.name} isOnline={contact.isOnline} />
        
        <div className="flex-1 min-w-0">
          <div className="flex justify-between items-center mb-0.5">
            <h4 className={cn("text-sm font-semibold truncate", isActive ? "text-blue-900" : "text-slate-900")}>
              {contact.name}
            </h4>
            
            {/* 3. 只有客户端确定后才渲染时间，否则留空或占位，配合 suppressHydrationWarning 彻底消音 */}
            <span 
              className="text-[10px] text-slate-400 font-medium" 
              suppressHydrationWarning
            >
              {isClient ? formatChatTime(contact.lastActive) : '--:--'}
            </span>
          </div>
          
          <p className="text-xs text-slate-500 truncate pr-4">
            {contact.lastMessage || "No messages yet"}
          </p>
        </div>

        <div className="absolute right-4 bottom-3">
          <Badge count={contact.unreadCount} />
        </div>
      </motion.div>
    </Link>
  );
}