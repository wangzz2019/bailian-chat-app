'use client';

import React, { useEffect, useRef } from 'react';
import { MessageListProps } from '@/types';
import { MessageItem } from './MessageItem';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';
import { Loader2 } from 'lucide-react';

export const MessageList: React.FC<MessageListProps> = ({ messages, isLoading }) => {
  const bottomRef = useRef<HTMLDivElement>(null);

  // 自动滚动到底部
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  if (messages.length === 0 && !isLoading) {
    return (
      <div className="flex-1 flex items-center justify-center text-gray-500">
        <div className="text-center">
          <h3 className="text-lg font-medium mb-2">欢迎使用百炼对话助手</h3>
          <p className="text-sm">发送消息开始与 AI 对话</p>
        </div>
      </div>
    );
  }

  return (
    <ScrollArea className="flex-1 w-full">
      <div className="space-y-0">
        {messages.map((message, index) => (
          <React.Fragment key={message.id}>
            <MessageItem message={message} />
            {index < messages.length - 1 && (
              <Separator className="my-2" />
            )}
          </React.Fragment>
        ))}
        
        {isLoading && (
          <>
            {messages.length > 0 && <Separator className="my-2" />}
            <div className="flex gap-3 p-4">
              <div className="flex-shrink-0 w-8 h-8 rounded-full bg-gray-500 text-white flex items-center justify-center">
                <Loader2 size={16} className="animate-spin" />
              </div>
              <div className="flex flex-col gap-1">
                <div className="px-4 py-2 bg-gray-100 text-gray-900 rounded-lg">
                  <div className="flex items-center gap-2">
                    <div className="flex space-x-1">
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                    </div>
                    <span className="text-sm text-gray-500">AI 正在思考...</span>
                  </div>
                </div>
              </div>
            </div>
          </>
        )}
        
        <div ref={bottomRef} />
      </div>
    </ScrollArea>
  );
};