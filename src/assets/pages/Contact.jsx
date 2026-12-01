import { useState } from 'react'

const API = import.meta.env.VITE_API_URL || ''

export default function Contact() {
  const [status, setStatus] = useState('idle') // idle, sending, done, error

  async function handleSubmit(e) {
    e.preventDefault()
    setStatus('sending')
    const form = e.target
    const data = Object.fromEntries(new FormData(form))

    try {
      if (API) {
        const res = await fetch(`${API}/api/contact`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(data),
        })
        if (!res.ok) throw new Error('failed')
      }
      setStatus('done')
      form.reset()
    } catch {
      setStatus('error')
    }
  }

  return (
    <>
      <div className="text-white py-5" style={{ background: '#0A1F3D' }}>
        <div className="container">
          <h1 style={{ fontSize: 'clamp(2.1rem, 5vw, 3.4rem)' }}>Contact</h1>
          <p className="fs-5 mt-3 mb-0" style={{ opacity: 0.85 }}>
            Questions about research, partnerships, or membership.
          </p>
        </div>
      </div>

      <section className="py-5">
        <div className="container py-lg-3">
          <div className="row g-5">
            <div className="col-md-7">
              {status === 'done' ? (
                <div className="alert alert-success">Thank you. Your message has been sent.</div>
              ) : (
                <form onSubmit={handleSubmit} className="d-grid gap-3">
                  <div>
                    <label className="form-label fw-semibold">Your name</label>
                    <input name="name" type="text" className="form-control" required />
                  </div>
                  <div>
                    <label className="form-label fw-semibold">Email address</label>
                    <input name="email" type="email" className="form-control" required />
                  </div>
                  <div>
                    <label className="form-label fw-semibold">Message</label>
                    <textarea name="message" rows="5" className="form-control" required />
                  </div>

                  {status === 'error' && (
                    <div className="alert alert-danger mb-0">
                      We could not send your message. Check your connection and try again, or email teolatunji@lautech.edu.ng.
                    </div>
                  )}

                  <button className="btn btn-gold align-self-start" disabled={status === 'sending'}>
                    {status === 'sending' ? 'Sending' : 'Send message'}
                  </button>
                </form>
              )}
            </div>

            <div className="col-md-5">
              <h5>Visit or write</h5>
              <p className="text-secondary mt-2">
                Department of Accounting, Faculty of Management Sciences Building, Ladoke Akintola University of
                Technology, Ogbomoso.
              </p>
              <a href="mailto:teolatunji@lautech.edu.ng">teolatunji@lautech.edu.ng</a>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}