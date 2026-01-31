# ⚠️ API 密钥泄露 - 修复指南

## 🔴 问题说明

你的应用报错：
```
Your API key was reported as leaked. Please use another API key.
状态码：403 PERMISSION_DENIED
```

**原因**：API 密钥可能因为被公开（比如上传到 GitHub 或分享）而被 Google 标记为泄露，需要创建新的密钥。

---

## 🔧 解决步骤

### 第一步：创建新的 API 密钥

1. **访问**：https://aistudio.google.com/api-keys
   （你已经在那个页面了）

2. **创建新密钥**：
   - 点击 **"创建 API 密钥"**（Create API Key）按钮
   - 选择 **"创建 API 密钥"**（Create API Key in new project）或选择现有项目
   - 等待生成

3. **立即复制新密钥**：
   - ⚠️ **重要**：密钥只显示一次！
   - 立即复制完整密钥（格式类似：`AIzaSy...`）

4. **（可选）删除旧密钥**：
   - 如果旧密钥不再需要，可以删除它
   - 点击旧密钥旁边的删除按钮

---

### 第二步：在 Vercel 中更新环境变量

1. **访问 Vercel**：https://vercel.com
2. **进入项目**：点击 `tianji-bazi` 项目
3. **进入设置**：
   - 点击 **"Settings"**（设置）标签
   - 找到 **"Environment Variables"**（环境变量）

4. **更新密钥**：
   - 找到 `GEMINI_API_KEY` 这一行
   - 点击编辑按钮（或删除后重新添加）
   - 输入新的 API 密钥
   - 确保三个环境都勾选：
     - ✅ Production
     - ✅ Preview
     - ✅ Development
   - 点击 **"Save"**（保存）

5. **重新部署**：
   - 点击 **"Deployments"**（部署）标签
   - 找到最新的部署记录
   - 点击右侧的 **"..."** 菜单
   - 选择 **"Redeploy"**（重新部署）
   - 等待 1-2 分钟完成

---

### 第三步：验证

部署完成后：
1. 刷新你的网站：https://tianji-bazi.vercel.app
2. 尝试使用应用
3. 应该可以正常工作了！

---

## ⚠️ 安全提示

为了避免再次泄露：

1. **不要**将 API 密钥上传到 GitHub
   - ✅ `.env.local` 已在 `.gitignore` 中（不会上传）
   - ✅ 只在 Vercel 环境变量中配置

2. **不要**在代码中硬编码密钥
   - ✅ 使用环境变量（你已经这样做了）

3. **定期检查**密钥使用情况
   - 在 Google AI Studio 中查看用量

4. **如果密钥泄露**：
   - 立即删除旧密钥
   - 创建新密钥
   - 更新所有使用该密钥的地方

---

## 📋 快速检查清单

- [ ] 在 Google AI Studio 创建新 API 密钥
- [ ] 复制新密钥（完整复制，包括 `AIza` 开头）
- [ ] 在 Vercel 中更新 `GEMINI_API_KEY` 环境变量
- [ ] 确保所有环境都勾选
- [ ] 保存并重新部署
- [ ] 测试应用是否正常工作

---

需要帮助？告诉我你卡在哪一步！
