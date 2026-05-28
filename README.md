# Coze Agent Vercel 部署指南

## 功能说明
通过 Vercel 部署代理服务，让用户无需登录 Coze 即可调用智能体。

## 部署步骤

### 1. 准备 Coze 凭证
1. 登录 [Coze 平台](https://www.coze.cn/)
2. 进入 **个人中心** → **API Key** → 创建新 Key
3. 复制 Bot ID（从 Bot 详情页 URL 获取）

### 2. Fork 或下载本项目
```bash
git clone <your-repo-url>
cd coze-agent-proxy
```

### 3. 本地测试（可选）
```bash
npm install
# 创建 .env.local 文件，填入凭证
cp .env.example .env.local
npm run dev
```

### 4. 部署到 Vercel

**方式一：通过 Vercel CLI**
```bash
npm i -g vercel
vercel login
vercel
```

**方式二：通过 GitHub 集成**
1. 将代码推送到 GitHub
2. 登录 [vercel.com](https://vercel.com)
3. Import Project → 选择仓库
4. 在 Environment Variables 中添加：
   - `COZE_API_KEY` = 你的 API Key
   - `COZE_BOT_ID` = 你的 Bot ID
   - `COZE_API_BASE` = https://api.coze.cn
5. Deploy

### 5. 访问使用
部署完成后，访问 `https://your-project.vercel.app` 即可使用。

## 目录结构
```
├── pages/
│   └── api/
│       └── chat.js      # 代理 API
├── src/
│   └── components/
│       └── ChatWidget.js # 聊天组件
├── .env.example         # 环境变量模板
└── vercel.json          # Vercel 配置
```

## 注意事项
- API Key 存储在 Vercel 环境变量中，**不会暴露在前端**
- Coze API 可能需要付费，根据实际使用量计费
- 会话通过 conversationId 保持上下文
