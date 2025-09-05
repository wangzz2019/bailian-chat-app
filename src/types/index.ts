// 消息相关类型
export interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
  status: 'sending' | 'sent' | 'error';
}

// API 请求/响应类型
export interface ChatRequest {
  message: string;
  conversationId?: string;
  systemPrompt?: string;
}

export interface ChatResponse {
  success: boolean;
  data: {
    message: string;
    conversationId: string;
    usage?: {
      promptTokens: number;
      completionTokens: number;
      totalTokens: number;
    };
  };
  error?: string;
}

// 聊天上下文类型
export interface ChatContextType {
  messages: Message[];
  isLoading: boolean;
  systemPrompt: string;
  setSystemPrompt: (prompt: string) => void;
  sendMessage: (content: string) => Promise<void>;
  clearMessages: () => void;
  error: string | null;
}

// 阿里云百炼API配置类型
export interface BailianConfig {
  apiKey: string;
  endpoint: string;
  model: string;
  region: string;
}

// 组件Props类型
export interface ChatContainerProps {
  initialMessages?: Message[];
}

export interface MessageListProps {
  messages: Message[];
  isLoading: boolean;
}

export interface MessageInputProps {
  onSendMessage: (content: string) => void;
  isLoading: boolean;
  disabled?: boolean;
}

export interface MessageItemProps {
  message: Message;
}