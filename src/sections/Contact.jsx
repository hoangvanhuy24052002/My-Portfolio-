import React, { useState } from 'react';
import '../styles/Contact.css';
import { profile } from '../data';

function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [formStatus, setFormStatus] = useState({ message: '', isError: false });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  // There is no backend, so the form opens the visitor's own email app with the message filled in.
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.name || !formData.email || !formData.message) {
      setFormStatus({ message: 'Please fill in all required fields.', isError: true });
      return;
    }

    const subject = formData.subject || `Message from ${formData.name}`;
    const body = `${formData.message}\n\n— ${formData.name} (${formData.email})`;
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    setFormStatus({
      message: `Your email app should open with the message ready to send. If it doesn't, email me directly at ${profile.email}.`,
      isError: false,
    });
  };

  return (
    <section id="contact" className="contact-section">
      <h2 className="section-title">Get In Touch</h2>
      <div className="contact-container">
        <div className="contact-info">
          <h3>Contact Information</h3>
          <p>I'm open to entry-level Java and backend developer roles. Feel free to reach out about opportunities or questions.</p>

          <div className="contact-details">
            <div className="contact-item">
              <div className="contact-icon" aria-hidden="true">📧</div>
              <div className="contact-text">
                <h4>Email</h4>
                <a href={`mailto:${profile.email}`}>{profile.email}</a>
              </div>
            </div>

            <div className="contact-item">
              <div className="contact-icon" aria-hidden="true">📱</div>
              <div className="contact-text">
                <h4>Phone</h4>
                <a href={profile.phoneHref}>{profile.phone}</a>
              </div>
            </div>

            <div className="contact-item">
              <div className="contact-icon" aria-hidden="true">📍</div>
              <div className="contact-text">
                <h4>Location</h4>
                <p>{profile.location}</p>
              </div>
            </div>
          </div>

          <div className="social-links">
            <a href={profile.github} className="social-link" target="_blank" rel="noopener noreferrer">GitHub</a>
            <a href={profile.linkedin} className="social-link" target="_blank" rel="noopener noreferrer">LinkedIn</a>
            <a href={profile.resume} className="social-link" target="_blank" rel="noopener noreferrer">Resume (PDF)</a>
          </div>
        </div>

        <div className="contact-form-container">
          <h3>Send Me a Message</h3>

          {formStatus.message && (
            <div className={`form-status ${formStatus.isError ? 'error' : 'success'}`} role="status">
              {formStatus.message}
            </div>
          )}

          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="name">Name*</label>
              <input type="text" id="name" name="name" value={formData.name} onChange={handleChange} required />
            </div>

            <div className="form-group">
              <label htmlFor="email">Email*</label>
              <input type="email" id="email" name="email" value={formData.email} onChange={handleChange} required />
            </div>

            <div className="form-group">
              <label htmlFor="subject">Subject</label>
              <input type="text" id="subject" name="subject" value={formData.subject} onChange={handleChange} />
            </div>

            <div className="form-group">
              <label htmlFor="message">Message*</label>
              <textarea id="message" name="message" rows="5" value={formData.message} onChange={handleChange} required></textarea>
            </div>

            <button type="submit" className="btn primary-btn">Send Message</button>
          </form>
        </div>
      </div>
    </section>
  );
}

export default Contact;
