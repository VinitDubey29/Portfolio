import React from 'react'
import './theme.css'

const rows = [
  { label: 'Email', value: 'vinitdubey2903@gmail.com', href: 'mailto:vinitdubey2903@gmail.com' },
  { label: 'Mobile', value: '+91 9140929058', href: 'tel:+919140929058' },
  { label: 'LinkedIn', value: 'linkedin.com/in/vinit-dubey29', href: 'https://www.linkedin.com/in/vinit-dubey29' },
  { label: 'GitHub', value: 'github.com/VinitDubey29', href: 'https://github.com/VinitDubey29' },
  { label: 'Instagram', value: '@Satyam_29', href: 'https://instagram.com/Satyam_29' },
]

const Contact = () => {
  return (
    <div className="page-shell">
      <div className="page-container">
        <p className="section-label">cd ~/contact</p>
        <h2 className="section-title">Get In Touch</h2>

        <p className="section-intro">
          Thank you for visiting my portfolio! I'm always open to discussing
          software development opportunities, internships, freelance projects,
          collaborations, or new ideas. Reach out through any of the channels
          below and I'll get back to you as soon as possible.
        </p>

        <div>
          {rows.map((row) => (
            <div className="contact-row" key={row.label}>
              <span className="label">{row.label}</span>
              <a className="value" href={row.href} target="_blank" rel="noreferrer">
                {row.value}
              </a>
            </div>
          ))}
        </div>

        <p className="section-intro" style={{ marginTop: '26px' }}>
          Let's connect, collaborate, and build something amazing together!
        </p>
      </div>
    </div>
  )
}

export default Contact