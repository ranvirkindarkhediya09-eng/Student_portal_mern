import React from 'react'
import { Link } from 'react-router-dom'
import Navbar from './Navbar.jsx'


export default function Header() {
  return (
    <header className="site-header">
      <Link className="brand" to="/">Student Portal</Link>
      <Navbar />
    </header>
  )
}
