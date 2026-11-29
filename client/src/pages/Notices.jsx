import React ,{ useEffect, useState } from 'react'

export default function Notices() {
  const [notices, setNotices] = useState([])
  const [search, setSearch] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    async function loadNotices() {
      try {
        const response = await fetch('https://jsonplaceholder.typicode.com/posts')
        if (!response.ok) throw new Error('The notices service returned an error.')
        setNotices(await response.json())
      } catch (fetchError) {
        setError(fetchError.message || 'Could not load notices.')
      } finally {
        setLoading(false)
      }
    }
    loadNotices()
  }, [])

  const visibleNotices = notices.filter((notice) =>
    `${notice.title} ${notice.body}`.toLowerCase().includes(search.toLowerCase()),
  )

  return (
    <section className="panel content-page">
      <p className="eyebrow">CAMPUS UPDATES</p>
      <h1>Notices</h1>
      <label className="search-label">Search notices
        <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search by title or text" />
      </label>
      {loading && <p>Loading notices…</p>}
      {error && <p className="error-message" role="alert">{error}</p>}
      {!loading && !error && <div className="notice-list">{visibleNotices.slice(0, 5).map((notice) => (
        <article className="notice-item" key={notice.id}><span>NOTICE {notice.id}</span><h2>{notice.title}</h2><p>{notice.body}</p></article>
      ))}</div>}
      {!loading && !error && visibleNotices.length === 0 && <p>No notices match your search.</p>}
    </section>
  )
}
