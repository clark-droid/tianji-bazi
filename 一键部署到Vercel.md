# 🚀 一键部署到 Vercel - 超简单版

## 📋 准备工作清单

- [ ] GitHub 账号（如果没有，去 https://github.com 注册）
- [ ] Vercel 账号（用 GitHub 登录即可）

---

## 🎯 三步完成部署

### 第一步：上传代码到 GitHub（5分钟）

#### 1.1 创建 GitHub 仓库

1. 打开：https://github.com/new
2. 仓库名称：`tianji-bazi`（随便起名都可以）
3. 选择：**Public**（公开）
4. **不要**勾选任何选项（README、.gitignore 都不要）
5. 点击绿色的 **"Create repository"** 按钮

#### 1.2 上传代码

在终端中运行我创建的脚本：

```bash
cd "/Users/zn/Downloads/天机算命"
bash 上传到GitHub.sh
```

脚本会引导你完成上传。或者手动执行：

```bash
# 初始化（如果还没初始化）
git init

# 添加文件
git add .

# 提交
git commit -m "天机八字应用"

# 连接 GitHub（替换成你的仓库地址）
git remote add origin https://github.com/你的用户名/tianji-bazi.git

# 推送
git branch -M main
git push -u origin main
```

**提示**：如果提示需要登录，GitHub 现在使用 Personal Access Token，需要：
1. 去 GitHub Settings → Developer settings → Personal access tokens
2. 生成新 token（选择 repo 权限）
3. 用 token 作为密码

---

### 第二步：部署到 Vercel（3分钟）

#### 2.1 登录 Vercel

1. 打开：https://vercel.com
2. 点击 **"Sign Up"** 或 **"Log In"**
3. 选择 **"Continue with GitHub"**（用 GitHub 账号登录）

#### 2.2 导入项目

1. 登录后，点击 **"Add New Project"**（或 "+ New Project"）
2. 在仓库列表中找到你刚创建的 `tianji-bazi` 仓库
3. 点击 **"Import"**

#### 2.3 配置项目

Vercel 会自动检测到这是 Vite 项目，保持默认设置即可：

- **Framework Preset**: Vite ✅
- **Root Directory**: `./` ✅
- **Build Command**: `npm run build` ✅
- **Output Directory**: `dist` ✅
- **Install Command**: `npm install` ✅

#### 2.4 添加环境变量（重要！）

在 **"Environment Variables"** 部分：

1. 点击 **"Add"** 按钮
2. 输入：
   - **Name**: `GEMINI_API_KEY`
   - **Value**: `AIzaSyDg7P7qvHy40snII5T399tYiKqBvPQoaIk`
3. 确保三个环境都勾选：
   - ✅ Production
   - ✅ Preview  
   - ✅ Development
4. 点击 **"Add"**

#### 2.5 部署

1. 点击右下角绿色的 **"Deploy"** 按钮
2. 等待 1-2 分钟
3. 看到 ✅ "Ready" 就完成了！

---

### 第三步：分享你的网站（1分钟）

部署完成后，你会看到：

```
✅ Production: https://tianji-bazi.vercel.app
```

**这个网址就是你的网站！** 可以：
- 直接分享给朋友
- 在任何设备上打开使用
- 无需任何配置，打开就能用！

---

## 🎉 完成！

现在你的应用已经上线了，任何人都可以通过网址访问！

### 后续更新

以后如果你想更新代码：
1. 修改代码
2. 运行：`git add . && git commit -m "更新" && git push`
3. Vercel 会自动重新部署（1-2分钟）

---

## ❓ 遇到问题？

### 问题1：GitHub 上传失败
- 检查仓库地址是否正确
- 确认已登录 GitHub
- 可能需要使用 Personal Access Token

### 问题2：Vercel 部署失败
- 检查环境变量是否正确添加
- 查看 Vercel 的部署日志（点击部署记录）

### 问题3：网站打开后报错
- 检查环境变量 `GEMINI_API_KEY` 是否在 Vercel 中正确配置
- 查看浏览器控制台的错误信息

---

## 💡 小贴士

1. **自定义域名**：在 Vercel 项目设置中可以绑定自己的域名
2. **查看访问统计**：Vercel 提供免费的访问分析
3. **自动部署**：每次推送到 GitHub，Vercel 会自动部署新版本

需要帮助？告诉我你卡在哪一步！
