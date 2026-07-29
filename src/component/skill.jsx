import React from 'react'
import './theme.css'

const skillGroups = [
  {
    title: 'Languages',
    tags: ['Python', 'JavaScript', 'C++', 'SQL', 'HTML', 'CSS'],
  },
  {
    title: 'Frameworks & Backend',
    tags: ['React.js', 'Node.js', 'Express.js', 'Django', 'Spring Boot'],
  },
  {
    title: 'Databases',
    tags: ['MongoDB', 'SQL Databases'],
  },
  {
    title: 'Operating Systems',
    tags: ['Windows Server', 'Linux / Ubuntu', 'Kali Linux'],
  },
  {
    title: 'Security & Monitoring',
    tags: ['Active Directory', 'Event Logs', 'Syslog', 'Auditd', 'Nessus', 'OpenVAS', 'Nmap', 'Wireshark'],
  },
  {
    title: 'Developer Tools',
    tags: ['VS Code', 'GitHub', 'Docker', 'Postman', 'Termux'],
  },
  {
    title: 'Data & Analytics',
    tags: ['SQL', 'Microsoft Excel', 'Power BI', 'Data Visualization'],
  },
  {
    title: 'Core Concepts',
    tags: ['OOP', 'Data Structures & Algorithms', 'DBMS', 'Computer Networks', 'Software Development', 'Problem Solving'],
  },
]

const Skill = () => {
  return (
    <div className="page-shell">
      <div className="page-container">
        <p className="section-label">cd ~/skills</p>
        <h2 className="section-title">Skills</h2>
        <p className="section-intro">
          A diverse technical skill set spanning software development, cybersecurity,
          and data analytics — built to develop efficient, scalable, and secure
          applications.
        </p>

        <div className="card-grid">
          {skillGroups.map((group) => (
            <div className="card" key={group.title}>
              <p className="card-title"><span className="accent-dot"></span>{group.title}</p>
              <div className="tag-row">
                {group.tags.map((tag) => (
                  <span className="tag" key={tag}>{tag}</span>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="card" style={{ marginTop: '18px' }}>
          <p className="card-title"><span className="accent-dot"></span>Soft Skills</p>
          <p>
            Leadership, communication, teamwork, analytical thinking, and time
            management — allowing me to collaborate effectively, adapt quickly to
            new technologies, and contribute successfully in dynamic and challenging
            professional environments.
          </p>
        </div>
      </div>
    </div>
  )
}

export default Skill