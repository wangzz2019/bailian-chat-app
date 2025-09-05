'use client';

import React from 'react';
import { MessageItemProps } from '@/types';
import { cn } from '@/lib/utils';
import { User, Bot, AlertCircle, Clock } from 'lucide-react';

export const MessageItem: React.FC<MessageItemProps> = ({ message }) => {
  const isUser = message.role === 'user';
  const isError = message.status === 'error';
  const isSending = message.status === 'sending';

  return (
    <div className={cn(
      'flex gap-3 p-4',
      isUser ? 'flex-row-reverse' : 'flex-row'
    )}>
      {/* 头像 */}
      <div className={cn(
        'flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center',
        isUser 
          ? 'bg-blue-500 text-white' 
          : isError 
            ? 'bg-red-500 text-white' 
            : 'bg-gray-500 text-white'
      )}>
        {isUser ? (
          <User size={16} />
        ) : isError ? (
          <AlertCircle size={16} />
        ) : (
          <Bot size={16} />
        )}
      </div>

      {/* 消息内容 */}
      <div className={cn(
        'flex flex-col gap-1 max-w-[80%]',
        isUser ? 'items-end' : 'items-start'
      )}>
        {/* 消息气泡 */}
        <div className={cn(
          'px-4 py-2 rounded-lg break-words message-shadow',
          isUser
            ? 'bg-blue-500 text-white'
            : isError
              ? 'bg-red-50 text-red-800 border border-red-200'
              : 'bg-gray-100 text-gray-900'
        )}>
          {message.content}
        </div>

        {/* 时间戳和状态 */}
        <div className={cn(
          'flex items-center gap-1 text-xs text-gray-500',
          isUser ? 'flex-row-reverse' : 'flex-row'
        )}>
          <span>
            {message.timestamp.toLocaleTimeString('zh-CN', {
              hour: '2-digit',
              minute: '2-digit'
            })}
          </span>
          
          {isSending && (
            <>
              <Clock size={12} className="animate-spin" />
              <span>发送中...</span>
            </>
          )}
          
          {isError && (
            <>
              <AlertCircle size={12} className="text-red-500" />
              <span className="text-red-500">发送失败</span>
            </>
          )}
        </div>
      </div>
    </div>
  );
};