import { useEffect, useRef } from 'react';
import { VirtuosoHandle } from 'react-virtuoso';

export function useChatScroll(dependency: number) {
  const virtuosoRef = useRef<VirtuosoHandle>(null);

  useEffect(() => {
    // 延迟执行以确保 DOM 渲染完成
    const timer = setTimeout(() => {
      virtuosoRef.current?.scrollToIndex({
        index: 'LAST',
        behavior: 'smooth',
      });
    }, 100);
    return () => clearTimeout(timer);
  }, [dependency]);

  return virtuosoRef;
}