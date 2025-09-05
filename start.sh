#!/bin/bash

# 百炼聊天应用启动脚本
# Bailian Chat App Start Script

echo "🚀 启动百炼聊天应用..."
echo "Starting Bailian Chat App..."

# 检查是否在正确的目录
if [ ! -f "package.json" ]; then
    echo "❌ 错误：请在项目根目录下运行此脚本"
    echo "Error: Please run this script from the project root directory"
    exit 1
fi

# 检查Node.js是否安装
if ! command -v node &> /dev/null; then
    echo "❌ 错误：未找到Node.js，请先安装Node.js"
    echo "Error: Node.js not found, please install Node.js first"
    exit 1
fi

# 检查npm是否安装
if ! command -v npm &> /dev/null; then
    echo "❌ 错误：未找到npm，请先安装npm"
    echo "Error: npm not found, please install npm first"
    exit 1
fi

# 检查环境变量文件
if [ ! -f ".env.local" ]; then
    echo "⚠️  警告：未找到.env.local文件，请确保已配置环境变量"
    echo "Warning: .env.local file not found, please ensure environment variables are configured"
fi

# 停止已运行的开发服务器
echo "🔄 停止已运行的开发服务器..."
echo "Stopping running dev server..."
pkill -f "next dev" 2>/dev/null || true

# 等待进程完全停止
sleep 2

# 启动开发服务器
echo "✅ 启动开发服务器..."
echo "Starting development server..."
echo ""
echo "📱 应用将在以下地址运行："
echo "Application will be available at:"
echo "   本地访问 Local:     http://localhost:3000"
echo "   网络访问 Network:   http://$(ipconfig getifaddr en0):3000"
echo ""
echo "💡 提示：按 Ctrl+C 停止服务器"
echo "Tip: Press Ctrl+C to stop the server"
echo ""

# 启动开发服务器
npm run dev