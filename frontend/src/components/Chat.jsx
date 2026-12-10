import { useState } from 'react'
import { API_BASE } from '../config'

function Chat({ noticeText }) {
  const [question, setQuestion] = useState('')
  const [messages, setMessages] = useState([])
  const [loading, setLoading] = useState(false)

  async function handleAsk(event) {
    event.preventDefault()
    const trimmed = question.trim()
    if (!trimmed) return

    setMessages((prev) => [...prev, { role: 'user', text: trimmed }])
    setQuestion('')
    setLoading(true)

    try {
      const res = await fetch(`${API_BASE}/api/chat`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ notice_text: noticeText, question: trimmed }),
      })
      const data = await res.json()
      const text = res.ok ? data.answer : data.detail || 'Something went wrong.'
      setMessages((prev) => [...prev, { role: 'ai', text }])
    } catch {
      setMessages((prev) => [...prev, { role: 'ai', text: 'Backend not reachable.' }])
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="chat">
      <h3>Ask your notice</h3>

      <div className="messages">
        {messages.map((message, index) => (
          <p key={index} className={message.role === 'user' ? 'bubble user' : 'bubble ai'}>
            {message.text}
          </p>
        ))}
        {loading && <p className="bubble ai">Thinking...</p>}
      </div>

      <form onSubmit={handleAsk} className="chat-form">
        <input
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          placeholder="e.g. What is the last date to apply?"
        />
        <button type="submit" disabled={loading}>
          Ask
        </button>
      </form>
    </div>
  )
}

export default Chat