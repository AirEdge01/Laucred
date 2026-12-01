const areas = [
  ['Sustainability and integrated reporting', 'How organizations measure and disclose value beyond the balance sheet.'],
  ['Climate change and carbon accounting', 'Greenhouse gas inventories, carbon pricing, and transition risk in company accounts.'],
  ['Natural resource and biodiversity valuation', 'Putting forests, water, and ecosystems into decision-useful numbers.'],
  ['Social impact and human capital accounting', 'Measuring what organizations do for people, inside and outside the firm.'],
  ['Environmental taxation and fiscal policy', 'Tax and public finance tools that price pollution and reward stewardship.'],
  ['Sustainable national accounting', 'Looking past GDP to the true wealth of a nation.'],
  ['Corporate governance and accountability', 'Boards, ethics, and the structures that make responsible business real.'],
  ['AI and digital sustainability measurement', 'Data and machine learning for verifiable sustainability reporting.'],
  ['Sustainable economic development and public policy', 'Evidence for policymakers on growth that lasts.'],
  ['Intergenerational equity and social justice', 'Fair outcomes for people today and those who come after us.'],
]

export default function Research() {
  return (
    <>
      <div className="text-white py-5" style={{ background: '#0A1F3D' }}>
        <div className="container">
          <h1 style={{ fontSize: 'clamp(2.1rem, 5vw, 3.4rem)' }}>Research areas</h1>
          <p className="fs-5 mt-3 mb-0" style={{ opacity: 0.85 }}>
            Ten themes where accounting and finance meet sustainability.
          </p>
        </div>
      </div>

      <section className="py-5">
        <div className="container py-lg-3">
          <div className="row g-4">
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
        </div>
      </section>
    </>
  )
}