import { useState } from 'react'
import './App.css'

const features = [
  {
    number: '01',
    icon: '📜',
    title: 'Manuscript Intelligence',
    description: 'Explore historical documents, extract text and understand ancient manuscripts.',
    tag: 'DOCUMENT ANALYSIS',
  },
  {
    number: '02',
    icon: '🌐',
    title: 'Translation Studio',
    description: 'Translate supported historical texts while preserving the original writing and context.',
    tag: 'MULTILINGUAL AI',
  },
  {
    number: '03',
    icon: '🔎',
    title: 'Research Assistant',
    description: 'Explore historical evidence, compare interpretations and discover reliable sources.',
    tag: 'RESEARCH',
  },
]

function App() {
  const [mode, setMode] = useState('Explorer')
  const [message, setMessage] = useState('')
  const [messages, setMessages] = useState([
    {
      role: 'robot',
      text: 'Namaste! I am ANVAYA. I can help you explore manuscripts, historical knowledge and translations. What would you like to discover?',
    },
  ])

  function sendMessage(event) {
    event.preventDefault()

    const question = message.trim()
    if (!question) return

    setMessages((previous) => [
      ...previous,
      { role: 'user', text: question },
      {
        role: 'robot',
        text: 'Thank you for your question! This is the ANVAYA prototype. The AI research engine will be connected in a later milestone. I will aim to provide evidence-based answers with sources.',
      },
    ])

    setMessage('')
  }

  return (
    <main>
      <nav className="navbar">
        <a className="brand" href="#home">
          <span className="brand-symbol">A</span>
          <span>ANVAYA<span className="brand-dot">.</span></span>
        </a>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#discover">Discover</a>
          <a href="#assistant">AI Assistant</a>
          <a href="#about">About</a>
        </div>

        <a className="nav-button" href="#assistant">Explore ANVAYA ↗</a>
      </nav>

      <section className="hero-section" id="home">
        <div className="hero-content">
          <div className="eyebrow">
            <span className="status-dot" />
            HERITAGE MEETS INTELLIGENCE
          </div>

          <h1>
            Connecting the
            <span className="gradient-text"> past </span>
            with the
            <span className="gradient-text"> future.</span>
          </h1>

          <p className="hero-description">
            Discover ancient manuscripts, explore historical knowledge
            and understand our heritage with an intelligent virtual companion.
          </p>

          <div className="hero-actions">
            <a className="primary-button" href="#assistant">
              Meet your AI companion <span>→</span>
            </a>
            <a className="secondary-button" href="#discover">
              Discover features
            </a>
          </div>

          <div className="hero-note">
            <span>✦</span> Explore. Understand. Preserve.
          </div>
        </div>

        <div className="robot-stage">
          <div className="orbit orbit-one" />
          <div className="orbit orbit-two" />
          <div className="robot-glow" />

          <div className="robot">
            <div className="robot-antenna">
              <span />
            </div>
            <div className="robot-head">
              <div className="robot-ear left-ear" />
              <div className="robot-ear right-ear" />
              <div className="robot-face">
                <div className="robot-eyes">
                  <span />
                  <span />
                </div>
                <div className="robot-mouth" />
              </div>
            </div>
            <div className="robot-neck" />
            <div className="robot-body">
              <div className="robot-core">A</div>
              <div className="robot-chest-line" />
            </div>
            <div className="robot-arm left-arm" />
            <div className="robot-arm right-arm" />
          </div>

          <div className="floating-label label-top">
            <span className="label-icon">✧</span>
            AI COMPANION
          </div>
          <div className="floating-label label-bottom">
            <span className="status-dot" />
            READY TO EXPLORE
          </div>
        </div>
      </section>

      <section className="mode-section" id="about">
        <div className="section-heading">
          <span className="eyebrow">TWO WAYS TO DISCOVER</span>
          <h2>Knowledge for everyone.</h2>
          <p>One platform. Two experiences. A shared mission to understand the past.</p>
        </div>

        <div className="mode-grid">
          <article className="mode-card explorer-card">
            <span className="mode-icon">🌍</span>
            <span className="card-kicker">FOR EVERYONE</span>
            <h3>Explorer Mode</h3>
            <p>
              Learn about history, discover heritage and ask questions
              in simple language.
            </p>
            <button onClick={() => { setMode('Explorer'); document.getElementById('assistant')?.scrollIntoView({ behavior: 'smooth' }) }}>
              Enter Explorer Mode →
            </button>
          </article>

          <article className="mode-card research-card">
            <span className="mode-icon">🏛️</span>
            <span className="card-kicker">FOR RESEARCHERS</span>
            <h3>Research Mode</h3>
            <p>
              Study manuscripts, examine evidence and investigate
              historical documents.
            </p>
            <button onClick={() => { setMode('Research'); document.getElementById('assistant')?.scrollIntoView({ behavior: 'smooth' }) }}>
              Enter Research Mode →
            </button>
          </article>
        </div>
      </section>

      <section className="features-section" id="discover">
        <div className="section-heading">
          <span className="eyebrow">THE ANVAYA ECOSYSTEM</span>
          <h2>Explore what is possible.</h2>
          <p>Tools designed to make historical knowledge more accessible.</p>
        </div>

        <div className="feature-grid">
          {features.map((feature) => (
            <article className="feature-card" key={feature.number}>
              <div className="feature-top">
                <span className="feature-icon">{feature.icon}</span>
                <span className="feature-number">{feature.number}</span>
              </div>
              <span className="feature-tag">{feature.tag}</span>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
              <span className="feature-arrow">↗</span>
            </article>
          ))}
        </div>
      </section>

      <section className="assistant-section" id="assistant">
        <div className="assistant-intro">
          <span className="eyebrow">YOUR VIRTUAL COMPANION</span>
          <h2>Start a conversation with ANVAYA.</h2>
          <p>
            Ask a question and explore the prototype. Real AI integration
            will be added in a future development milestone.
          </p>

          <div className="mode-selector">
            <button
              className={mode === 'Explorer' ? 'mode-active' : ''}
              onClick={() => setMode('Explorer')}
            >
              🌍 Explorer
            </button>
            <button
              className={mode === 'Research' ? 'mode-active' : ''}
              onClick={() => setMode('Research')}
            >
              🏛️ Research
            </button>
          </div>
          <p className="selected-mode">Current experience: {mode} Mode</p>
        </div>

        <div className="chat-panel">
          <div className="chat-header">
            <div className="chat-avatar">A</div>
            <div>
              <strong>ANVAYA</strong>
              <span><i /> Prototype online</span>
            </div>
            <span className="chat-menu">•••</span>
          </div>

          <div className="chat-messages">
            {messages.map((item, index) => (
              <div className={`message-row ${item.role}`} key={index}>
                {item.role === 'robot' && <span className="mini-avatar">A</span>}
                <div className="message-bubble">{item.text}</div>
              </div>
            ))}
          </div>

          <form className="chat-input" onSubmit={sendMessage}>
            <input
              value={message}
              onChange={(event) => setMessage(event.target.value)}
              placeholder="Ask ANVAYA something..."
              aria-label="Message ANVAYA"
            />
            <button type="submit" aria-label="Send message">↑</button>
          </form>
          <p className="chat-disclaimer">Prototype responses only · AI engine not connected yet</p>
        </div>
      </section>

      <footer className="footer">
        <a className="brand" href="#home">
          <span className="brand-symbol">A</span>
          <span>ANVAYA<span className="brand-dot">.</span></span>
        </a>
        <p>Connecting the past with the present.</p>
        <span>Built with curiosity and purpose.</span>
      </footer>
    </main>
  )
}

export default App
