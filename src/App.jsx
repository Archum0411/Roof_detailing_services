import { useEffect, useState } from 'react'
import './App.css'

const services = [
  {
    id: 'roofing-take-offs',
    icon: 'ruler',
    title: 'Roofing Take-Offs',
    text: 'Professional measurement services for all roofing systems with precision material calculations.',
    features: ['Precise material breakdown', 'Smart waste calculation', '24–48 hour turnaround', 'All roof types supported'],
  },
  {
    id: 'cladding-take-offs',
    icon: 'panel',
    title: 'Cladding Take-Offs',
    text: 'Accurate measurements for siding, panels, and composite cladding systems.',
    features: ['Detailed material measurements', 'Installation-ready layouts', 'Accurate cost estimation', 'Residential & commercial'],
  },
]

const roofingIncluded = [
  ['Roof area measurements', 'Detailed measurements prepared from the project plans you provide.'],
  ['Material breakdown', 'Organized quantities to support ordering and project planning.'],
  ['Waste calculation', 'Practical waste allowances based on roof type and project requirements.'],
  ['Roofing systems', 'Take-offs for residential, commercial, and industrial roof types.'],
]

const claddingIncluded = [
  ['Cladding Areas (Net/Gross)', 'Accurate wall coverage calculations with waste factors.'],
  ['Battens & Framing', 'Complete support structure requirements.'],
  ['Vertical + Horizontal Panel Layouts', 'Optimised cutting patterns to minimise waste.'],
  ['Door/Window Deductions', 'Precise openings accounting for reveals and trims.'],
  ['Flashing + Trim Schedules', 'All corners, junctions, and weatherproofing components.'],
]

const projects = [
  {
    image: 'https://images.unsplash.com/photo-1632759145351-1d592919f522?auto=format&fit=crop&w=900&q=85',
    title: 'Residential Roof Replacement',
    type: 'Roofing',
  },
  {
    image: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=900&q=85',
    title: 'Commercial Roof Upgrade',
    type: 'Commercial',
  },
  {
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=85',
    title: 'Cladding Panel Take-Off',
    type: 'Cladding',
  },
]

const currentYear = 2026

function Icon({ name, size = 24 }) {
  const paths = {
    roof: <><path d="M3 11.5 12 4l9 7.5" /><path d="M5.5 10v10h13V10M9 20v-6h6v6" /></>,
    ruler: <><path d="m4 7 3-3 13 13-3 3L4 7Z" /><path d="m8 8 2-2M11 11l2-2M14 14l2-2M17 17l2-2" /></>,
    panel: <><rect x="4" y="4" width="16" height="16" rx="2" /><path d="M8 8h8v8H8z" /></>,
    layers: <><path d="m12 3 9 5-9 5-9-5 9-5Z" /><path d="m3 12 9 5 9-5M3 16l9 5 9-5" /></>,
    wrench: <><path d="M14.7 6.3a4 4 0 0 0-5-5l2.1 2.1-2.8 2.8-2.1-2.1a4 4 0 0 0 5 5l7.3 7.3a2.1 2.1 0 0 0 3-3z" /><path d="m3 21 5-5" /></>,
    repair: <><path d="M14.7 6.3a4 4 0 0 0-5-5l2.1 2.1-2.8 2.8-2.1-2.1a4 4 0 0 0 5 5l7.3 7.3a2.1 2.1 0 0 0 3-3z" /><path d="M5 21h7" /></>,
    home: <><path d="m3 11 9-8 9 8" /><path d="M5 10v11h14V10M9 21v-7h6v7" /></>,
    building: <><path d="M3 21V7l9-4 9 4v14M3 21h18M7 9h2M7 13h2M7 17h2M15 9h2M15 13h2M15 17h2" /></>,
    inspect: <><circle cx="10" cy="10" r="6" /><path d="m14.5 14.5 5 5M7 10h6M10 7v6" /></>,
    shield: <><path d="M12 22S20 18 20 12V5l-8-3-8 3v7c0 6 8 10 8 10Z" /><path d="m9 12 2 2 4-4" /></>,
    check: <><circle cx="12" cy="12" r="9" /><path d="m8 12 2.5 2.5L16 9" /></>,
    phone: <><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 2 .7 2.9a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.2-1.2a2 2 0 0 1 2.1-.5c.9.3 1.9.6 2.9.7a2 2 0 0 1 1.7 2Z" /></>,
    mail: <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></>,
    pin: <><path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" /><circle cx="12" cy="10" r="2.5" /></>,
  }
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {paths[name]}
    </svg>
  )
}

