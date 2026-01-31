# 🔑 配置 OpenAI API 密钥

## ✅ 已完成的工作

1. ✅ 添加了 OpenAI SDK 支持
2. ✅ 创建了多 API 提供商自动切换机制
3. ✅ 优先使用 OpenAI，失败时自动回退到 Gemini

---

## 📋 配置步骤

### 方法一：本地开发（.env.local）

在项目根目录的 `.env.local` 文件中添加：

```env
OPENAI_API_KEY=sk-milckubdefdtiktaqwhuhuzriudhnmqqzylajshuirqirxvb
GEMINI_API_KEY=你的Gemini密钥（作为备用）
```

### 方法二：Vercel 部署（推荐）

1. **访问 Vercel**：https://vercel.com
2. **进入项目**：点击 `tianji-bazi` 项目
3. **进入设置**：
   - 点击 **"Settings"**（设置）标签
   - 找到 **"Environment Variables"**（环境变量）

4. **添加 OpenAI 密钥**：
   - 点击 **"Add"** 按钮
   - **Key**: `OPENAI_API_KEY`
   - **Value**: `sk-milckubdefdtiktaqwhuhuzriudhnmqqzylajshuirqirxvb`
   - 确保三个环境都勾选：
     - ✅ Production
     - ✅ Preview
     - ✅ Development
   - 点击 **"Save"**

5. **（可选）保留 Gemini 作为备用**：
   - 如果 Gemini 密钥还在，可以保留
   - 系统会优先使用 OpenAI，失败时自动切换到 Gemini

6. **重新部署**：
   - 点击 **"Deployments"** 标签
   - 找到最新部署，点击 **"..."** → **"Redeploy"**

---

## 🎯 工作原理

### API 优先级

1. **优先使用 OpenAI**（如果配置了 `OPENAI_API_KEY`）
2. **自动回退到 Gemini**（如果 OpenAI 失败且配置了 `GEMINI_API_KEY`）
3. **错误提示**（如果所有 API 都失败）

### 优势

- ✅ **无限制使用**：OpenAI 没有每天次数限制（按使用量付费）
- ✅ **自动切换**：如果 OpenAI 失败，自动尝试 Gemini
- ✅ **成本控制**：使用 `gpt-4o-mini` 模型，价格便宜
- ✅ **高可用性**：多个 API 提供商，提高稳定性

---

## 💰 成本说明

- **OpenAI GPT-4o-mini**：约 $0.15 / 1M tokens（输入），$0.60 / 1M tokens（输出）
- **Gemini**：免费额度有限，超出后按量付费

每次测算大约消耗 2000-3000 tokens，成本约 $0.001-0.002（不到 1 分钱）

---

## 🔧 安装依赖

如果本地开发，需要先安装新的依赖：

```bash
cd "/Users/zn/Downloads/天机算命"
npm install
```

---

## ✅ 完成

配置完成后，应用会：
1. 优先使用 OpenAI API
2. 如果 OpenAI 失败，自动切换到 Gemini
3. 提供更好的用户体验和可用性

---

需要帮助？告诉我你卡在哪一步！
