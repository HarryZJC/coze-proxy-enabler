import { useState } from 'react';

export default function ChatWidget() {
  const [message, setMessage] = useState('');
  const [responses, setResponses] = useState([]);
  const [loading, setLoading] = useState(false);
  const [conversationId, setConversationId] = useState(null);

  const sendMessage = async () => {
    if (!message.trim()) return;
    
    const userMessage = message;
    setMessage('');
    setLoading(true);
    
    // 添加用户消息
    setResponses(prev => [...prev, { role: 'user', content: userMessage }]);

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          message: userMessage,
          conversationId 
        })
      });
      
      const data = await res.json();
      
      if (data.code === 0) {
        // 保存 conversationId 以保持会话
        if (data.data.conversation_id) {
          setConversationId(data.data.conversation_id);
        }
        
        // 提取回复内容
        const reply = data.data.messages
          .filter(m => m.role === 'assistant')
          .map(m => m.content)
          .join('\n');
        
        setResponses(prev => [...prev, { role: 'assistant', content: reply }]);
      } else {
        setResponses(prev => [...prev, { 
          role: 'assistant', 
          content: `错误: ${data.msg}` 
        }]);
      }
    } catch (err) {
      setResponses(prev => [...prev, { 
        role: 'assistant', 
        content: '请求失败，请稍后重试' 
      }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: '600px', margin: '50px auto', padding: '20px' }}>
      <h2>🤖 智能助手</h2>
      <div style={{ 
        border: '1px solid #ddd', 
        borderRadius: '8px', 
        padding: '20px',
        minHeight: '300px',
        marginBottom: '20px'
      }}>
        {responses.map((r, i) => (
          <div key={i} style={{ 
            textAlign: r.role === 'user' ? 'right' : 'left',
            marginBottom: '10px'
          }}>
            <span style={{ 
              display: 'inline-block',
              padding: '8px 12px',
              borderRadius: '12px',
              background: r.role === 'user' ? '#667eea' : '#f0f0f0',
              color: r.role === 'user' ? '#fff' : '#333'
            }}>
              {r.content}
            </span>
          </div>
        ))}
        {loading && <div>思考中...</div>}
      </div>
      <div style={{ display: 'flex', gap: '10px' }}>
        <input
          value={message}
          onChange={e => setMessage(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && sendMessage()}
          placeholder="输入消息..."
          style={{ 
            flex: 1, 
            padding: '12px',
            borderRadius: '8px',
            border: '1px solid #ddd'
          }}
        />
        <button 
          onClick={sendMessage}
          disabled={loading}
          style={{
            padding: '12px 24px',
            background: '#667eea',
            color: '#fff',
            border: 'none',
            borderRadius: '8px',
            cursor: 'pointer'
          }}
        >
          发送
        </button>
      </div>
    </div>
  );
}
