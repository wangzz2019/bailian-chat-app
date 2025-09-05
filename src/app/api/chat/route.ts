import { NextRequest, NextResponse } from 'next/server';
import axios from 'axios';
import { ChatRequest, ChatResponse } from '@/types';

export async function POST(request: NextRequest) {
  try {
    const { message, conversationId, systemPrompt }: ChatRequest = await request.json();
    
    console.log('Received request data:', {
      messageLength: message?.length || 0,
      hasConversationId: !!conversationId,
      systemPrompt: systemPrompt,
      hasSystemPrompt: !!(systemPrompt && systemPrompt.trim())
    });

    // 验证输入
    if (!message || message.trim().length === 0) {
      return NextResponse.json(
        { 
          success: false, 
          error: '消息内容不能为空' 
        },
        { status: 400 }
      );
    }

    // 检查环境变量
    const apiKey = process.env.BAILIAN_API_KEY;
    const endpoint = process.env.BAILIAN_ENDPOINT;
    const model = process.env.BAILIAN_MODEL;

    if (!apiKey || !endpoint || !model) {
      console.error('Missing environment variables:', { apiKey: !!apiKey, endpoint: !!endpoint, model: !!model });
      return NextResponse.json(
        { 
          success: false, 
          error: '服务器配置错误' 
        },
        { status: 500 }
      );
    }

    // 构建请求数据
    const messages = [];
    
    // 如果有 system prompt，添加到消息列表的开头
    if (systemPrompt && systemPrompt.trim()) {
      messages.push({
        role: 'system',
        content: systemPrompt.trim()
      });
    }
    
    // 添加用户消息
    messages.push({
      role: 'user',
      content: message
    });

    const requestData = {
      model,
      messages,
      temperature: 0.7,
      max_tokens: 1000,
      stream: false
    };

    console.log('Sending request to Bailian API:', {
      endpoint,
      model,
      messageLength: message.length,
      hasSystemPrompt: !!(systemPrompt && systemPrompt.trim()),
      messageCount: messages.length
    });

    // 调用阿里云百炼API
    const response = await axios.post(
      `${endpoint}/v1/chat/completions`,
      requestData,
      {
        headers: {
          'Authorization': `Bearer ${apiKey}`,
          'Content-Type': 'application/json'
        },
        timeout: 30000 // 30秒超时
      }
    );

    // 处理API响应
    const data = response.data;
    
    if (!data.choices || !data.choices[0] || !data.choices[0].message) {
      console.error('Invalid API response format:', data);
      return NextResponse.json(
        { 
          success: false, 
          error: 'API响应格式错误' 
        },
        { status: 500 }
      );
    }

    const aiMessage = data.choices[0].message.content;
    const newConversationId = conversationId || `conv_${Date.now()}`;

    const responseData: ChatResponse = {
      success: true,
      data: {
        message: aiMessage,
        conversationId: newConversationId,
        usage: data.usage ? {
          promptTokens: data.usage.prompt_tokens || 0,
          completionTokens: data.usage.completion_tokens || 0,
          totalTokens: data.usage.total_tokens || 0
        } : undefined
      }
    };

    console.log('API call successful:', {
      conversationId: newConversationId,
      responseLength: aiMessage.length,
      usage: responseData.data.usage
    });

    return NextResponse.json(responseData);

  } catch (error) {
    console.error('Chat API error:', error);

    // 处理不同类型的错误
    if (axios.isAxiosError(error)) {
      const status = error.response?.status;
      const errorMessage = error.response?.data?.error?.message || error.message;
      
      if (status === 401) {
        return NextResponse.json(
          { 
            success: false, 
            error: 'API密钥无效，请检查配置' 
          },
          { status: 401 }
        );
      }
      
      if (status === 429) {
        return NextResponse.json(
          { 
            success: false, 
            error: 'API调用频率超限，请稍后重试' 
          },
          { status: 429 }
        );
      }

      if (error.code === 'ECONNABORTED') {
        return NextResponse.json(
          { 
            success: false, 
            error: '请求超时，请重试' 
          },
          { status: 408 }
        );
      }

      console.error('Axios error details:', {
        status,
        data: error.response?.data,
        message: errorMessage
      });

      return NextResponse.json(
        { 
          success: false, 
          error: `API调用失败: ${errorMessage}` 
        },
        { status: status || 500 }
      );
    }

    // 其他错误
    return NextResponse.json(
      { 
        success: false, 
        error: '服务器内部错误，请稍后重试' 
      },
      { status: 500 }
    );
  }
}

// 支持OPTIONS请求，用于CORS
export async function OPTIONS() {
  return new NextResponse(null, {
    status: 200,
    headers: {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
    },
  });
}