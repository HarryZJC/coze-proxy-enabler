// Vercel Serverless Function: /api/chat
// 作用：代理 Coze API，保护 API Key 不暴露在前端

const axios = require('axios');

module.exports = async function handler(req, res) {
  // 只允许 POST 请求
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { message, conversationId } = req.body;
  
  // 从环境变量获取 Coze 凭证
  const COZE_API_KEY = process.env.COZE_API_KEY;
  const COZE_BOT_ID = process.env.COZE_BOT_ID;
  const COZE_API_BASE = process.env.COZE_API_BASE || 'https://api.coze.cn';

  if (!COZE_API_KEY || !COZE_BOT_ID) {
    return res.status(500).json({ error: 'Coze credentials not configured' });
  }

  try {
    // 调用 Coze API
    const response = await axios.post(
      `${COZE_API_BASE}/api/v3/chat`,
      {
        bot_id: COZE_BOT_ID,
        user_id: 'vercel-user',
        conversation_id: conversationId || undefined,
        query: message,
        stream: false
      },
      {
        headers: {
          'Authorization': `Bearer ${COZE_API_KEY}`,
          'Content-Type': 'application/json'
        }
      }
    );

    res.status(200).json(response.data);
  } catch (error) {
    console.error('Coze API error:', error.response?.data || error.message);
    res.status(500).json({ 
      error: 'Failed to call Coze API',
      details: error.response?.data || error.message 
    });
  }
};
