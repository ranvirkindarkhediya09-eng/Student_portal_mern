import React from 'react'
import { NavLink } from 'react-router-dom'

export default function Navbar() {
  const linkClass = ({ isActive }) => isActive ? 'nav-link active' : 'nav-link'

  return (
    <nav className="navbar" aria-label="Main navigation">
      <NavLink to="/" end className={linkClass}>Home</NavLink>
      <NavLink to="/about" className={linkClass}>About</NavLink>
      <NavLink to="/notices" className={linkClass}>Notices</NavLink>
      <NavLink to="/contact" className={linkClass}>Contact</NavLink>
      <NavLink to="/portal" className={linkClass}>Portal</NavLink>
      <NavLink to="/dashboard" className={linkClass}>Dashboard</NavLink>
      <NavLink to="/admin" className={linkClass}>Admin</NavLink>
    </nav>
  )
}
