import React from 'react'
import './theme.css'

const Education = () => {
  return (
    <div className="page-shell">
      <div className="page-container">
        <p className="section-label">cd ~/education</p>
        <h2 className="section-title">Education</h2>

        <div className="card">
          <p className="card-title"><span className="accent-dot"></span>
            B.Tech. — Computer Science &amp; Engineering (Cyber Security)
          </p>
          <p style={{ color: 'var(--accent)', fontFamily: 'var(--font-mono)', fontSize: '0.82rem', marginBottom: '14px' }}>
            SRM University, Delhi NCR · Expected graduation 2026
          </p>
          <p>
            Currently pursuing a Bachelor of Technology in Computer Science and
            Engineering with a specialization in Cyber Security. Throughout this
            academic journey, I've built a strong foundation in programming, data
            structures and algorithms, web development, database management, and
            software engineering.
          </p>
          <p style={{ marginTop: '14px' }}>
            I'm passionate about solving real-world problems through technology and
            continuously sharpen my skills by working on practical projects using
            Python, Java, JavaScript, React, Express.js, and SQL — with the goal of
            contributing to an innovative organization as a software developer.
          </p>
        </div>
      </div>
    </div>
  )
}

export default Education
