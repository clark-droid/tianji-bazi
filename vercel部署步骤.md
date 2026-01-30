# 🚀 Vercel 部署详细步骤

## 方法一：使用网页界面部署（最简单，推荐 ⭐）

### 第一步：准备 GitHub 仓库

1. **注册/登录 GitHub**
   - 访问：https://github.com
   - 如果没有账号，先注册一个

2. **创建新仓库**
   - 点击右上角 "+" → "New repository"
   - 仓库名：`tianji-bazi`（或任何你喜欢的名字）
   - 选择 "Public"（公开）
   - **不要**勾选 "Initialize this repository with a README"
   - 点击 "Create repository"

3. **上传代码到 GitHub**
   
   在终端中执行以下命令（我会帮你创建脚本）：

   ```bash
   # 进入项目目录
   cd "/Users/zn/Downloads/天机算命"
   
   # 初始化 git
   git init
   
   # 添加所有文件（除了 .env.local）
   git add .
   git commit -m "初始提交：天机八字应用"
   
   # 连接到 GitHub 仓库（替换 YOUR_USERNAME 和 YOUR_REPO_NAME）
   git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
   git branch -M main
   git push -u origin main
   ```

### 第二步：部署到 Vercel

1. **访问 Vercel**
   - 打开：https://vercel.com
   - 点击 "Sign Up" 或 "Log In"
   - 选择 "Continue with GitHub"（使用 GitHub 账号登录）

2. **导入项目**
   - 登录后，点击 "Add New Project"
   - 在 "Import Git Repository" 中找到你刚创建的仓库
   - 点击 "Import"

3. **配置项目**
   - Framework Preset: 选择 "Vite"（会自动检测）
   - Root Directory: 保持默认（./）
   - Build Command: `npm run build`（自动填充）
   - Output Directory: `dist`（自动填充）

4. **添加环境变量**（重要！）
   - 在 "Environment Variables" 部分
   - 点击 "Add" 添加新变量
   - Name: `GEMINI_API_KEY`
   - Value: `AIzaSyDg7P7qvHy40snII5T399tYiKqBvPQoaIk`
   - 确保三个环境都勾选：Production、Preview、Development
   - 点击 "Add"

5. **部署**
   - 点击 "Deploy" 按钮
   - 等待 1-2 分钟，部署完成！

6. **获取网址**
   - 部署完成后，你会看到一个网址，比如：
     `https://tianji-bazi.vercel.app`
   - 这个网址可以分享给任何人使用！

---

## 方法二：使用 Vercel CLI（命令行）

如果你熟悉命令行，可以使用 CLI 工具：

```bash
# 安装 Vercel CLI
npm install -g vercel

# 登录
vercel login

# 部署
vercel

# 添加环境变量
vercel env add GEMINI_API_KEY
# 输入你的 API 密钥
```

---

## ✅ 部署后

1. **访问你的网站**
   - 使用 Vercel 提供的网址
   - 比如：`https://你的项目名.vercel.app`

2. **分享给朋友**
   - 直接分享网址即可
   - 无需任何配置，打开就能用！

3. **更新网站**
   - 每次你推送代码到 GitHub
   - Vercel 会自动重新部署
   - 非常方便！

---

## ⚠️ 注意事项

1. **不要上传 .env.local**
   - 这个文件已经在 .gitignore 中
   - 不会上传到 GitHub
   - API 密钥通过 Vercel 环境变量配置

2. **API 密钥安全**
   - 虽然前端会使用密钥，但这是正常的
   - Gemini API 有使用限制，注意控制成本
   - 可以在 Google Cloud Console 设置使用限制

3. **自定义域名**（可选）
   - 在 Vercel 项目设置中可以添加自己的域名
   - 比如：`bazi.yourname.com`

---

需要我帮你执行这些步骤吗？告诉我你的 GitHub 用户名，我可以帮你创建上传脚本！
