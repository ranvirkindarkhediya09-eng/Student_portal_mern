import React from 'react'

export default function About() {
  return (
    <section className="panel content-page">
      <p className="eyebrow">ABOUT THE PROJECT</p>
      <h1>A small MERN student portal</h1>
      <p>This project practises React components, forms, routes, API requests, Express, and MongoDB.</p>
      <div className="about-grid">
        <article><h2>Frontend</h2><p>React and Vite display pages and collect form input.</p></article>
        <article><h2>Backend</h2><p>Express routes send requests to Mongoose controllers.</p></article>
        <article><h2>Database</h2><p>MongoDB stores student and course documents.</p></article>
      </div>
    </section>
  )
}
