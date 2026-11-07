# Cockpit Tools (Antigravity Edition)

专为 **Antigravity** 与 **Antigravity IDE** 打造的多账号管理与快速切换工具。

## 核心特性

- **多账号管理**：支持 Google OAuth 登录导入与 Refresh Token 管理，全面适配最新的 `aicode` 语音与双向流 Scope 授权。
- **一键切换**：快速切换 Antigravity 当前运行账号，自动同步登录凭据。
- **配额监控**：实时查看各账号配额与刷新周期。
- **纯净无广**：剥离所有商业推广与冗余模块，聚焦 Antigravity 核心开发体验。

## 平台支持

- Windows (x64)

## 构建指南

```bash
# 安装依赖
npm install

# 本地调试
npm run tauri dev

# 打包构建
npm run tauri build
```
