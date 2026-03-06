import { useState } from 'react'
import SetupView from './components/SetupView.jsx'
import ChatView from './components/ChatView.jsx'




export default function App() {
    const [view, setView] = useState('setup')
    const [language, setLanguage] = useState('French')
    const [messages, setMessages] = useState([])


    function handleStart(lang) {
        setLanguage(lang)
        setView('chat')
    }
    async function handleSend(text) {
        setMessages(prev => [...prev, { role: 'user', text }])

        const response = await fetch('/translate', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ text, language })
        })
        const data = await response.json()

        setMessages(prev => [...prev, { role: 'ai', text: data.translation }])


    }
    function handleNewChat() {
        setMessages([])
        setView('setup')
    }

    return (
        <div>
            {view === 'setup'
                ? <SetupView onStart={handleStart} />
                : <ChatView
                    language={language}
                    messages={messages}
                    onSend={handleSend}
                    onNewChat={handleNewChat}
                />
            }
        </div>
    )
}