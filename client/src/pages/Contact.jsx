import React ,{ useState } from 'react'

export default function Contact() {
  const [message, setMessage] = useState('')

  function handleSubmit(event) {
    event.preventDefault()
    setMessage('Thanks! Your contact form is valid. This demo does not send email.')
    event.currentTarget.reset()
  }

  return (
    <section className="panel form-page">
      <p className="eyebrow">CONTACT</p>
      <h1>Send a message</h1>
      <form className="form-grid" onSubmit={handleSubmit}>
        <label>Name<input name="name" required minLength="2" placeholder="Your name" /></label>
        <label>Email<input name="email" type="email" required placeholder="Your email" /></label>
        <label className="full-field">Message<textarea name="message" rows="5" required minLength="5" placeholder="Your message" /></label>
        <button className="button" type="submit">Send message</button>
      </form>
      {message && <p className="success-message" role="status">{message}</p>}
    </section>
  )
}
