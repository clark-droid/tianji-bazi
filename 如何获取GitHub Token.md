# 🔑 获取 GitHub Personal Access Token

推送代码到 GitHub 需要认证。现在 GitHub 不再支持密码登录，需要使用 Personal Access Token。

## 📋 步骤：

### 1. 生成 Token

1. **访问**：https://github.com/settings/tokens
2. 点击 **"Generate new token"** → 选择 **"Generate new token (classic)"**
3. **填写信息**：
   - Note（备注）：`上传天机八字项目`（随便写）
   - Expiration（过期时间）：选择 `90 days` 或 `No expiration`
   - **勾选权限**：✅ `repo`（这个最重要！）
4. 点击页面底部的 **"Generate token"** 按钮
5. **重要**：立即复制生成的 token（类似：`ghp_xxxxxxxxxxxxxxxxxxxx`）
   - ⚠️ 这个 token 只显示一次，关闭页面后就看不到了！

### 2. 使用 Token 推送

获取 token 后，在终端执行：

```bash
cd "/Users/zn/Downloads/天机算命"
git push -u origin main
```

当提示输入用户名时：
- **Username**: `clark-droid`
- **Password**: 粘贴你刚才复制的 token（不是你的 GitHub 密码！）

---

## ✅ 或者使用这个方法（更简单）

如果你已经获取了 token，告诉我，我可以帮你配置好，然后直接推送！

---

## 🔒 Token 安全提示

- Token 就像密码，不要分享给任何人
- 如果泄露了，立即去 GitHub 设置中删除它
- 可以设置过期时间，定期更新
