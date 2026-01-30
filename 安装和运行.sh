#!/bin/bash

echo "=========================================="
echo "   天机八字 - 自动安装和配置脚本"
echo "=========================================="
echo ""

# 加载nvm
export NVM_DIR="$HOME/.nvm"
[ -s "$NVM_DIR/nvm.sh" ] && \. "$NVM_DIR/nvm.sh"

# 检查Node.js
if ! command -v node &> /dev/null; then
    echo "📦 正在安装 Node.js..."
    nvm install 20
    nvm use 20
fi

echo "✅ Node.js 版本: $(node --version)"
echo "✅ npm 版本: $(npm --version)"
echo ""

# 安装依赖
echo "📦 正在安装项目依赖..."
npm install

echo ""
echo "=========================================="
echo "✅ 安装完成！"
echo ""
echo "⚠️  重要：请先配置 Gemini API 密钥"
echo ""
echo "1. 获取 API 密钥："
echo "   访问 https://aistudio.google.com/apikey"
echo "   创建新的 API 密钥"
echo ""
echo "2. 编辑 .env.local 文件，将密钥填入："
echo "   GEMINI_API_KEY=你的API密钥"
echo ""
echo "3. 运行项目："
echo "   npm run dev"
echo ""
echo "4. 在浏览器中打开："
echo "   http://localhost:3000"
echo "=========================================="
