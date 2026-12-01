// Add your real entries here.
// Publication example: { title: 'Paper title', authors: 'Olatunji, T. E.', year: 2026, journal: 'Journal name' }
// Event example: { title: 'Annual Conference', date: 'March 12, 2027', place: 'LAUTECH, Ogbomoso' }
const publications = []
const events = []

export default function Insights() {
  return (
    <>
      <div className="text-white py-5" style={{ background: '#0A1F3D' }}>
        <div className="container">
          <h1 style={{ fontSize: 'clamp(2.1rem, 5vw, 3.4rem)' }}>Publications and events</h1>
          <p className="fs-5 mt-3 mb-0" style={{ opacity: 0.85 }}>Our scholarship, conferences, and workshops.</p>
        </div>
      </div>

      <section className="py-5">
        <div className="container py-lg-3">
          <h2>Publications</h2>
          {publications.length === 0 && (
            <div className="text-center text-secondary p-5 rounded mt-3" style={{ border: '2px dashed #D9E1DC' }}>
              Our first publications will appear here.
            </div>
          )}
          <div className="row g-4 mt-1">
            {publications.map(p => (
              <div className="col-md-6 col-lg-4" key={p.title}>
                <div className="card h-100 border-0 shadow-sm" style={{ borderLeft: '4px solid #0E3B2F', borderRadius: 4 }}>
                  <div className="card-body p-4">
                    <h5>{p.title}</h5>
                    <p className="text-secondary mb-0">{p.authors} ({p.year}). {p.journal}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <h2 className="mt-5 pt-3">Events</h2>
          {events.length === 0 && (
            <div className="text-center text-secondary p-5 rounded mt-3" style={{ border: '2px dashed #D9E1DC' }}>
              No events are scheduled yet. Join the group to hear about upcoming conferences and workshops.
            </div>
          )}
          <div className="row g-4 mt-1">
            {events.map(e => (
              <div className="col-md-6 col-lg-4" key={e.title}>
                <div className="card h-100 border-0 shadow-sm" style={{ borderLeft: '4px solid #0E3B2F', borderRadius: 4 }}>
                  <div className="card-body p-4">
                    <h5>{e.title}</h5>
                    <p className="text-secondary mb-0">{e.date}, {e.place}</p>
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