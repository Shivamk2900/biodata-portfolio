import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send } from 'lucide-react';
import { Github, Linkedin, Twitter, Instagram } from './BrandIcons';
import { portfolioData } from '../data/portfolioData';

const Contact = () => {
  const { email, phone, location, socialLinks } = portfolioData.personalInfo;
  
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [status, setStatus] = useState({ submitted: false, success: false, message: '' });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      setStatus({
        submitted: true,
        success: false,
        message: 'Kripya sabhi jaruri fields fill karein.' // Hindi friendly response
      });
      return;
    }

    // Simulate submission
    setStatus({
      submitted: true,
      success: true,
      message: 'Aapka message send ho gya hai! Thank you.'
    });

    setFormData({ name: '', email: '', subject: '', message: '' });
    
    // Clear alert after 5s
    setTimeout(() => {
      setStatus({ submitted: false, success: false, message: '' });
    }, 5000);
  };

  // Helper to map social platform strings to icons
  const getSocialIcon = (key) => {
    switch (key) {
      case 'github': return <Github size={20} />;
      case 'linkedin': return <Linkedin size={20} />;
      case 'twitter': return <Twitter size={20} />;
      case 'instagram': return <Instagram size={20} />;
      default: return null;
    }
  };

  return (
    <section id="contact" className="section">
      <div className="container">
        <h2 className="section-title">Contact Me</h2>
        <p className="section-subtitle">Get in touch! Leave a message or connect with me via socials.</p>

        <div className="contact-grid">
          {/* Info details */}
          <div className="contact-info-column">
            
            <div className="glass-card contact-card">
              <div className="contact-detail-item">
                <div className="contact-icon-wrapper">
                  <Mail size={20} />
                </div>
                <div>
                  <span className="contact-detail-title">Email</span>
                  <div className="contact-detail-value">{email}</div>
                </div>
              </div>

              <div className="contact-detail-item">
                <div className="contact-icon-wrapper">
                  <Phone size={20} />
                </div>
                <div>
                  <span className="contact-detail-title">Phone</span>
                  <div className="contact-detail-value">{phone}</div>
                </div>
              </div>

              <div className="contact-detail-item">
                <div className="contact-icon-wrapper">
                  <MapPin size={20} />
                </div>
                <div>
                  <span className="contact-detail-title">Location</span>
                  <div className="contact-detail-value">{location}</div>
                </div>
              </div>
            </div>

            {/* Social Links */}
            <div className="glass-card contact-card">
              <h3 className="about-heading" style={{ marginBottom: '16px' }}>Social Profiles</h3>
              <div className="social-links">
                {Object.keys(socialLinks).map((key) => (
                  <a 
                    key={key} 
                    href={socialLinks[key]} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="social-icon-btn"
                    title={key.charAt(0).toUpperCase() + key.slice(1)}
                  >
                    {getSocialIcon(key)}
                  </a>
                ))}
              </div>
            </div>

          </div>

          {/* Form */}
          <div className="glass-card contact-form-card">
            <h3 className="about-heading" style={{ marginBottom: '24px' }}>Send a Message</h3>
            
            {status.submitted && (
              <div className={`form-alert ${status.success ? 'form-alert-success' : 'form-alert-error'}`}>
                {status.message}
              </div>
            )}

            <form onSubmit={handleSubmit}>
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="form-name">Name *</label>
                  <input 
                    type="text" 
                    id="form-name"
                    name="name" 
                    value={formData.name}
                    onChange={handleChange}
                    className="form-input" 
                    placeholder="Your Name" 
                    required
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="form-email">Email *</label>
                  <input 
                    type="email" 
                    id="form-email"
                    name="email" 
                    value={formData.email}
                    onChange={handleChange}
                    className="form-input" 
                    placeholder="Your Email" 
                    required
                  />
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="form-subject">Subject</label>
                <input 
                  type="text" 
                  id="form-subject"
                  name="subject" 
                  value={formData.subject}
                  onChange={handleChange}
                  className="form-input" 
                  placeholder="Subject of message"
                />
              </div>

              <div className="form-group">
                <label htmlFor="form-message">Message *</label>
                <textarea 
                  id="form-message"
                  name="message" 
                  rows="5"
                  value={formData.message}
                  onChange={handleChange}
                  className="form-input" 
                  placeholder="Type your message here..."
                  style={{ resize: 'vertical' }}
                  required
                ></textarea>
              </div>

              <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
                <Send size={18} /> Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
