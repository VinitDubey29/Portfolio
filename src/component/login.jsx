import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import './theme.css'
import './login.css'

const Login = () => {
  const [name, setName] = useState('')
  const [error, setError] = useState('')
  const navigate = useNavigate()

  const handleSubmit = (e) => {
    e.preventDefault()

    if (name.trim().toLowerCase() === 'vinit') {
      setError('')
      navigate('/home')
    } else {
      setError('Access denied — name not recognized.')
    }
  }

  return (
    <div className="page-shell login-shell">
      <div className="login-window">
        <div className="hero-titlebar">
          <span className="navbar-dots">
            <span className="dot-red"></span>
            <span className="dot-yellow"></span>
            <span className="dot-green"></span>
          </span>
          <span className="hero-titlebar-name">Vinit Dubey portfolio: ~login</span>
        </div>

        <form className="login-body" onSubmit={handleSubmit}>
          <p className="hero-line"><span className="hero-prompt">$</span> login --user</p>

          <label className="login-label" htmlFor="name">
            Enter "vinit" to continue in profile
          </label>
          <input
            id="name"
            className="login-input"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="vinit"
            autoFocus
          />

          <button type="submit" className="btn-primary login-submit">
            enter →
          </button>

          {error && <p className="login-error">{error}</p>}
        </form>

        <div className="login-divider">
          <span>or leave me a message</span>
        </div>

        <MessageForm />
      </div>
    </div>
  )
}

const MessageForm = () => {
  const [sender, setSender] = useState('')
  const [message, setMessage] = useState('')
  const [status, setStatus] = useState('idle') 

  
  const FORMSPREE_ENDPOINT = 'https://formspree.io/f/YOUR_FORM_ID'

  const handleSend = async (e) => {
    e.preventDefault()
    if (!message.trim()) return

    setStatus('sending')
    try {
      const res = await fetch(FORMSPREE_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ name: sender || 'Anonymous', message }),
      })

      if (res.ok) {
        setStatus('sent')
        setSender('')
        setMessage('')
      } else {
        setStatus('error')
      }
    } catch {
      setStatus('error')
    }
  }

  return (
    <form className="login-body" onSubmit={handleSend}>
      <p className="hero-line"><span className="hero-prompt">$</span> mail --to vinit</p>

      <label className="login-label" htmlFor="sender">your name (optional)</label>
      <input
        id="sender"
        className="login-input"
        type="text"
        value={sender}
        onChange={(e) => setSender(e.target.value)}
        placeholder="anonymous"
      />

      <label className="login-label" htmlFor="message">message</label>
      <textarea
        id="message"
        className="login-input login-textarea"
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        placeholder="say hello..."
        rows={4}
      />

      <button type="submit" className="btn-primary login-submit" disabled={status === 'sending'}>
        {status === 'sending' ? 'sending...' : 'send message →'}
      </button>

      {status === 'sent' && <p className="login-success">Message sent — thanks!</p>}
      {status === 'error' && <p className="login-error">Something went wrong. Try again.</p>}
    </form>
  )
}

export default Login

