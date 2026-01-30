#!/bin/bash

# 加载nvm
export NVM_DIR="$HOME/.nvm"
[ -s "$NVM_DIR/nvm.sh" ] && \. "$NVM_DIR/nvm.sh"

# 使用Node.js 20
nvm use 20 2>/dev/null || nvm use default

echo "🚀 正在启动天机八字应用..."
echo ""
npm run dev
