import { useState } from 'react'

const API = import.meta.env.VITE_API_URL || ''

export default function Join() {
    const [status, setStatus] = useState('idle') // idle, sending, done, error

    async function handleSubmit(e) {
        e.preventDefault()
        setStatus('sending')
        const form = e.target
        const data = Object.fromEntries(new FormData(form))

        try {
            if (API) {
                const res = await fetch(`${API}/api/applications`, {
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
                    <h1 style={{ fontSize: 'clamp(2.1rem, 5vw, 3.4rem)' }}>Join SAFRI</h1>
                    <p className="fs-5 mt-3 mb-0" style={{ opacity: 0.85 }}>
                        Apply for membership. The group lead reviews every application.
                    </p>
                </div>
            </div>

            <section className="py-5">
                <div className="container py-lg-3" style={{ maxWidth: 680 }}>
                    {status === 'done' ? (
                        <div className="alert alert-success">
                            Thank you. Your application has been received and the group lead will reply by email.
                        </div>
                    ) : (
                        <form onSubmit={handleSubmit} className="d-grid gap-3">
                            <div>
                                <label className="form-label fw-semibold">Full name</label>
                                <input name="name" type="text" className="form-control" required />
                            </div>
                            <div>
                                <label className="form-label fw-semibold">Email address</label>
                                <input name="email" type="email" className="form-control" required />
                            </div>
                            <div>
                                <label className="form-label fw-semibold">Institution</label>
                                <input name="institution" type="text" className="form-control" required />
                            </div>
                            <div>
                                <label className="form-label fw-semibold">Rank and highest qualification</label>
                                <input name="rank" type="text" className="form-control" required />
                            </div>
                            <div>
                                <label className="form-label fw-semibold">Area of specialization</label>
                                <input name="specialization" type="text" className="form-control" required />
                            </div>
                            <div>
                                <label className="form-label fw-semibold">Membership category</label>
                                <select name="category" className="form-select" required>
                                    <option>Regular</option>
                                    <option>Associate</option>
                                    <option>Affiliate</option>
                                    <option>Student</option>
                                    <option>Facilitator</option>
                                    <option>Observer</option>
                                </select>
                            </div>
                            <div>
                                <label className="form-label fw-semibold">Why do you want to join?</label>
                                <textarea name="message" rows="5" className="form-control" required />
                            </div>

                            {status === 'error' && (
                                <div className="alert alert-danger mb-0">
                                    We could not send your application. Check your connection and try again.
                                </div>
                            )}

                            <button className="btn btn-gold align-self-start" disabled={status === 'sending'}>
                                {status === 'sending' ? 'Sending' : 'Submit application'}
                            </button>
                        </form>
                    )}
                </div>
            </section>
        </>
    )
}