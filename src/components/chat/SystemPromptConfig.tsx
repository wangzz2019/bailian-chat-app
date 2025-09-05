'use client';

import React, { useState } from 'react';
import { useChatContext } from '@/contexts/ChatContext';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Separator } from '@/components/ui/separator';
import { Settings, Save, RotateCcw } from 'lucide-react';

export const SystemPromptConfig: React.FC = () => {
  const { systemPrompt, setSystemPrompt } = useChatContext();
  const [isExpanded, setIsExpanded] = useState(false);
  const [tempPrompt, setTempPrompt] = useState(systemPrompt);

  const handleSave = () => {
    console.log('Saving systemPrompt:', tempPrompt);
    setSystemPrompt(tempPrompt);
    setIsExpanded(false);
  };

  const handleReset = () => {
    setTempPrompt('');
    setSystemPrompt('');
  };

  const handleCancel = () => {
    setTempPrompt(systemPrompt);
    setIsExpanded(false);
  };

  React.useEffect(() => {
    setTempPrompt(systemPrompt);
  }, [systemPrompt]);

  if (!isExpanded) {
    return (
      <div className="flex items-center justify-between p-3 bg-gray-50 border-b">
        <div className="flex items-center gap-3">
          <Settings size={16} className="text-gray-600" />
          <span className="text-sm font-medium text-gray-700">System Prompt</span>
          {systemPrompt && (
            <span className="text-xs text-green-600 bg-green-100 px-2 py-1 rounded">
              已配置
            </span>
          )}
        </div>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => setIsExpanded(true)}
          className="text-gray-600 hover:text-gray-900"
        >
          配置
        </Button>
      </div>
    );
  }

  return (
    <Card className="m-4">
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center gap-2 text-lg">
          <Settings size={20} />
          System Prompt 配置
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <label className="text-sm font-medium text-gray-700">
            System Prompt
          </label>
          <textarea
            value={tempPrompt}
            onChange={(e) => setTempPrompt(e.target.value)}
            placeholder="输入系统提示词，用于指导AI的回答风格和行为..."
            className="w-full h-24 p-3 border border-gray-300 rounded-md resize-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm"
          />
          <p className="text-xs text-gray-500">
            System Prompt 会影响AI的回答风格和行为。留空则使用默认设置。
          </p>
        </div>

        <Separator />

        <div className="flex gap-2 justify-end">
          <Button
            variant="outline"
            size="sm"
            onClick={handleReset}
            className="flex items-center gap-1"
          >
            <RotateCcw size={14} />
            重置
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={handleCancel}
          >
            取消
          </Button>
          <Button
            size="sm"
            onClick={handleSave}
            className="flex items-center gap-1"
          >
            <Save size={14} />
            保存
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};