import { useState, useEffect, useRef } from 'react'


export default function ChatView({ language, messages, onSend, onNewChat }) {

  const [input, setInput] = useState('')
  const bottomRef = useRef(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  function handleSend() {
  if (!input.trim()) return
  onSend(input)
  setInput('')
}



  return (
  <div>
    <header className="header">
      <div>
        <div className="header-logo">PollyGlot</div>
        <div className="header-subtitle">AI-powered language translation chat</div>
      </div>
    </header>
    <div className="chat-container">
      <div className="chat-header">
        <h2>Translating to {language}</h2>
        <button className="btn-small" onClick={onNewChat}>New Chat</button>
      </div>
      <div className="chat-window">
        {messages.map((msg, i) => (
          <div key={i} className={`message ${msg.role}`}>
            {msg.text}
          </div>
        ))}
        <div ref={bottomRef} />
      </div>
      <div className="chat-input-row">
        <input
          type="text"
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && handleSend()}
          placeholder="Type a message..."
        />
        <button className="btn-send" onClick={handleSend}>Send</button>
      </div>
    </div>
  </div>
)
}