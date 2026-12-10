import { useState } from 'react'
import './App.css'

const services = [
  {
    icon: 'roof',
    title: 'Roof Installation & Replacement',
    text: 'Complete roof installation and replacement with carefully selected materials for lasting protection.',
  },
  {
    icon: 'repair',
    title: 'Roof Repair & Leak Protection',
    text: 'Targeted diagnosis and dependable repairs to stop leaks and prevent further roof damage.',
  },
  {
    icon: 'home',
    title: 'Residential Roofing',
    text: 'Practical roofing solutions designed around your home, budget, and long-term comfort.',
  },
  {
    icon: 'building',
    title: 'Commercial & Industrial',
    text: 'Reliable roofing support for offices, warehouses, retail properties, and other commercial sites.',
  },
  {
    icon: 'inspect',
    title: 'Roof Inspection & Maintenance',
    text: 'Scheduled inspections and maintenance that help identify issues before they become costly repairs.',
  },
  {
    icon: 'shield',
    title: 'Waterproofing & Coating',
    text: 'Protective coatings and waterproofing systems that improve durability and surface performance.',
  },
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
    title: 'Exterior Finishing Project',
    type: 'Detailing',
  },
]

const currentYear = 2026

function Icon({ name, size = 24 }) {
  const paths = {
    roof: <><path d="M3 11.5 12 4l9 7.5" /><path d="M5.5 10v10h13V10M9 20v-6h6v6" /></>,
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

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [quoteSent, setQuoteSent] = useState(false)
  const [careerSent, setCareerSent] = useState(false)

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
            <span className="brand-copy"><strong>ROOF &amp; DETAIL</strong><small>SERVICES</small></span>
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

      <main>
        <section className="hero" id="home">
          <div className="hero-overlay"></div>
          <div className="container hero-content">
            <div className="hero-badge"><span></span> Trusted roofing professionals</div>
            <h1>Dependable Roofing.<br /><em>Lasting Protection.</em></h1>
            <p>Quality workmanship for residential and commercial properties. Serving homeowners and businesses with care, safety, and clear communication.</p>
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
              <p>We provide dependable roofing and detailing services through quality workmanship, reliable service, and customer satisfaction. Every project begins with understanding your needs and ends with careful attention to detail.</p>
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
              <div><p className="eyebrow">What we do</p><h2>Our roofing <em>services</em></h2></div>
              <p>From routine maintenance to complete replacements, we help protect what matters most.</p>
            </div>
            <div className="service-grid">
              {services.map((service) => (
                <article className="service-card" key={service.title}>
                  <div className="service-icon"><Icon name={service.icon} size={30} /></div>
                  <h3>{service.title}</h3>
                  <p>{service.text}</p>
                  <a href="#quote" aria-label={`Request quote for ${service.title}`}>View details <span>→</span></a>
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
      </main>

      <footer className="site-footer" id="contact">
        <div className="container footer-grid">
          <div className="footer-brand">
            <a className="brand brand-light" href="#home"><span className="brand-mark"><Icon name="roof" size={30} /></span><span className="brand-copy"><strong>ROOF &amp; DETAIL</strong><small>SERVICES</small></span></a>
            <p>Professional roofing and detailing services focused on dependable results and customer satisfaction.</p>
          </div>
          <div><h3>Company</h3><a href="#about">About Us</a><a href="#services">Our Services</a><a href="#projects">Projects</a><a href="#careers">Careers</a></div>
          <div><h3>Services</h3><a href="#services">Roof Installation</a><a href="#services">Roof Repair</a><a href="#services">Waterproofing</a><a href="#services">Maintenance</a></div>
          <div><h3>Contact</h3><p><Icon name="phone" size={17} /> +91 XXXXX XXXXX</p><p><Icon name="mail" size={17} /> info@roofanddetail.com</p><p><Icon name="pin" size={17} /> Your City &amp; Service Area</p></div>
        </div>
        <div className="container footer-bottom"><span>© {currentYear} Roof &amp; Detail Services. All rights reserved.</span><div><a href="#privacy">Privacy Policy</a><a href="#contact">Terms</a></div></div>
      </footer>
    </>
  )
}

export default App
