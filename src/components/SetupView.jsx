import { useState } from 'react'

export default function SetupView({ onStart }) {
  const [language, setLanguage] = useState('French')

  return (
    <div>
      <header className="header">
        <div>
          <div className="header-logo">PollyGlot</div>
          <div className="header-subtitle">AI-powered language translation chat</div>
        </div>
      </header>
      <div className="card">
        <h2>Choose a language</h2>
        <div className="radio-group">
          <label>
            <input
              type="radio"
              value="French"
              checked={language === 'French'}
              onChange={e => setLanguage(e.target.value)}
            />
            French
          </label>
          <label>
            <input
              type="radio"
              value="Spanish"
              checked={language === 'Spanish'}
              onChange={e => setLanguage(e.target.value)}
            />
            Spanish
          </label>
          <label>
            <input
              type="radio"
              value="Japanese"
              checked={language === 'Japanese'}
              onChange={e => setLanguage(e.target.value)}
            />
            Japanese
          </label>
        </div>
        <button className="btn" onClick={() => onStart(language)}>
          Start Chat
        </button>

      </div>
    </div>
  )
}