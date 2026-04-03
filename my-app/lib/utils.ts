import { format, isToday, isYesterday } from 'date-fns';

export function formatChatTime(date: Date) {
  if (isToday(date)) {
    return format(date, 'HH:mm');
  }
  if (isYesterday(date)) {
    return 'Yesterday';
  }
  return format(date, 'MMM d');
}

// 顺便加一个 Tailwind 类合并工具，后续 UI 组件必用
import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}