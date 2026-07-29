import React from 'react'
import './theme.css'

const certs = [
  {
    title: 'Data Analytics',
    desc: "Developed strong analytical thinking and data interpretation skills using SQL, Microsoft Excel, and Power BI — learning to clean, analyze, visualize, and present data to support data-driven business decisions through interactive dashboards and insightful reports.",
  },
  {
    title: 'Cybersecurity Management',
    desc: 'Gained practical knowledge of network security, vulnerability assessment, risk management, ethical hacking fundamentals, threat detection, and security best practices — working with industry-standard tools to understand how organizations protect their systems and data.',
  },
  {
    title: 'Python Programming',
    desc: 'Strengthened programming fundamentals including object-oriented programming, data structures, file handling, exception handling, and automation — applying Python to build practical applications and solve algorithmic problems.',
  },
  {
    title: 'Data Analysis',
    desc: 'Enhanced the ability to collect, process, transform, and analyze datasets to uncover meaningful insights — identifying trends, evaluating performance, and communicating findings through reports and visualizations.',
  },
]

const Achievements = () => {
  return (
    <div className="page-shell">
      <div className="page-container">
        <p className="section-label">cd ~/achievements</p>
        <h2 className="section-title">Achievements &amp; Certifications</h2>

        <p className="section-intro">
          Throughout my academic journey, I've focused on strengthening my technical
          expertise through professional certifications in Data Analytics,
          Cybersecurity Management, Python Programming, and Data Analysis —
          building both theoretical knowledge and practical, real-world
          problem-solving ability.
        </p>

        <div className="card-grid">
          {certs.map((c) => (
            <div className="card" key={c.title}>
              <p className="card-title"><span className="accent-dot"></span>{c.title}</p>
              <p>{c.desc}</p>
            </div>
          ))}
        </div>

        <div className="prose" style={{ marginTop: '26px' }}>
          <p>
            Together, these certifications reflect a commitment to continuous
            learning and professional growth — equipping me to contribute
            effectively as a Software Developer, Data Analyst, or Cybersecurity
            Professional in a dynamic, fast-paced environment.
          </p>
        </div>
      </div>
    </div>
  )
}

export default Achievements

