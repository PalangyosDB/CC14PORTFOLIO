import React, { useState } from 'react';

/* ── Form validation helper ── */
const validate = ({ name, email, message }) => {
  const errors = {};
  if (!name.trim())           errors.name    = 'Name is required.';
  if (!email.trim())          errors.email   = 'Email is required.';
  else if (!/\S+@\S+\.\S+/.test(email))
                               errors.email   = 'Enter a valid email address.';
  if (!message.trim())        errors.message = 'Message cannot be empty.';
  return errors;
};

/* ── Small contact-link component ── */
const ContactLink = ({ href, label, icon }) => (
  <a
    href={href}
    target="_blank"
    rel="noreferrer"
    className="flex items-center gap-3 text-portfolio-muted hover:text-portfolio-gold text-sm transition-colors group"
  >
    <span className="w-8 h-8 bg-portfolio-surface border border-portfolio-border flex items-center justify-center text-xs font-bold rounded-sm group-hover:border-portfolio-gold transition-colors">
      {icon}
    </span>
    {label}
  </a>
);

const Contact = () => {
  const [form,    setForm]    = useState({ name: '', email: '', message: '' });
  const [errors,  setErrors]  = useState({});
  const [status,  setStatus]  = useState('idle'); // idle | sending | success | error

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: '' });   // clear field error on change
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = validate(form);
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setStatus('sending');

    /* Simulate async submission — replace with a real API / EmailJS call */
    setTimeout(() => {
      setStatus('success');
      setForm({ name: '', email: '', message: '' });
      setTimeout(() => setStatus('idle'), 4000);
    }, 1200);
  };

  return (
    <section id="contact" className="py-20 px-6 max-w-5xl mx-auto">
      <p className="text-portfolio-gold text-xs uppercase tracking-widest mb-2">
        Get In Touch
      </p>
      <h2 className="font-display text-4xl font-bold text-white mb-10">
        Contact
      </h2>

      <div className="grid md:grid-cols-2 gap-12">
        {/* ── Left: info + links ── */}
        <div>
          <p className="text-portfolio-muted leading-relaxed mb-8">
            Feel free to reach out for collaboration opportunities, internship
            inquiries, or just to connect. I typically respond within 24 hours.
          </p>
          <div className="space-y-4">
            <ContactLink
              href="mailto:dustin.palangyos@email.com"
              label="dustin.palangyos@email.com"
              icon="✉"
            />
            <ContactLink
              href="https://github.com/dustinpalangyos"
              label="github.com/dustinpalangyos"
              icon="GH"
            />
            <ContactLink
              href="https://linkedin.com/in/dustinpalangyos"
              label="linkedin.com/in/dustinpalangyos"
              icon="in"
            />
          </div>
        </div>

        {/* ── Right: form ── */}
        <form onSubmit={handleSubmit} noValidate className="space-y-5">
          {/* Name */}
          <div>
            <label className="block text-portfolio-gold text-xs uppercase tracking-widest mb-1">
              Name
            </label>
            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Your name"
              className={`w-full bg-portfolio-surface border px-4 py-3 text-sm text-portfolio-text placeholder-portfolio-muted rounded-sm outline-none transition-colors focus:border-portfolio-gold ${
                errors.name ? 'border-red-500' : 'border-portfolio-border'
              }`}
            />
            {errors.name && (
              <p className="text-red-400 text-xs mt-1">{errors.name}</p>
            )}
          </div>

          {/* Email */}
          <div>
            <label className="block text-portfolio-gold text-xs uppercase tracking-widest mb-1">
              Email
            </label>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="your@email.com"
              className={`w-full bg-portfolio-surface border px-4 py-3 text-sm text-portfolio-text placeholder-portfolio-muted rounded-sm outline-none transition-colors focus:border-portfolio-gold ${
                errors.email ? 'border-red-500' : 'border-portfolio-border'
              }`}
            />
            {errors.email && (
              <p className="text-red-400 text-xs mt-1">{errors.email}</p>
            )}
          </div>

          {/* Message */}
          <div>
            <label className="block text-portfolio-gold text-xs uppercase tracking-widest mb-1">
              Message
            </label>
            <textarea
              name="message"
              value={form.message}
              onChange={handleChange}
              placeholder="Your message..."
              rows={4}
              className={`w-full bg-portfolio-surface border px-4 py-3 text-sm text-portfolio-text placeholder-portfolio-muted rounded-sm outline-none transition-colors focus:border-portfolio-gold resize-y ${
                errors.message ? 'border-red-500' : 'border-portfolio-border'
              }`}
            />
            {errors.message && (
              <p className="text-red-400 text-xs mt-1">{errors.message}</p>
            )}
          </div>

          {/* Submit button */}
          <button
            type="submit"
            disabled={status === 'sending'}
            className="px-7 py-3 bg-portfolio-gold text-portfolio-dark text-xs font-semibold uppercase tracking-widest rounded-sm hover:opacity-80 disabled:opacity-50 transition-opacity"
          >
            {status === 'sending' ? 'Sending…' : 'Send Message'}
          </button>

          {/* Success toast */}
          {status === 'success' && (
            <p className="text-green-400 text-sm mt-2">
              ✓ Message sent! I'll get back to you soon.
            </p>
          )}
        </form>
      </div>
    </section>
  );
};

export default Contact;
