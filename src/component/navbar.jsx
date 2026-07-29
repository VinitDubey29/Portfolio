import React from 'react'
import { NavLink } from 'react-router-dom'
import './navbar.css'

const links = [
  { to: '/home', label: '~/home' },
  { to: '/about', label: '~/about' },
  { to: '/education', label: '~/education' },
  { to: '/project', label: '~/projects' },
  { to: '/skill', label: '~/skills' },
  { to: '/achievements', label: '~/achievements' },
  { to: '/contact', label: '~/contact' },
]

function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-inner">
        <div className="navbar-brand">
          <span className="navbar-dots">
            <span className="dot-red"></span>
            <span className="dot-yellow"></span>
            <span className="dot-green"></span>
          </span>
          <span className="navbar-path">vinit@portfolio:~$</span>
        </div>

        <ul className="navbar-list">
          {links.map((link) => (
            <li key={link.to}>
              <NavLink
                to={link.to}
                className={({ isActive }) => 'nav-item' + (isActive ? ' active' : '')}
              >
                {link.label}
              </NavLink>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  )
}

export default Navbar
