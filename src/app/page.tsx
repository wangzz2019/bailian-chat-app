'use client';

import { ChatProvider } from '@/contexts/ChatContext';
import { ChatContainer } from '@/components/chat/ChatContainer';

export default function Home() {
  return (
    <ChatProvider>
      <div className="h-screen bg-gray-50">
        <ChatContainer />
      </div>
    </ChatProvider>
  );
}
