import React ,{ useEffect, useState } from 'react'

const API = 'http://localhost:2020/api/courses'
const emptyCourse = { code: '', title: '', program: 'MCA', semester: 1, progress: 0, status: 'In progress' }

export default function Admin() {
  const [courses, setCourses] = useState([])
  const [form, setForm] = useState(emptyCourse)
  const [editingId, setEditingId] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(true)

  async function loadCourses() {
    setLoading(true)
    try {
      const response = await fetch(API)
      const data = await response.json()
      if (!response.ok) throw new Error(data.message || 'Could not load courses')
      setCourses(data)
    } catch (loadError) {
      setError(loadError.message)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { loadCourses() }, [])

  function changeField(event) {
    const { name, value } = event.target
    setForm((oldForm) => ({ ...oldForm, [name]: ['semester', 'progress'].includes(name) ? Number(value) : value }))
  }

  async function saveCourse(event) {
    event.preventDefault()
    setError('')
    const url = editingId ? `${API}/${editingId}` : API
    try {
      const response = await fetch(url, {
        method: editingId ? 'PUT' : 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      const data = await response.json()
      if (!response.ok) throw new Error(data.message || 'Could not save course')
      setForm(emptyCourse)
      setEditingId('')
      await loadCourses()
    } catch (saveError) {
      setError(saveError.message)
    }
  }

  function editCourse(course) {
    setEditingId(course._id)
    setForm({
      code: course.code,
      title: course.title,
      program: course.program,
      semester: course.semester,
      progress: course.progress,
      status: course.status,
    })
  }

  async function deleteCourse(id) {
    setError('')
    try {
      const response = await fetch(`${API}/${id}`, { method: 'DELETE' })
      const data = await response.json()
      if (!response.ok) throw new Error(data.message || 'Could not delete course')
      setCourses((oldCourses) => oldCourses.filter((course) => course._id !== id))
      if (editingId === id) {
        setEditingId('')
        setForm(emptyCourse)
      }
    } catch (deleteError) {
      setError(deleteError.message)
    }
  }

  return (
    <div className="stack">
      <section className="panel form-page">
        <p className="eyebrow">DEMO ADMIN · NO LOGIN</p>
        <h1>{editingId ? 'Edit course' : 'Add a course'}</h1>
        <form className="form-grid" onSubmit={saveCourse}>
          <label>Course code<input name="code" value={form.code} onChange={changeField} required /></label>
          <label>Course title<input name="title" value={form.title} onChange={changeField} required /></label>
          <label>Program<input name="program" value={form.program} onChange={changeField} required /></label>
          <label>Semester<input type="number" name="semester" min="1" value={form.semester} onChange={changeField} required /></label>
          <label>Progress (%)<input type="number" name="progress" min="0" max="100" value={form.progress} onChange={changeField} required /></label>
          <label>Status<select name="status" value={form.status} onChange={changeField}>
            <option>In progress</option><option>Almost done</option><option>Completed</option>
          </select></label>
          <div className="button-row full-field">
            <button className="button" type="submit">{editingId ? 'Save changes' : 'Add course'}</button>
            {editingId && <button className="button button-outline" type="button" onClick={() => { setEditingId(''); setForm(emptyCourse) }}>Cancel edit</button>}
          </div>
        </form>
        {error && <p className="error-message" role="alert">{error}</p>}
      </section>

      <section className="panel table-panel">
        <div className="section-heading"><div><p className="eyebrow">COURSE COLLECTION</p><h2>Manage courses</h2></div><span>{courses.length} total</span></div>
        {loading ? <p>Loading courses…</p> : courses.length === 0 ? <p>No courses yet. Add one above.</p> : (
          <div className="table-scroll"><table>
            <thead><tr><th>Code</th><th>Title</th><th>Program</th><th>Sem.</th><th>Progress</th><th>Actions</th></tr></thead>
            <tbody>{courses.map((course) => (
              <tr key={course._id}>
                <td>{course.code}</td><td>{course.title}</td><td>{course.program}</td><td>{course.semester}</td><td>{course.progress}%</td>
                <td className="table-actions"><button className="button button-small" onClick={() => editCourse(course)}>Edit</button><button className="button button-small button-danger" onClick={() => deleteCourse(course._id)}>Delete</button></td>
              </tr>
            ))}</tbody>
          </table></div>
        )}
      </section>
    </div>
  )
}
