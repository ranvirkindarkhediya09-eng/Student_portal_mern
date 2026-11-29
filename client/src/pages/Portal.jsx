import React ,{ useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'

const API = 'http://localhost:2020/api/users'
const blankForm = {
  name: '', email: '', course: '', enrollmentNumber: '', phone: '', semester: 1,
}

export default function Portal() {
  const [form, setForm] = useState(blankForm)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [message, setMessage] = useState('')
  const navigate = useNavigate()
  const studentId = sessionStorage.getItem('studentId')

  useEffect(() => {
    if (!studentId) return
    async function loadStudent() {
      setLoading(true)
      try {
        const response = await fetch(`${API}/${studentId}`)
        const data = await response.json()
        if (!response.ok) throw new Error(data.message || 'Could not load profile')
        setForm({
          name: data.name || '',
          email: data.email || '',
          course: data.course || '',
          enrollmentNumber: data.enrollmentNumber || '',
          phone: data.phone || '',
          semester: data.semester || 1,
        })
      } catch (loadError) {
        setError(loadError.message)
      } finally {
        setLoading(false)
      }
    }
    loadStudent()
  }, [studentId])

  function changeField(event) {
    const { name, value } = event.target
    setForm((oldForm) => ({ ...oldForm, [name]: name === 'semester' ? Number(value) : value }))
  }

  async function handleSubmit(event) {
    event.preventDefault()
    setError('')
    setMessage('')
    const method = studentId ? 'PUT' : 'POST'
    const url = studentId ? `${API}/${studentId}` : API

    try {
      const response = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      const data = await response.json()
      if (!response.ok) throw new Error(data.message || 'Could not save profile')
      // Keep only the database id in session storage.
      sessionStorage.setItem('studentId', data._id)
      setMessage('Profile saved. Opening your dashboard…')
      navigate('/dashboard')
    } catch (saveError) {
      setError(saveError.message)
    }
  }

  return (
    <div className="portal-overlay">
    <section className="panel form-page portal-card">
      <p className="eyebrow">STUDENT PORTAL</p>
      <h1>{studentId ? 'Update your profile' : 'Create your profile'}</h1>
      <p className="muted">Enter your student details. Required fields are checked before saving.</p>
      {loading && <p>Loading profile…</p>}
      <form className="form-grid" onSubmit={handleSubmit}>
        <label>Full name<input name="name" value={form.name} onChange={changeField} required minLength="2" /></label>
        <label>Email<input name="email" type="email" value={form.email} onChange={changeField} required /></label>
        <label>Course / program
          <select name="course" value={form.course} onChange={changeField} required>
            <option value="">Choose a program</option>
            <optgroup label="Computer Applications">
              <option value="MCA">MCA</option><option value="BCA">BCA</option><option value="BSc CS">B.Sc. Computer Science</option>
            </optgroup>
            <optgroup label="Engineering">
              <option value="BE CSE">B.E. Computer Science</option><option value="BE IT">B.E. Information Technology</option><option value="BE ECE">B.E. Electronics</option>
            </optgroup>
            <optgroup label="Commerce">
              <option value="BCom">B.Com</option><option value="MCom">M.Com</option><option value="MBA">MBA</option>
            </optgroup>
            <optgroup label="Science / Arts">
              <option value="BSc">B.Sc.</option><option value="MSc">M.Sc.</option><option value="BA">B.A.</option><option value="MA">M.A.</option>
            </optgroup>
            <optgroup label="Other"><option value="Other">Other</option></optgroup>
          </select>
        </label>
        <label>Enrollment number<input name="enrollmentNumber" value={form.enrollmentNumber} onChange={changeField} required /></label>
        <label>Phone number<input name="phone" type="tel" value={form.phone} onChange={changeField} pattern="[0-9]{10}" maxLength="10" placeholder="10 digits" required /></label>
        <label>Semester<input name="semester" type="number" min="1" max="12" value={form.semester} onChange={changeField} required /></label>
        <button className="button" type="submit" disabled={loading}>{studentId ? 'Save changes' : 'Create profile'}</button>
      </form>
      {error && <p className="error-message" role="alert">{error}</p>}
      {message && <p className="success-message" role="status">{message}</p>}
    </section>
    </div>
  )
}
