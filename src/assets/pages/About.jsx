const fields = [
  'Pure and applied sciences',
  'Anthropology',
  'Human resource management',
  'Urban and regional planning',
  'Economics',
  'Toxicology',
  'Environmental sciences',
  'ICT and engineering',
]

export default function About() {
  return (
    <>
      <div className="text-white py-5" style={{ background: '#0A1F3D' }}>
        <div className="container">
          <h1 style={{ fontSize: 'clamp(2.1rem, 5vw, 3.4rem)' }}>About SAFRI</h1>
          <p className="fs-5 mt-3 mb-0" style={{ opacity: 0.85 }}>
            A multidisciplinary group at the Faculty of Management Sciences, Department of Accounting, LAUTECH.
          </p>
        </div>
      </div>

      <section className="py-5">
        <div className="container py-lg-4">
          <div className="row g-5">
            <div className="col-md-6">
              <h2>Why we exist</h2>
              <p className="text-secondary mt-3">
                Sustainability accounting and finance now sits at the center of global agreements, protocols, and
                goals. SAFRI supports the attainment of the Sustainable Development Goals through collaborative
                research and information sharing.
              </p>
              <p className="text-secondary">
                We undertake multidisciplinary research that advances knowledge, innovation, and professional
                excellence in accounting, valuation, environmental stewardship, social responsibility, and
                sustainable development, through publications, conferences, and projects.
              </p>
            </div>
            <div className="col-md-6">
              <h2>Who we draw on</h2>
              <p className="text-secondary mt-3">Our approach brings together expertise from many fields.</p>
              <div className="d-flex flex-wrap gap-2">
                {fields.map(f => (
                  <span key={f} className="badge rounded-pill bg-white text-dark border fw-normal px-3 py-2">{f}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="text-white py-5" style={{ background: '#0E3B2F' }}>
        <div className="container py-lg-3">
          <div className="row g-5">
            <div className="col-md-6">
              <h2>Leadership</h2>
              <p className="mt-3" style={{ opacity: 0.9 }}>
                SAFRI is led by Professor Toyin Emmanuel Olatunji, Professor of Sustainability Accounting and
                Finance at LAUTECH.
              </p>
            </div>
            <div className="col-md-6">
              <h2>Where to find us</h2>
              <p className="mt-3" style={{ opacity: 0.9 }}>
                Professor Olatunji's Office, Department of Accounting, Faculty of Management Sciences Building, LAUTECH.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}