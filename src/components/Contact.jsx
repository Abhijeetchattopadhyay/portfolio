import React, { useState } from 'react';
import { Send, CheckCircle, AlertCircle } from 'lucide-react';

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState('idle'); // idle, loading, success, error

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('loading');

    // Web3Forms API implementation
    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: "11265752-c3cc-4a5f-af3e-35a92d9955a5",
          ...formData,
        }),
      });

      const result = await response.json();
      if (result.success) {
        setStatus('success');
        setFormData({ name: '', email: '', message: '' });
      } else {
        setStatus('error');
      }
    } catch (error) {
      console.error(error);
      setStatus('error');
    }
  };

  return (
    <section id="contact" className="contact-ref-section">
      <h2 className="contact-ref-title">Let's Talk</h2>

      <div className="contact-container-ref">
        <div className="contact-info-ref">
          <h3>Get in touch</h3>
          <p>I'm currently available for freelance work or full-time opportunities. Drop a message, and I'll get back to you as soon as possible!</p>
          <div className="contact-email">
            <a href="mailto:hello@abhijeet.dev">hello@abhijeet.dev</a>
          </div>
        </div>

        <form className="contact-form-ref" onSubmit={handleSubmit}>
          <div className="input-group-ref">
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Your Name"
              required
            />
          </div>
          <div className="input-group-ref">
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Your Email"
              required
            />
          </div>
          <div className="input-group-ref">
            <textarea
              name="message"
              value={formData.message}
              onChange={handleChange}
              placeholder="Your Message..."
              rows="5"
              required
            ></textarea>
          </div>

          <button
            type="submit"
            className="submit-btn-ref"
            disabled={status === 'loading' || status === 'success'}
          >
            {status === 'loading' ? 'Sending...' :
              status === 'success' ? <><CheckCircle size={18} /> Sent!</> :
                status === 'error' ? <><AlertCircle size={18} /> Try Again</> :
                  <><Send size={18} /> Send Message</>}
          </button>

          {status === 'success' && (
            <p className="success-msg">Message sent successfully! I will reach out soon.</p>
          )}
          {status === 'error' && (
            <p className="error-msg">Something went wrong. Please check your access key or try emailing me directly.</p>
          )}
          <p className="form-hint">
            * Powered by Web3Forms. Replace <code>YOUR_ACCESS_KEY_HERE</code> in <code>Contact.jsx</code> to receive emails.
          </p>
        </form>
      </div>
    </section>
  );
};

export default Contact;
