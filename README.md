# 百炼对话助手

基于阿里云百炼平台 qwen-plus-character-ja 模型的智能对话应用，使用 Next.js 14 + TypeScript + Tailwind CSS 构建。

## 功能特性

- 🤖 集成阿里云百炼 qwen-plus-character-ja 模型
- 💬 实时对话聊天界面
- 📱 响应式设计，支持移动端和桌面端
- 🎨 现代化 UI 设计，基于 shadcn/ui 组件库
- ⚡ 快速响应，流畅的用户体验
- 🔒 安全的 API 调用，支持错误处理和重试

## 技术栈

- **前端框架**: React 18 + Next.js 14
- **开发语言**: TypeScript
- **样式方案**: Tailwind CSS + shadcn/ui
- **状态管理**: React Context
- **HTTP 客户端**: Axios
- **图标库**: Lucide React

## 快速开始

### 1. 环境要求

- Node.js 18.0 或更高版本
- npm 或 yarn 包管理器
- 阿里云百炼平台 API 密钥

### 2. 安装依赖

```bash
npm install
# 或
yarn install
```

### 3. 配置环境变量

复制 `.env.example` 文件为 `.env.local`：

```bash
cp .env.example .env.local
```

编辑 `.env.local` 文件，填入您的阿里云百炼平台配置：

```bash
# 阿里云百炼平台配置
BAILIAN_API_KEY=your_api_key_here
BAILIAN_ENDPOINT=https://bailian.aliyuncs.com
BAILIAN_MODEL=qwen-plus-character-ja
BAILIAN_REGION=cn-hangzhou

# 应用配置
NEXT_PUBLIC_APP_NAME=百炼对话助手
```

> **重要**: 请确保将 `your_api_key_here` 替换为您实际的阿里云百炼平台 API 密钥。

### 4. 启动开发服务器

```bash
npm run dev
# 或
yarn dev
```

打开浏览器访问 [http://localhost:3000](http://localhost:3000) 即可使用。

### 5. 构建生产版本

```bash
npm run build
npm start
# 或
yarn build
yarn start
```

## 项目结构

```
src/
├── app/                    # Next.js App Router
│   ├── api/chat/          # API 路由
│   ├── globals.css        # 全局样式
│   ├── layout.tsx         # 根布局
│   └── page.tsx           # 主页面
├── components/             # React 组件
│   ├── chat/              # 聊天相关组件
│   │   ├── ChatContainer.tsx
│   │   ├── MessageInput.tsx
│   │   ├── MessageItem.tsx
│   │   └── MessageList.tsx
│   └── ui/                # shadcn/ui 组件
├── contexts/              # React Context
│   └── ChatContext.tsx
├── lib/                   # 工具库
│   └── utils.ts
└── types/                 # TypeScript 类型定义
    └── index.ts
```

## API 文档

### POST /api/chat

发送消息到 AI 模型并获取回复。

**请求体**:
```json
{
  "message": "你好，请介绍一下自己",
  "conversationId": "可选的对话ID"
}
```

**响应**:
```json
{
  "success": true,
  "data": {
    "message": "AI 模型的回复内容",
    "conversationId": "对话ID",
    "usage": {
      "promptTokens": 10,
      "completionTokens": 50,
      "totalTokens": 60
    }
  }
}
```

## 部署

### Vercel 部署（推荐）

1. 将代码推送到 GitHub 仓库
2. 在 Vercel 中导入项目
3. 配置环境变量
4. 部署完成

### 其他平台

支持部署到任何支持 Node.js 的平台，如：
- Netlify
- Railway
- DigitalOcean App Platform
- AWS Amplify

## 常见问题

### Q: API 调用失败怎么办？

A: 请检查以下几项：
1. API 密钥是否正确配置
2. 网络连接是否正常
3. 阿里云百炼平台服务是否可用
4. 查看浏览器控制台和服务器日志获取详细错误信息

### Q: 如何获取阿里云百炼平台 API 密钥？

A: 
1. 登录阿里云控制台
2. 进入百炼平台服务
3. 在 API 管理页面创建或查看 API 密钥

### Q: 能否更换其他 AI 模型？

A: 可以，只需要修改 `.env.local` 文件中的 `BAILIAN_MODEL` 参数为其他支持的模型名称。

## 开发指南

### 添加新功能

1. 在 `src/types/index.ts` 中定义相关类型
2. 在 `src/components/` 中创建新组件
3. 在 `src/contexts/ChatContext.tsx` 中添加状态管理逻辑
4. 根据需要修改 API 路由

### 自定义样式

项目使用 Tailwind CSS，您可以：
1. 修改 `tailwind.config.js` 配置主题
2. 在 `src/app/globals.css` 中添加自定义 CSS
3. 使用 shadcn/ui 组件并自定义样式

## 贡献

欢迎提交 Issue 和 Pull Request 来改进这个项目！

## 许可证

MIT License

## 支持

如果这个项目对您有帮助，请给一个 ⭐️！