function ServiceDetail({ service, onQuoteSubmit, quoteSent }) {
  const isRoofing = service.id === 'roofing-take-offs'
  const included = isRoofing ? roofingIncluded : claddingIncluded

  return (
    <main className="detail-page">
      <section className="detail-hero">
        <div className="container detail-hero-content">
          <p className="eyebrow">{isRoofing ? 'Roof measurement & estimating' : 'Cladding measurement & estimating'}</p>
          <h1>{service.title}</h1>
          <p>{isRoofing ? 'Fast, accurate roof measurements & BOQs' : 'Accurate cladding measurements, layouts & material schedules'}</p>
          <div className="hero-actions">
            <a className="button button-accent" href="#quote">Get Started</a>
            <a className="button sample-button" href="#sample-report">View Sample Report</a>
          </div>
        </div>
      </section>

      {isRoofing ? (
        <section className="detail-content container">
          <p className="eyebrow">Roofing estimates</p>
          <h2>Colorbond Roofing Take-Offs &amp; Estimates</h2>
          <p><strong>Colorbond roofing</strong> is a popular choice for Australian homes and commercial buildings, valued for its durability, weather resistance, and sleek appearance. With a wide range of colours and profiles, Colorbond steel suits modern and traditional designs, making it a versatile option for new builds and renovations.</p>
          <h3>Expert Colorbond Roofing Take-Off Services</h3>
          <p>Get precise measurements and material calculations tailored to your Colorbond roofing project. Our take-offs help you prepare accurate estimates for residential, commercial, and industrial work, plan materials efficiently, and reduce costly surprises. Clear, detailed reporting helps you move forward with confidence.</p>
          <h3>Expert Take-Offs for Colorbond Roofing Projects</h3>
          <p>Receive detailed material calculations and practical waste allowances for your Colorbond roof. Submit your plans in any common format and request a project estimate. We aim for a 24–48 hour turnaround, depending on project scope and plan complexity.</p>
        </section>
      ) : (
        <>
          <section className="cladding-features">
            <div className="container cladding-feature-grid">
              <article><span className="feature-icon blue"><Icon name="layers" size={23} /></span><h3>Facade Complexity</h3><p>Multi-layer systems &amp; reveals</p></article>
              <article><span className="feature-icon purple"><Icon name="ruler" size={23} /></span><h3>Rainscreens</h3><p>Cavity &amp; ventilation gaps</p></article>
              <article><span className="feature-icon violet"><Icon name="panel" size={23} /></span><h3>Battens</h3><p>Vertical &amp; horizontal framing</p></article>
              <article><span className="feature-icon cyan"><Icon name="wrench" size={23} /></span><h3>Custom Flashings</h3><p>Corner trims &amp; transitions</p></article>
            </div>
          </section>
          <section className="detail-included">
            <div className="container">
              <h2>What&apos;s Included in Your Cladding Take-Off</h2>
              <div className="included-list">
                {included.map(([title, description]) => (
                  <article key={title}><span className="included-check">✓</span><div><h3>{title}</h3><p>{description}</p></div></article>
                ))}
              </div>
            </div>
          </section>
        </>
      )}

      <section className="detail-report" id="sample-report">
        <div className="container report-grid">
          <div>
            <p className="eyebrow">Clear project information</p>
            <h2>{isRoofing ? 'A take-off you can estimate from.' : 'Layouts and quantities ready for planning.'}</h2>
            <p>{isRoofing ? 'A roofing report organizes measured areas and material quantities to help you prepare a project estimate.' : 'Cladding reports bring together measured areas, framing requirements, panel layouts, opening deductions, and trim schedules.'}</p>
          </div>
          <div className="report-card">
            <h3>{isRoofing ? 'Roofing Take-Off' : 'Cladding Take-Off'}</h3>
            {included.map(([title]) => <div key={title}><Icon name="check" size={18} /><span>{title}</span></div>)}
          </div>
        </div>
      </section>

      <section className="detail-quote" id="quote">
        <div className="container detail-quote-inner">
          <div><p className="eyebrow">Start your project</p><h2>Request a {service.title} estimate</h2><p>Tell us how to reach you and we’ll follow up about your plans and requirements.</p></div>
          <div className="detail-form-card">
            {quoteSent ? <div className="success-message">Thank you! Your request has been received.</div> : null}
            <form onSubmit={onQuoteSubmit}>
              <input type="hidden" name="service" value={service.title} />
              <label>Full Name *<input name="name" required placeholder="Your full name" /></label>
              <label>Email Address *<input name="email" required type="email" placeholder="you@example.com" /></label>
              <label>Phone Number *<input name="phone" required type="tel" placeholder="Your phone number" /></label>
              <button className="button button-accent form-button" type="submit">Request Estimate</button>
            </form>
          </div>
        </div>
      </section>
    </main>
  )
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [quoteSent, setQuoteSent] = useState(false)
  const [careerSent, setCareerSent] = useState(false)
  const [detailService, setDetailService] = useState(() => services.find((service) => `#/${service.id}` === window.location.hash))

  useEffect(() => {
    const updateRoute = () => {
      setDetailService(services.find((service) => `#/${service.id}` === window.location.hash))
      window.scrollTo(0, 0)
    }
    window.addEventListener('hashchange', updateRoute)
    return () => window.removeEventListener('hashchange', updateRoute)
  }, [])

  const closeMenu = () => setMenuOpen(false)

  const submitQuote = (event) => {
    event.preventDefault()
    setQuoteSent(true)
    event.currentTarget.reset()
  }

  const submitCareer = (event) => {
    event.preventDefault()
    setCareerSent(true)
    event.currentTarget.reset()
  }

  return (
    <>
      <header className="site-header">
        <div className="container nav-wrap">
          <a className="brand" href="#home" aria-label="Roof & Detail home" onClick={closeMenu}>
            <span className="brand-mark"><Icon name="roof" size={30} /></span>
            <span className="brand-copy"><strong>ROOF TAKE-OFFS</strong><small>MEASUREMENT SERVICES</small></span>
          </a>
          <button className="menu-toggle" type="button" aria-label="Toggle navigation" aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>
            <span></span><span></span><span></span>
          </button>
          <nav className={menuOpen ? 'nav-links open' : 'nav-links'} aria-label="Main navigation">
            <a href="#home" onClick={closeMenu}>Home</a>
            <a href="#about" onClick={closeMenu}>About</a>
            <a href="#services" onClick={closeMenu}>Services</a>
            <a href="#projects" onClick={closeMenu}>Projects</a>
            <a href="#careers" onClick={closeMenu}>Careers</a>
            <a href="#contact" onClick={closeMenu}>Contact</a>
          </nav>
          <a className="button button-accent nav-cta" href="#quote">Request a Quote</a>
        </div>
      </header>

      {detailService ? <ServiceDetail service={detailService} onQuoteSubmit={submitQuote} quoteSent={quoteSent} /> : <main>
        <section className="hero" id="home">
          <div className="hero-overlay"></div>
          <div className="container hero-content">
            <div className="hero-badge"><span></span> Trusted roofing professionals</div>
            <h1>Accurate Take-Offs.<br /><em>Confident Projects.</em></h1>
            <p>Fast, accurate roofing and cladding measurements, material calculations, and estimates for residential and commercial projects.</p>
            <div className="hero-actions">
              <a className="button button-accent" href="#quote">Request a Free Estimate</a>
              <a className="text-link" href="#services">Explore our services <span aria-hidden="true">→</span></a>
            </div>
          </div>
        </section>

        <section className="trust-strip" aria-label="Business highlights">
          <div className="container trust-grid">
            <div><strong>Quality</strong><span>Workmanship you can trust</span></div>
            <div><strong>Reliable</strong><span>Clear, timely communication</span></div>
            <div><strong>Professional</strong><span>Careful, safety-focused teams</span></div>
            <div><strong>Transparent</strong><span>Straightforward estimates</span></div>
          </div>
        </section>

        <section className="section about-section" id="about">
          <div className="container about-grid">
            <div className="about-images">
              <img className="about-main" src="https://images.unsplash.com/photo-1622993471666-bd5c8e5fe7e4?auto=format&fit=crop&w=900&q=85" alt="Roofing professionals working on a residential roof" />
              <div className="experience-card"><strong>Reliable</strong><span>Service from start to finish</span></div>
            </div>
            <div className="about-copy">
              <p className="eyebrow">About our company</p>
              <h2>Built on quality.<br />Driven by <em>customer care.</em></h2>
              <p>We provide dependable roofing and cladding take-off services through careful measurements, clear material calculations, and responsive communication. Every project begins with understanding your plans and requirements.</p>
              <div className="purpose-grid">
                <article><span>01</span><div><h3>Our Aim</h3><p>Deliver practical solutions that protect your property and exceed expectations.</p></div></article>
                <article><span>02</span><div><h3>Our Vision</h3><p>Become a trusted provider known for durable results and professional standards.</p></div></article>
                <article><span>03</span><div><h3>Our Mission</h3><p>Use suitable materials and safe methods while communicating clearly at every step.</p></div></article>
              </div>
            </div>
          </div>
        </section>

        <section className="section services-section" id="services">
          <div className="container">
            <div className="section-heading">
              <div><p className="eyebrow">What we do</p><h2>Roofing &amp; cladding <em>take-offs</em></h2></div>
              <p>Accurate measurements and clear material schedules for your roofing and cladding projects.</p>
            </div>
            <div className="service-grid">
              {services.map((service) => (
                <article className="service-card" key={service.title}>
                  <div className="service-icon"><Icon name={service.icon} size={30} /></div>
                  <h3>{service.title}</h3>
                  <p>{service.text}</p>
                  <ul>{service.features.map((feature) => <li key={feature}><Icon name="check" size={18} />{feature}</li>)}</ul>
                  <a className="service-details-link" href={`#/${service.id}`} aria-label={`Learn more about ${service.title}`}>Learn More <span>→</span></a>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section projects-section" id="projects">
          <div className="container">
            <div className="section-heading">
              <div><p className="eyebrow">Recent work</p><h2>Projects built to <em>perform</em></h2></div>
              <a className="outline-link" href="#contact">View project gallery</a>
            </div>
            <div className="project-grid">
              {projects.map((project) => (
                <article className="project-card" key={project.title}>
                  <img src={project.image} alt={project.title} />
                  <div className="project-info"><small>{project.type}</small><h3>{project.title}</h3></div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section why-section">
          <div className="container why-grid">
            <div>
              <p className="eyebrow">Why choose us</p>
              <h2>A straightforward service,<br /><em>from start to finish.</em></h2>
              <p>We make your project easier to understand and manage, with responsive support and clear next steps.</p>
              <ul className="check-list">
                <li><Icon name="check" size={22} /> Quality-focused workmanship</li>
                <li><Icon name="check" size={22} /> Trained and professional team</li>
                <li><Icon name="check" size={22} /> Transparent estimates</li>
                <li><Icon name="check" size={22} /> Timely project updates</li>
              </ul>
            </div>
            <div className="quote-panel" id="quote">
              <p className="eyebrow">Get in touch</p>
              <h3>Request a Free Estimate</h3>
              {quoteSent ? (
                <div className="success-message">Thank you! Your request has been received. Our team will contact you shortly.</div>
              ) : null}
              <form onSubmit={submitQuote}>
                <div className="form-grid">
                  <label>Full Name *<input name="name" required placeholder="Your full name" /></label>
                  <label>Phone Number *<input name="phone" required type="tel" placeholder="+91 XXXXX XXXXX" /></label>
                  <label>Email Address *<input name="email" required type="email" placeholder="you@example.com" /></label>
                  <label>Service Required *<select name="service" required defaultValue=""><option value="" disabled>Select a service</option>{services.map((service) => <option key={service.title}>{service.title}</option>)}</select></label>
                  <label>Project Location *<input name="location" required placeholder="City or area" /></label>
                  <label>Project Type<select name="type" defaultValue="Residential"><option>Residential</option><option>Commercial</option><option>Other</option></select></label>
                </div>
                <label>Project Description<textarea name="message" rows="3" placeholder="Tell us about your project"></textarea></label>
                <button className="button button-accent form-button" type="submit">Send Request</button>
              </form>
            </div>
          </div>
        </section>

        <section className="section careers-section" id="careers">
          <div className="container careers-grid">
            <div className="careers-copy">
              <p className="eyebrow">Join our team</p>
              <h2>Build a stronger future <em>with us.</em></h2>
              <p>We welcome skilled, safety-conscious people who take pride in dependable work and excellent customer service.</p>
              <div className="career-benefits"><span><strong>Professional</strong> work environment</span><span><strong>Growth</strong> and learning</span><span><strong>Team</strong> focused culture</span></div>
            </div>
            <div className="career-form">
              <h3>Job Application</h3>
              {careerSent ? <div className="success-message">Application submitted successfully. Thank you for your interest.</div> : null}
              <form onSubmit={submitCareer}>
                <div className="form-grid">
                  <label>Full Name *<input name="name" required /></label>
                  <label>Email Address *<input name="email" required type="email" /></label>
                  <label>Phone Number *<input name="phone" required type="tel" /></label>
                  <label>Position Applying For *<select name="position" required defaultValue=""><option value="" disabled>Select position</option><option>Roofing Technician</option><option>Site Supervisor</option><option>Sales / Customer Support</option><option>Detailing Technician</option><option>Other</option></select></label>
                  <label>Years of Experience<select name="experience" defaultValue=""><option value="">Select</option><option>0–1 years</option><option>2–4 years</option><option>5–9 years</option><option>10+ years</option></select></label>
                  <label>Current Location<input name="location" /></label>
                </div>
                <label>Cover Letter / Additional Details<textarea name="details" rows="3"></textarea></label>
                <label className="file-field">Resume / CV *<input name="resume" required type="file" accept=".pdf,.doc,.docx" /></label>
                <label className="consent"><input required type="checkbox" /> I agree to the Privacy Policy *</label>
                <button className="button button-accent form-button" type="submit">Submit Application</button>
              </form>
            </div>
          </div>
        </section>

        <section className="cta-section">
          <div className="container cta-inner">
            <div><p>Have a roofing project in mind?</p><h2>Let’s discuss how we can help.</h2></div>
            <a className="button button-accent" href="#quote">Request an Estimate</a>
          </div>
        </section>
      </main>}

      <footer className="site-footer" id="contact">
        <div className="container footer-grid">
          <div className="footer-brand">
            <a className="brand brand-light" href="#home"><span className="brand-mark"><Icon name="roof" size={30} /></span><span className="brand-copy"><strong>ROOF TAKE-OFFS</strong><small>MEASUREMENT SERVICES</small></span></a>
            <p>Accurate roofing and cladding measurements, material calculations, and estimates for your next project.</p>
          </div>
          <div><h3>Company</h3><a href="#about">About Us</a><a href="#services">Our Services</a><a href="#projects">Projects</a><a href="#careers">Careers</a></div>
          <div><h3>Services</h3><a href="#/roofing-take-offs">Roofing Take-Offs</a><a href="#/cladding-take-offs">Cladding Take-Offs</a></div>
          <div><h3>Contact</h3><p><Icon name="phone" size={17} /> +91 XXXXX XXXXX</p><p><Icon name="mail" size={17} /> info@roofanddetail.com</p><p><Icon name="pin" size={17} /> Your City &amp; Service Area</p></div>
        </div>
        <div className="container footer-bottom"><span>© {currentYear} Roof Take-Off Services. All rights reserved.</span><div><a href="#privacy">Privacy Policy</a><a href="#contact">Terms</a></div></div>
      </footer>
    </>
  )
}

export default App
