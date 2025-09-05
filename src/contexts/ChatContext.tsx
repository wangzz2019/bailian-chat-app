'use client';

import React, { createContext, useContext, useState, useCallback, ReactNode } from 'react';
import axios from 'axios';
import { Message, ChatContextType, ChatResponse } from '@/types';

const ChatContext = createContext<ChatContextType | undefined>(undefined);

export const useChatContext = () => {
  const context = useContext(ChatContext);
  if (!context) {
    throw new Error('useChatContext must be used within a ChatProvider');
  }
  return context;
};

interface ChatProviderProps {
  children: ReactNode;
}

export const ChatProvider: React.FC<ChatProviderProps> = ({ children }) => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [systemPrompt, setSystemPrompt] = useState<string>('');
  
  // 调试用：监听 systemPrompt 变化
  React.useEffect(() => {
    console.log('SystemPrompt changed:', systemPrompt);
  }, [systemPrompt]);

  const sendMessage = useCallback(async (content: string) => {
    if (!content.trim()) return;

    // 创建用户消息
    const userMessage: Message = {
      id: `user_${Date.now()}`,
      role: 'user',
      content: content.trim(),
      timestamp: new Date(),
      status: 'sending'
    };

    // 添加用户消息到列表
    setMessages(prev => [...prev, userMessage]);
    setIsLoading(true);
    setError(null);

    try {
      // 更新用户消息状态为已发送
      setMessages(prev => 
        prev.map(msg => 
          msg.id === userMessage.id 
            ? { ...msg, status: 'sent' as const }
            : msg
        )
      );

      // 调用 API
      console.log('Sending message with systemPrompt:', {
        messageLength: content.length,
        systemPrompt: systemPrompt,
        hasSystemPrompt: !!(systemPrompt && systemPrompt.trim())
      });
      
      const response = await axios.post<ChatResponse>('/api/chat', {
        message: content,
        systemPrompt: systemPrompt.trim() || undefined
      });

      if (!response.data.success) {
        throw new Error(response.data.error || '发送消息失败');
      }

      // 创建 AI 回复消息
      const aiMessage: Message = {
        id: `ai_${Date.now()}`,
        role: 'assistant',
        content: response.data.data.message,
        timestamp: new Date(),
        status: 'sent'
      };

      // 添加 AI 消息到列表
      setMessages(prev => [...prev, aiMessage]);

    } catch (err) {
      console.error('发送消息错误:', err);
      
      let errorMessage = '发送消息失败，请重试';
      
      if (axios.isAxiosError(err)) {
        if (err.response?.data?.error) {
          errorMessage = err.response.data.error;
        } else if (err.code === 'ECONNABORTED') {
          errorMessage = '请求超时，请检查网络连接';
        } else if (!err.response) {
          errorMessage = '网络连接失败，请检查网络';
        }
      }

      setError(errorMessage);

      // 更新用户消息状态为错误
      setMessages(prev => 
        prev.map(msg => 
          msg.id === userMessage.id 
            ? { ...msg, status: 'error' as const }
            : msg
        )
      );

      // 添加错误消息
      const errorMsg: Message = {
        id: `error_${Date.now()}`,
        role: 'assistant',
        content: `抱歉，${errorMessage}`,
        timestamp: new Date(),
        status: 'error'
      };

      setMessages(prev => [...prev, errorMsg]);
    } finally {
      setIsLoading(false);
    }
  }, [systemPrompt]); // 添加 systemPrompt 依赖

  const clearMessages = useCallback(() => {
    setMessages([]);
    setError(null);
  }, []);

  const value: ChatContextType = {
    messages,
    isLoading,
    systemPrompt,
    setSystemPrompt,
    sendMessage,
    clearMessages,
    error
  };

  return (
    <ChatContext.Provider value={value}>
      {children}
    </ChatContext.Provider>
  );
};