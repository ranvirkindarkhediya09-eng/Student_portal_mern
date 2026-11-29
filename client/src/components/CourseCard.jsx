 import React from 'react'
 
 export default function CourseCard({ code, title, progress, status, onLessonDone }) {
  return (
    <article className="course-card">
      <div className="course-card-top">
        <span className="course-code">{code}</span>
        <span className="status-pill">{status}</span>
      </div>
      <h3>{title}</h3>
      <div className="progress-row">
        <div className="progress-track" aria-label={`${progress}% complete`}>
          <span style={{ width: `${progress}%` }} />
        </div>
        <strong>{progress}%</strong>
      </div>
      <button className="button button-small" onClick={onLessonDone} disabled={progress >= 100}>
        Mark lesson done
      </button>
    </article>
  )
}
