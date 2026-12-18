import { useState } from 'react'
import { content } from '../content.js'

const STORAGE_KEY = 'savebob-waitlist-emails'
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function readEmails() {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY)
    if (stored === null) {
      return { emails: [], failed: false }
    }

    const parsed = JSON.parse(stored)
    if (!Array.isArray(parsed) || parsed.some((email) => typeof email !== 'string')) {
      throw new TypeError('Stored waitlist data must be an array of email addresses.')
    }

    return {
      emails: [...new Set(parsed.map((email) => email.trim().toLowerCase()))],
      failed: false,
    }
  } catch (error) {
    console.error('Failed to read waitlist emails from localStorage.', error)
    return { emails: [], failed: true }
  }
}

function Waitlist() {
  const [initialData] = useState(readEmails)
  const [email, setEmail] = useState('')
  const [emails, setEmails] = useState(initialData.emails)
  const [message, setMessage] = useState(
    initialData.failed ? content.waitlist.storageError : '',
  )

  function handleSubmit(event) {
    event.preventDefault()
    const normalizedEmail = email.trim().toLowerCase()

    if (!EMAIL_PATTERN.test(normalizedEmail)) {
      setMessage(content.waitlist.error)
      return
    }

    const storedEmails = readEmails().emails
    const currentEmails = [...new Set([...storedEmails, ...emails])]
    if (currentEmails.includes(normalizedEmail)) {
      setEmails(currentEmails)
      setMessage(content.waitlist.duplicate)
      return
    }

    const updatedEmails = [...currentEmails, normalizedEmail]
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedEmails))
      setEmails(updatedEmails)
      setEmail('')
      setMessage(content.waitlist.done)
    } catch (error) {
      console.error('Failed to save waitlist email to localStorage.', error)
      setMessage(content.waitlist.storageError)
    }
  }

  return (
    <section className="waitlist section-shell" id="waitlist">
      <div className="waitlist-content">
        <div className="section-heading">
          <h2>{content.waitlist.title}</h2>
          <p>{content.waitlist.description}</p>
        </div>
        <form className="waitlist-form" onSubmit={handleSubmit} noValidate>
          <label htmlFor="waitlist-email">{content.waitlist.emailLabel}</label>
          <div className="waitlist-controls">
            <input
              id="waitlist-email"
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder={content.waitlist.emailPlaceholder}
              autoComplete="email"
              inputMode="email"
            />
            <button type="submit">{content.waitlist.button}</button>
          </div>
        </form>
        {message && <p className="waitlist-message" role="status">{message}</p>}
        <p className="waitlist-count">
          {content.waitlist.count.replace('{count}', String(emails.length))}
        </p>
      </div>
    </section>
  )
}

export default Waitlist
