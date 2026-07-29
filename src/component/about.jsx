import React from 'react'
import './theme.css'

const About = () => {
  return (
    <div className="page-shell">
      <div className="page-container">
        <p className="section-label">cd ~/about</p>
        <h2 className="section-title">Know a Bit About Me</h2>

        <div className="prose">
          <p>
            Detail-oriented Computer Science undergraduate specializing in <strong>Cyber
            Security</strong>, with a strong foundation in Python programming, Data
            Structures &amp; Algorithms, web development, and core cybersecurity
            principles.
          </p>
          <p>
            I build software solutions, analyze data, and develop projects using Python,
            machine learning, and modern development tools. I'm familiar with security
            monitoring, threat detection, and network analysis, alongside hands-on
            experience in problem-solving, debugging, and application development.
          </p>
          <p>
            I'm passionate about coding, learning new technologies, and contributing to
            innovative software and security solutions in dynamic environments.
          </p>
        </div>
      </div>
    </div>
  )
}

export default About
