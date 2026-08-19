import React from 'react'
import { Link } from 'react-router-dom'
import './theme.css'
import './home.css'

const Home = () => {
  return (
    <div className="page-shell">
      <div className="page-container">

        
        <div className="hero-window">
          <div className="hero-titlebar">
            <span className="navbar-dots">
              <span className="dot-red"></span>
              <span className="dot-yellow"></span>
              <span className="dot-green"></span>
            </span>
            <span className="hero-titlebar-name">Vinit Dubey Portfolio: ~</span>
          </div>

          <div className="hero-body">
            <p className="hero-line">
              <span className="hero-prompt">$</span> My Detaiils
            </p>
            <p className="hero-output">Vinit Dubey — born on 29 Oct 2003 in Vranasi, UttarPradesh, India</p>

            <p className="hero-line">
              <span className="hero-prompt">$</span> Education
            </p>
            <p className="hero-output">
              Computer Science undergraduate specializing in <strong>Cyber Security</strong>,
              with hands-on experience across Python development, data analysis, and
              threat detection.
            </p>

            <p className="hero-line">
              <span className="hero-prompt">$</span> Vinit./portfolio
              <span className="hero-cursor">_</span>
            </p>
            <p className="hero-hint">education · projects · skills · achievements · contact</p>
          </div>
        </div>

        
        <div className="preview-grid">
          <div className="card">
            <p className="card-title"><span className="accent-dot"></span>Featured Certifications</p>
            <div className="tag-row">
              <span className="tag">Data Analytics</span>
              <span className="tag">Cybersecurity Management</span>
              <span className="tag">Python Programming</span>
              <span className="tag">Data Analysis</span>
            </div>
            <p style={{ marginTop: '14px' }}>
              Professional certifications covering SQL, Power BI, vulnerability
              assessment, and applied Python — see the full breakdown below.
            </p>
            <Link to="/achievements" className="btn-link">view all achievements →</Link>
          </div>

          <div className="card">
            <p className="card-title"><span className="accent-dot"></span>Core Skills</p>
            <div className="tag-row">
              <span className="tag">Python</span>
              <span className="tag">JavaScript</span>
              <span className="tag">React.js</span>
              <span className="tag">SQL</span>
              <span className="tag">Nmap / Wireshark</span>
              <span className="tag">Power BI</span>
            </div>
            <p style={{ marginTop: '14px' }}>
              Full-stack development, network security tooling, and data
              analytics — full skill set below you can check.
            </p>
            <Link to="/skill" className="btn-link">view all skills →</Link>
          </div>
        </div>
         

      </div>
    </div>
  )
}

export default Home


