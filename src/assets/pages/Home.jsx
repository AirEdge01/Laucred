import { Link } from 'react-router-dom'

const ledger = ['Climate and carbon', 'Biodiversity and natural capital', 'Social and human capital', 'Governance and accountability']

const goals = [
  ['Goal 12: Responsible Consumption and Production', '#BF8B2E'],
  ['Goal 7: Affordable and Clean Energy', '#C99A00'],
  ['Goal 8: Decent Work and Economic Growth', '#8F1838'],
  ['Goal 9: Industry, Innovation and Infrastructure', '#E0562B'],
  ['Goal 13: Climate Action', '#3F7E44'],
]

const areas = [
  ['Sustainability and integrated reporting', 'How organizations measure and disclose value beyond the balance sheet.'],
  ['Climate change and carbon accounting', 'Greenhouse gas inventories, carbon pricing, and transition risk in company accounts.'],
  ['Natural resource and biodiversity valuation', 'Putting forests, water, and ecosystems into decision-useful numbers.'],
  ['Social impact and human capital accounting', 'Measuring what organizations do for people, inside and outside the firm.'],
  ['Environmental taxation and fiscal policy', 'Tax and public finance tools that price pollution and reward stewardship.'],
  ['Corporate governance and accountability', 'Boards, ethics, and the structures that make responsible business real.'],
]

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="text-white py-5" style={{ background: 'linear-gradient(135deg, #0A1F3D 0%, #0E3B2F 100%)' }}>
        <div className="container py-lg-4">
          <div className="row align-items-center g-5">
            <div className="col-lg-6">
              <h1 className="display-title">Making sustainability count.</h1>
              <p className="fs-5 my-4" style={{ opacity: 0.92 }}>
                SAFRI is a research hub at LAUTECH advancing sustainability accounting and finance, so that
                organizations, investors, and governments can measure what matters and act on it.
              </p>
              <div className="d-flex flex-wrap gap-3">
                <Link to="/research" className="btn btn-gold">Explore our research</Link>
                <Link to="/join" className="btn btn-outline-light-x">Join the group</Link>
              </div>
            </div>

            <div className="col-lg-6">
              <div className="ledger">
                <h5 style={{ height: 44, marginTop: -6, fontSize: '1.05rem' }}>What we account for</h5>
                {ledger.map((item, i) => (
                  <div key={item} className="row-line" style={{ '--i': i }}>
                    <span>{item}</span>
                    <strong style={{ color: '#0E3B2F' }}>Researched</strong>
                  </div>
                ))}
                <div className="row-line total" style={{ '--i': 4 }}>
                  <span>Net result</span>
                  <span className="text-end ms-3">Responsible business in a sustainable world</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Vision and mission */}
      <section className="py-5">
        <div className="container py-lg-4">
          <div className="row g-5">
            <div className="col-md-6">
              <h2>Our vision</h2>
              <p className="text-secondary mt-3">
                To be the globally influential research hub that advances sustainability accounting and finance,
                strengthens accountability, informs responsible investment, and contributes to an equitable and
                environmentally resilient future.
              </p>
            </div>
            <div className="col-md-6">
              <h2>Our mission</h2>
              <p className="text-secondary mt-3">
                To advance sustainability accounting and finance through innovative research, scholarly
                publications, capacity building, strategic partnerships, and evidence-based policy engagement.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SDGs */}
      <section className="text-white py-5" style={{ background: '#0E3B2F' }}>
        <div className="container py-lg-3">
          <h2>Aligned with the Sustainable Development Goals</h2>
          <p className="mt-2" style={{ opacity: 0.85 }}>Goal 12 is our core target. Four more goals shape our work.</p>
          <div className="d-flex flex-wrap gap-2 mt-4">
            {goals.map(([text, color]) => (
              <span key={text} className="fw-semibold small px-3 py-2" style={{ background: color, borderRadius: 4 }}>
                {text}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Research preview */}
      <section className="py-5">
        <div className="container py-lg-4">
          <h2>Research areas</h2>
          <div className="row g-4 mt-1">
            {areas.map(([title, text]) => (
              <div className="col-md-6 col-lg-4" key={title}>
                <div className="card h-100 border-0 shadow-sm" style={{ borderLeft: '4px solid #0E3B2F', borderRadius: 4 }}>
                  <div className="card-body p-4">
                    <h5>{title}</h5>
                    <p className="text-secondary mb-0">{text}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <Link className="btn btn-gold mt-4" to="/research">See all ten areas</Link>
        </div>
      </section>
    </>
  )
}