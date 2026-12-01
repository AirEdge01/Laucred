import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="text-white pt-5 pb-4" style={{ background: '#0A1F3D' }}>
      <div className="container">
        <div className="row g-4">
          <div className="col-lg-6">
            <h5>Sustainability Accounting and Finance Research Initiative</h5>
            <p className="mt-2 mb-0" style={{ opacity: 0.8 }}>
              Research for Responsible Business in a Sustainable World.
            </p>
          </div>

          <div className="col-6 col-lg-2">
            <strong>Explore</strong>
            <div className="d-flex flex-column mt-2">
              <Link className="text-white text-decoration-none py-1" to="/about">About</Link>
              <Link className="text-white text-decoration-none py-1" to="/research">Research</Link>
              <Link className="text-white text-decoration-none py-1" to="/members">Members</Link>
              <Link className="text-white text-decoration-none py-1" to="/join">Join SAFRI</Link>
            </div>
          </div>

          <div className="col-6 col-lg-4">
            <strong>Find us</strong>
            <p className="mt-2 mb-1" style={{ opacity: 0.85 }}>
              Department of Accounting, Faculty of Management Sciences, LAUTECH, Ogbomoso
            </p>
            <a className="text-white" href="mailto:teolatunji@lautech.edu.ng">teolatunji@lautech.edu.ng</a>
          </div>
        </div>

        <p className="mt-4 pt-3 mb-0 small" style={{ borderTop: '1px solid rgba(255,255,255,.15)', opacity: 0.7 }}>
          © {new Date().getFullYear()} SAFRI, Ladoke Akintola University of Technology. All rights reserved.
        </p>
      </div>
    </footer>
  )
}