import React from 'react'
import { Link } from 'react-router-dom'
import StudyTracker from '../components/StudyTracker.jsx'

export default function Home() {
  return (
    <div className="stack">
      <section className="hero panel">
        <div>
          <p className="eyebrow">GUJARAT VIDYAPITH · 2026–27</p>
          <h1>Your semester, in one place.</h1>
          <p>Keep your student details, courses, and study goals together.</p>
          <div className="button-row">
            <Link className="button" to="/portal">Open student portal</Link>
            <Link className="button button-outline" to="/about">About this project</Link>
          </div>
        </div>
        <div className="hero-badge"><span>SEMESTER</span><strong>01</strong><small>MCA · 2026–27</small></div>
      </section>
      <section className="feature-grid">
        <article className="panel feature-card"><span className="feature-number">01</span><h2>Profile</h2><p>Save your course and contact details in MongoDB.</p></article>
        <article className="panel feature-card"><span className="feature-number">02</span><h2>Courses</h2><p>Track semester progress and mark lessons complete.</p></article>
        <article className="panel feature-card"><span className="feature-number">03</span><h2>Notices</h2><p>Search sample notices fetched from a public API.</p></article>
      </section>
      <StudyTracker />
    </div>
  )
}
