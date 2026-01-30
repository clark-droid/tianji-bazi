#!/bin/bash

echo "=========================================="
echo "   自动上传项目到 GitHub"
echo "=========================================="
echo ""

# 检查是否已配置 remote
if git remote | grep -q "^origin$"; then
    echo "✅ 已配置 GitHub 仓库"
    git remote -v
    echo ""
    read -p "是否要推送到现有仓库？(y/n): " confirm
    if [ "$confirm" != "y" ]; then
        echo "已取消"
        exit 0
    fi
else
    echo "📋 请先在 GitHub 创建仓库"
    echo ""
    echo "方法一：使用网页创建（推荐）"
    echo "1. 打开：https://github.com/new"
    echo "2. 仓库名：tianji-bazi（或你喜欢的名字）"
    echo "3. 选择：Public"
    echo "4. 不要勾选任何选项"
    echo "5. 点击 Create repository"
    echo ""
    echo "方法二：告诉我仓库地址，我帮你配置"
    echo ""
    read -p "请输入你的 GitHub 仓库地址（例如：https://github.com/zounan530/tianji-bazi.git）: " repo_url
    
    if [ -z "$repo_url" ]; then
        echo ""
        echo "❌ 未输入仓库地址"
        echo ""
        echo "请先创建仓库，然后："
        echo "1. 运行这个脚本：bash 上传到GitHub-自动.sh"
        echo "2. 或者手动执行："
        echo "   git remote add origin 你的仓库地址"
        echo "   git push -u origin main"
        exit 1
    fi
    
    echo ""
    echo "🔗 正在连接 GitHub 仓库..."
    git remote add origin "$repo_url"
    
    if [ $? -ne 0 ]; then
        echo "❌ 连接失败，可能仓库地址不正确或已存在"
        exit 1
    fi
    
    echo "✅ 已连接到：$repo_url"
fi

echo ""
echo "📤 正在推送到 GitHub..."
echo ""

# 确保在 main 分支
git branch -M main

# 推送代码
git push -u origin main

if [ $? -eq 0 ]; then
    echo ""
    echo "=========================================="
    echo "✅ 上传成功！"
    echo ""
    echo "你的代码已经在 GitHub 上了！"
    echo ""
    echo "下一步：部署到 Vercel"
    echo "1. 访问：https://vercel.com"
    echo "2. 用 GitHub 登录"
    echo "3. 导入你的仓库"
    echo "4. 添加环境变量：GEMINI_API_KEY"
    echo "5. 点击 Deploy"
    echo "=========================================="
else
    echo ""
    echo "❌ 推送失败"
    echo ""
    echo "可能的原因："
    echo "1. 需要登录 GitHub（需要 Personal Access Token）"
    echo "2. 仓库地址不正确"
    echo "3. 没有推送权限"
    echo ""
    echo "解决方法："
    echo "1. 访问：https://github.com/settings/tokens"
    echo "2. 生成新的 token（选择 repo 权限）"
    echo "3. 推送时，用户名填：zounan530"
    echo "4. 密码填：刚才生成的 token"
    echo ""
    echo "或者告诉我，我帮你解决！"
fi
