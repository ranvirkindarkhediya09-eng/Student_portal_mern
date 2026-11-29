import React ,{ useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import CourseCard from '../components/CourseCard.jsx'

const USERS_API = 'http://localhost:2020/api/users'
const COURSES_API = 'http://localhost:2020/api/courses'

export default function Dashboard() {
  const [student, setStudent] = useState(null)
  const [courses, setCourses] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const navigate = useNavigate()

  useEffect(() => {
    const studentId = sessionStorage.getItem('studentId')
    if (!studentId) {
      navigate('/portal', { replace: true })
      return
    }

    async function loadDashboard() {
      try {
        const userResponse = await fetch(`${USERS_API}/${studentId}`)
        const user = await userResponse.json()
        if (!userResponse.ok) throw new Error(user.message || 'Could not load student')
        if (!user.course) {
          navigate('/portal', { replace: true })
          return
        }
        setStudent(user)

        const query = new URLSearchParams({ program: user.course, semester: user.semester })
        const courseResponse = await fetch(`${COURSES_API}?${query}`)
        const courseData = await courseResponse.json()
        if (!courseResponse.ok) throw new Error(courseData.message || 'Could not load courses')
        setCourses(courseData)
      } catch (loadError) {
        setError(loadError.message)
      } finally {
        setLoading(false)
      }
    }
    loadDashboard()
  }, [navigate])

  async function markLessonDone(courseId) {
    const currentCourse = courses.find((course) => course._id === courseId)
    const progress = Math.min(currentCourse.progress + 10, 100)
    const status = progress === 100 ? 'Completed' : progress >= 80 ? 'Almost done' : 'In progress'
    try {
      const response = await fetch(`${COURSES_API}/${courseId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ progress, status }),
      })
      const updatedCourse = await response.json()
      if (!response.ok) throw new Error(updatedCourse.message || 'Could not update course')
      setCourses((oldCourses) => oldCourses.map((course) => course._id === courseId ? updatedCourse : course))
    } catch (updateError) {
      setError(updateError.message)
    }
  }

  const average = courses.length
    ? Math.round(courses.reduce((total, course) => total + course.progress, 0) / courses.length)
    : 0

  if (loading) return <p className="panel state-box">Loading your dashboard…</p>
  if (!student) return <p className="panel state-box">Your profile is not available. <Link to="/portal">Open the portal</Link>.</p>

  return (
    <div className="stack">
      <section className="welcome-row">
        <div><p className="eyebrow">STUDENT DASHBOARD</p><h1>Welcome, {student.name}</h1><p className="muted">{student.course} · Semester {student.semester}</p></div>
        <Link className="button button-outline" to="/portal">Edit profile</Link>
      </section>
      {error && <p className="error-message" role="alert">{error}</p>}
      <section className="stats-grid">
        <article className="panel stat-card"><p>Enrolled courses</p><strong>{courses.length}</strong></article>
        <article className="panel stat-card"><p>Average progress</p><strong>{average}%</strong></article>
        <article className="panel stat-card"><p>Program</p><strong>{student.course}</strong></article>
      </section>
      <section className="panel">
        <div className="section-heading"><div><p className="eyebrow">YOUR SEMESTER</p><h2>My courses</h2></div><span className="muted">{courses.length} courses</span></div>
        {courses.length === 0
          ? <p className="empty-state">No courses are listed for this program and semester yet. Ask the admin to add them.</p>
          : <div className="course-grid">{courses.map((course) => (
            <CourseCard key={course._id} {...course} onLessonDone={() => markLessonDone(course._id)} />
          ))}</div>}
      </section>
    </div>
  )
}
