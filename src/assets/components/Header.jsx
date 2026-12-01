import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'

export default function Header() {
    const [open, setOpen] = useState(false)

    return (
        <nav className="navbar navbar-expand-lg navbar-dark fixed-top" style={{ background: '#0A1F3D' }}>
            <div className="container">
                <Link to="/" className="navbar-brand fw-bold" style={{ fontFamily: 'Newsreader, serif', fontSize: '1.5rem' }}>
                    SAFRI
                </Link>

                <button className="navbar-toggler" onClick={() => setOpen(!open)}>
                    <span className="navbar-toggler-icon" />
                </button>

                <div className={`collapse navbar-collapse ${open ? 'show' : ''}`} onClick={() => setOpen(false)}>
                    <div className="navbar-nav ms-auto align-items-lg-center">
                        <NavLink to="/" end className="nav-link px-3">Home</NavLink>
                        <NavLink to="/about" className="nav-link px-3">About</NavLink>
                        <NavLink to="/research" className="nav-link px-3">Research</NavLink>
                        <NavLink to="/members" className="nav-link px-3">Members</NavLink>
                        <NavLink to="/insights" className="nav-link px-3">Publications and Events</NavLink>
                        <NavLink to="/contact" className="nav-link px-3">Contact</NavLink>
                        <Link to="/join" className="btn btn-gold ms-lg-2 mt-2 mt-lg-0" style={{ padding: '.4rem 1.1rem' }}>
                            Join SAFRI
                        </Link>
                    </div>
                </div>
            </div>
        </nav>
    )
}