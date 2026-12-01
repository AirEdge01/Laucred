import { useState } from 'react'

const categories = ['All', 'Regular', 'Associate', 'Affiliate', 'Student', 'Facilitator', 'Observer']

// name, rank, specialization, category, institution, email
const members = [
  ['Toyin Emmanuel Olatunji', 'Professor, Lead and Principal Investigator', 'Sustainability Accounting and Finance', 'Regular', 'LAUTECH', 'teolatunji@lautech.edu.ng'],
  ['Adekunle Rahman Onaolapo', 'Professor', 'Sustainability Finance and Policy', 'Regular', 'LAUTECH', 'araonaolapo@lautech.edu.ng'],
  ['Morufu Oladeinde Oladejo', 'Professor', 'Management Accounting and Corporate Governance', 'Associate', 'LAUTECH', 'mooladejo@lautech.edu.ng'],
  ['Lateef Oyewole Alamu', 'Professor', 'Forest Resources Management', 'Associate', 'LAUTECH', 'loalamu@lautech.edu.ng'],
  ['Felix Ebun Araoye', 'Senior Lecturer', 'Environmental and Corporate Governance', 'Regular', 'LAUTECH', 'fearaoye@lautech.edu.ng'],
  ['Joshua Remi Aworemi', 'Professor', 'Transport Operations Management', 'Observer', 'LAUTECH', 'jraworemi@lautech.edu.ng'],
]

export default function Members() {
  const [category, setCategory] = useState('All')
  const [search, setSearch] = useState('')

  const shown = members.filter(m => {
    const matchCategory = category === 'All' || m[3] === category
    const matchSearch = (m[0] + m[2] + m[4]).toLowerCase().includes(search.toLowerCase())
    return matchCategory && matchSearch
  })

  return (
    <>
      <div className="text-white py-5" style={{ background: '#0A1F3D' }}>
        <div className="container">
          <h1 style={{ fontSize: 'clamp(2.1rem, 5vw, 3.4rem)' }}>Members</h1>
          <p className="fs-5 mt-3 mb-0" style={{ opacity: 0.85 }}>
            Researchers and collaborators across disciplines and institutions.
          </p>
        </div>
      </div>

      <section className="py-5">
        <div className="container py-lg-3">
          <div className="d-flex flex-wrap gap-2 align-items-center mb-4">
            <input
              type="search"
              className="form-control rounded-pill"
              style={{ maxWidth: 260 }}
              placeholder="Search name or specialization"
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
            {categories.map(c => (
              <button
                key={c}
                onClick={() => setCategory(c)}
                className={`btn btn-sm rounded-pill px-3 ${category === c ? 'btn-success' : 'btn-outline-secondary'}`}
              >
                {c}
              </button>
            ))}
          </div>

          {shown.length === 0 && (
            <div className="text-center text-secondary p-5 rounded" style={{ border: '2px dashed #D9E1DC' }}>
              No members match this search. Clear the filter to see everyone.
            </div>
          )}

          <div className="row g-4">
            {shown.map(m => (
              <div className="col-md-6 col-lg-4" key={m[0]}>
                <div className="card h-100 border-0 shadow-sm" style={{ borderLeft: '4px solid #0E3B2F', borderRadius: 4 }}>
                  <div className="card-body p-4">
                    <div
                      className="d-grid mb-3 fw-bold rounded-circle"
                      style={{ width: 54, height: 54, background: '#0A1F3D', color: '#C8A04A', placeItems: 'center', fontSize: '1.2rem' }}
                    >
                      {m[0].split(' ').map(w => w[0]).slice(0, 2).join('')}
                    </div>
                    <span className="badge rounded-pill mb-2" style={{ background: '#E3EEE8', color: '#0E3B2F' }}>{m[3]}</span>
                    <h5>{m[0]}</h5>
                    <p className="text-secondary mb-1">{m[1]}, {m[4]}</p>
                    <p className="text-secondary mb-2">{m[2]}</p>
                    <a href={`mailto:${m[5]}`} className="small">{m[5]}</a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}