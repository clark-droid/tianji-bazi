#!/bin/bash

echo "=========================================="
echo "   准备上传项目到 GitHub"
echo "=========================================="
echo ""

# 检查是否已初始化 git
if [ ! -d ".git" ]; then
    echo "📦 初始化 Git 仓库..."
    git init
fi

# 检查是否有 .gitignore
if [ ! -f ".gitignore" ]; then
    echo "📝 创建 .gitignore 文件..."
    cat > .gitignore << 'EOF'
# Logs
logs
*.log
npm-debug.log*
yarn-debug.log*
yarn-error.log*
yarn-error.log*
pnpm-debug.log*
lerna-debug.log*

node_modules
dist
dist-ssr
*.local
.env.local

# Editor directories and files
.vscode/*
!.vscode/extensions.json
.idea
.DS_Store
*.suo
*.ntvs*
*.njsproj
*.sln
*.sw?
EOF
fi

echo ""
echo "⚠️  请先完成以下步骤："
echo ""
echo "1. 在 GitHub 上创建新仓库："
echo "   - 访问 https://github.com/new"
echo "   - 仓库名：tianji-bazi（或你喜欢的名字）"
echo "   - 选择 Public"
echo "   - 不要勾选 README"
echo "   - 点击 Create repository"
echo ""
echo "2. 复制仓库地址（HTTPS），格式类似："
echo "   https://github.com/你的用户名/仓库名.git"
echo ""
read -p "请输入你的 GitHub 仓库地址（或按 Enter 跳过）：" repo_url

if [ -z "$repo_url" ]; then
    echo ""
    echo "✅ 已准备好，你可以手动执行："
    echo ""
    echo "git add ."
    echo "git commit -m '初始提交：天机八字应用'"
    echo "git remote add origin 你的仓库地址"
    echo "git branch -M main"
    echo "git push -u origin main"
    echo ""
    exit 0
fi

echo ""
echo "📤 正在上传到 GitHub..."
echo ""

# 添加文件
git add .

# 检查是否有更改
if git diff --staged --quiet; then
    echo "ℹ️  没有需要提交的更改"
else
    # 提交
    git commit -m "初始提交：天机八字应用" || echo "⚠️  提交失败或没有更改"
fi

# 检查是否已有 remote
if git remote | grep -q "^origin$"; then
    echo "ℹ️  已存在 origin，更新中..."
    git remote set-url origin "$repo_url"
else
    git remote add origin "$repo_url"
fi

# 设置主分支
git branch -M main

# 推送
echo ""
echo "🚀 正在推送到 GitHub..."
git push -u origin main

if [ $? -eq 0 ]; then
    echo ""
    echo "=========================================="
    echo "✅ 上传成功！"
    echo ""
    echo "下一步："
    echo "1. 访问 https://vercel.com"
    echo "2. 使用 GitHub 账号登录"
    echo "3. 点击 'Add New Project'"
    echo "4. 选择你刚创建的仓库"
    echo "5. 添加环境变量 GEMINI_API_KEY"
    echo "6. 点击 Deploy"
    echo "=========================================="
else
    echo ""
    echo "❌ 上传失败，请检查："
    echo "1. 仓库地址是否正确"
    echo "2. 是否已登录 GitHub（git config --global user.name）"
    echo "3. 是否有推送权限"
fi
