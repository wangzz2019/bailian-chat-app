'use client';

import React from 'react';
import { ChatContainerProps } from '@/types';
import { useChatContext } from '@/contexts/ChatContext';
import { MessageList } from './MessageList';
import { MessageInput } from './MessageInput';
import { SystemPromptConfig } from './SystemPromptConfig';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Trash2, RefreshCw } from 'lucide-react';

export const ChatContainer: React.FC<ChatContainerProps> = ({ initialMessages = [] }) => {
  const { messages, isLoading, sendMessage, clearMessages, error } = useChatContext();
  
  // 从环境变量获取模型名称
  const modelName = process.env.NEXT_PUBLIC_MODEL_NAME || 'qwen-plus-character-ja';

  // 如果有初始消息且当前消息为空，可以在这里设置初始消息
  React.useEffect(() => {
    if (initialMessages.length > 0 && messages.length === 0) {
      // 这里可以设置初始消息，但由于我们的context设计，暂时不实现
    }
  }, [initialMessages, messages.length]);

  return (
    <div className="flex flex-col h-full">
      {/* 头部 */}
      <div className="border-b bg-white p-4">
        <div className="flex items-center justify-between max-w-4xl mx-auto">
          <div>
            <h1 className="text-xl font-semibold text-gray-900">
              百炼对话助手
            </h1>
            <p className="text-sm text-gray-500">
              基于 {modelName} 模型
            </p>
          </div>
          
          <div className="flex gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => window.location.reload()}
              disabled={isLoading}
            >
              <RefreshCw size={16} className="mr-1" />
              刷新
            </Button>
            
            <Button
              variant="outline"
              size="sm"
              onClick={clearMessages}
              disabled={isLoading || messages.length === 0}
            >
              <Trash2 size={16} className="mr-1" />
              清空
            </Button>
          </div>
        </div>
      </div>

      {/* System Prompt 配置 */}
      <SystemPromptConfig />

      {/* 消息列表区域 */}
      <div className="flex-1 overflow-hidden">
        <div className="h-full max-w-4xl mx-auto">
          <MessageList messages={messages} isLoading={isLoading} />
        </div>
      </div>

      {/* 错误提示 */}
      {error && (
        <div className="border-t border-red-200 bg-red-50 p-3">
          <div className="max-w-4xl mx-auto">
            <p className="text-sm text-red-600">{error}</p>
          </div>
        </div>
      )}

      {/* 输入区域 */}
      <MessageInput
        onSendMessage={sendMessage}
        isLoading={isLoading}
      />
    </div>
  );
};