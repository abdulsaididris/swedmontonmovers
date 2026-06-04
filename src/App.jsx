import React, { useState } from 'react';
import './index.css';

function App() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    moveType: 'Residential',
    moveDate: '',
    details: ''
  });

  const [result, setResult] = useState("");

  const handleChange = (e) => {
    setFormData({...formData, [e.target.name]: e.target.value});
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setResult("Sending....");

    const submitData = new FormData(e.target);
    submitData.append("access_key", "a25ab2ea-8c74-4100-9eea-b2df2ebf1e55");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: submitData
      });

      const data = await response.json();

      if (data.success) {
        setResult("Form Submitted Successfully! We will contact you shortly.");
        setFormData({
          name: '',
          email: '',
          phone: '',
          moveType: 'Residential',
          moveDate: '',
          details: ''
        });
        setTimeout(() => setResult(""), 5000);
      } else {
        console.log("Error", data);
        setResult(data.message);
      }
    } catch (error) {
      console.log("Error", error);
      setResult("Something went wrong. Please try again.");
    }
  };

  return (
    <>
      <header className="header">
        <div className="container">
          <div className="logo-area">
            <div className="logo-icon">SW</div>
            <div className="logo-text">SW<span>EDMONTONMOVERS</span></div>
          </div>
          <nav className="nav-links">
            <a href="#about">About</a>
            <a href="#services">Services</a>
            <a href="#blog">Blog</a>
            <a href="#contact">Contact Us</a>
          </nav>
          <div className="header-cta">
            <a href="tel:7804793285" className="phone-link">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
              </svg>
              780-479-3285
            </a>
            <a href="#quote" className="btn btn-accent">Get A Quote</a>
          </div>
        </div>
      </header>

      <main>
        <section className="hero">
          <div className="container hero-container">
            <div className="hero-content">
              <h1>Your Trusted Movers in South West Edmonton</h1>
              <p>Friendly, Professional, and Fast. Specializing in Residential and Commercial Moves.</p>
              <div className="hero-buttons">
                <a href="tel:7804793285" className="btn btn-accent">Call Us Today</a>
                <a href="#quote" className="btn btn-outline" style={{borderColor: 'white', color: 'white'}}>Request a Quote</a>
              </div>
            </div>
            <div className="hero-images">
              <img src="/truck.png" alt="SWEDMONTONMOVERS Truck" className="hero-img img-large" />
              <div className="hero-img-col">
                <img src="/residential.png" alt="Residential Movers" className="hero-img img-small" />
                <img src="/commercial.png" alt="Commercial Movers" className="hero-img img-small" />
              </div>
            </div>
          </div>
        </section>

        <section id="services" className="features">
          <div className="container">
            <div className="text-center">
              <h2>Comprehensive Moving Services</h2>
              <p>Whether you're moving a home or an office in South West Edmonton, we have you covered.</p>
            </div>
            
            <div className="features-grid">
              <div className="feature-card">
                <img src="/residential.png" alt="Residential Movers" className="service-img" />
                <h3>Residential Moves</h3>
                <p>We treat your home and belongings with the utmost care. From cozy apartments to large suburban homes, our friendly team makes moving stress-free.</p>
              </div>
              
              <div className="feature-card">
                <img src="/commercial.png" alt="Commercial Movers" className="service-img" />
                <h3>Commercial Moves</h3>
                <p>Minimal downtime is our priority. We handle office furniture, IT equipment, and documents with professional precision so your business can keep running.</p>
              </div>
            </div>
          </div>
        </section>

        <section id="quote" className="quote-section">
          <div className="container">
            <div className="quote-wrapper">
              <div className="quote-text">
                <h2>Request a Free Quote</h2>
                <p>Planning a move in South West Edmonton? Fill out the form below with your details, and our friendly team will get back to you with a competitive estimate.</p>
                <div className="contact-info-box">
                  <p><strong>Email:</strong> <a href="mailto:a.said@lagroupofcompanies.ca">a.said@lagroupofcompanies.ca</a></p>
                  <p><strong>Phone:</strong> <a href="tel:7804793285">780-479-3285</a></p>
                </div>
              </div>
              <form className="quote-form" onSubmit={handleSubmit}>
                <div className="form-group">
                  <label htmlFor="name">Full Name</label>
                  <input type="text" id="name" name="name" value={formData.name} onChange={handleChange} required />
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="email">Email</label>
                    <input type="email" id="email" name="email" value={formData.email} onChange={handleChange} required />
                  </div>
                  <div className="form-group">
                    <label htmlFor="phone">Phone</label>
                    <input type="tel" id="phone" name="phone" value={formData.phone} onChange={handleChange} required />
                  </div>
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="moveType">Move Type</label>
                    <select id="moveType" name="moveType" value={formData.moveType} onChange={handleChange}>
                      <option value="Residential">Residential</option>
                      <option value="Commercial">Commercial</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label htmlFor="moveDate">Estimated Move Date</label>
                    <input type="date" id="moveDate" name="moveDate" value={formData.moveDate} onChange={handleChange} required />
                  </div>
                </div>
                <div className="form-group">
                  <label htmlFor="details">Move Details (Addresses, Size, etc.)</label>
                  <textarea id="details" name="details" rows="4" value={formData.details} onChange={handleChange} required></textarea>
                </div>
                <button type="submit" className="btn btn-primary" style={{width: '100%'}}>Submit Request</button>
                {result && <p style={{marginTop: '15px', fontWeight: 'bold', color: 'var(--primary-color)', textAlign: 'center'}}>{result}</p>}
              </form>
            </div>
          </div>
        </section>

        <section id="blog" className="blog-section">
          <div className="container">
            <div className="text-center">
              <h2>Moving Tips & Insights</h2>
              <p>Read our latest blog for tips on moving in Edmonton.</p>
            </div>
            
            <article className="blog-post">
              <div className="blog-content">
                <span className="blog-date">June 2026</span>
                <h3>Navigating the Summer Moving Rush in Edmonton</h3>
                <p>Summer in Edmonton is beautiful, but it's also the busiest season for moving. With university leases ending and families wanting to settle before the new school year, the demand for professional movers skyrockets in July and August.</p>
                <p><strong>Here are our top tips for a successful summer move:</strong></p>
                <ul>
                  <li><strong>Book Early:</strong> Don't wait until the last minute. Schedule your move at least 4-6 weeks in advance to secure your preferred date.</li>
                  <li><strong>Declutter Before Packing:</strong> The less you have to move, the cheaper and faster it will be. Host a garage sale or donate unwanted items.</li>
                  <li><strong>Label Everything:</strong> Clearly label boxes with their destination room and contents. It saves hours of frustration during unpacking.</li>
                </ul>
                <p>At SWEDMONTONMOVERS, we specialize in helping residents and businesses in South West Edmonton tackle the summer rush with ease. Our uniformed, professional staff are ready to handle the heavy lifting while you enjoy the sunshine.</p>
              </div>
            </article>
          </div>
        </section>
      </main>

      <footer id="contact" className="footer">
        <div className="container">
          <div className="footer-content">
            <div className="footer-brand">
              <div className="logo-area" style={{marginBottom: '20px'}}>
                <div className="logo-icon" style={{backgroundColor: 'white'}}>SW</div>
                <div className="logo-text" style={{color: 'white'}}>SW<span style={{color: 'var(--accent-color)'}}>EDMONTONMOVERS</span></div>
              </div>
              <p style={{opacity: 0.8}}>Your trusted partner for commercial and residential moving in South West Edmonton.</p>
            </div>
            
            <div className="footer-links">
              <h4>Quick Links</h4>
              <ul>
                <li><a href="#about">About Us</a></li>
                <li><a href="#services">Our Services</a></li>
                <li><a href="#quote">Get a Quote</a></li>
                <li><a href="#blog">Blog</a></li>
              </ul>
            </div>
            
            <div className="footer-contact">
              <h4>Contact Us</h4>
              <div className="contact-item">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--accent-color)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
                  <polyline points="22,6 12,13 2,6"></polyline>
                </svg>
                <a href="mailto:a.said@lagroupofcompanies.ca">a.said@lagroupofcompanies.ca</a>
              </div>
              <div className="contact-item">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--accent-color)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
                </svg>
                <a href="tel:7804793285">780-479-3285</a>
              </div>
            </div>
          </div>
          
          <div className="footer-bottom">
            <p>&copy; {new Date().getFullYear()} SWEDMONTONMOVERS. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </>
  );
}

export default App;
