# 🔧 解决 Token 权限问题

Token 可以读取仓库，但推送时被拒绝，说明**写权限不足**。

## 🎯 解决方法

### 方法一：重新生成 Classic Token（推荐）

1. **访问**：https://github.com/settings/tokens
2. **删除当前的 token**（如果不再需要）
3. **点击 "Generate new token"** → **"Generate new token (classic)"**
4. **填写信息**：
   - Note: `上传天机八字项目`
   - Expiration: `90 days` 或 `No expiration`
   - **重要：勾选以下权限**：
     - ✅ **`repo`** - 完整仓库访问权限（这个必须勾选！）
     - ✅ `workflow`（可选，如果需要 GitHub Actions）
5. **点击 "Generate token"**
6. **复制新 token**（格式：`ghp_xxxxxxxxxxxx`）

### 方法二：如果是 Fine-grained Token

如果你创建的是 fine-grained token：

1. 访问：https://github.com/settings/tokens
2. 找到你的 token，点击编辑
3. 在 "Repository access" 中：
   - 选择 "All repositories" 或
   - 选择 "Only select repositories" 并添加 `tianji-bazi`
4. 在 "Permissions" 中确保：
   - ✅ Repository permissions → Contents: Read and write
   - ✅ Repository permissions → Metadata: Read-only

---

## 📋 获取新 Token 后

把新 token 发给我，我会立即帮你推送代码！

或者你可以手动执行：

```bash
cd "/Users/zn/Downloads/天机算命"
git push -u origin main
```

输入用户名：`clark-droid`，密码：粘贴新 token

---

## ✅ 检查清单

- [ ] Token 是 **classic token**（不是 fine-grained）
- [ ] Token 有 **`repo`** 权限
- [ ] Token 未过期
- [ ] 仓库名称正确：`clark-droid/tianji-bazi`
