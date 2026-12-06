import { useState } from 'react';

export function ContactSection({ profile, onToast }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState('');

  async function handleCopyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email);
      onToast(`Copied ${profile.email} to clipboard`);
    } catch {
      const temp = document.createElement('textarea');
      temp.value = profile.email;
      temp.setAttribute('readonly', '');
      temp.style.position = 'absolute';
      temp.style.left = '-9999px';
      document.body.appendChild(temp);
      temp.select();
      document.execCommand('copy');
      document.body.removeChild(temp);
      onToast(`Copied ${profile.email} to clipboard`);
    }
  }

  function handleSubmit(event) {
    event.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      setStatus('Please complete all fields before sending.');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setStatus('Please enter a valid email address.');
      return;
    }

    const subject = encodeURIComponent(`Portfolio inquiry from ${trimmedName}`);
    const body = encodeURIComponent(
      `Name: ${trimmedName}\nEmail: ${trimmedEmail}\n\n${trimmedMessage}`
    );
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;

    setStatus('Opening your mail client with your drafted message.');
    onToast('Draft opened in your email client');
    setName('');
    setEmail('');
    setMessage('');
  }

  return (
    <section className="section" id="contact">
      <div className="container contact-grid">
        <div className="contact-info reveal">
          <p className="mono-label">05 / Contact</p>
          <h2 className="section-title">Let’s build something meaningful.</h2>
          <p className="contact-copy">
            Have a product idea, engineering challenge, or role in mind? Reach out directly or send a quick note using the form.
          </p>

          <div className="email-box">
            <div>
              <span className="email-label">Direct Email</span>
              <code className="email-address">{profile.email}</code>
            </div>
            <button type="button" className="btn btn-secondary btn-sm" onClick={handleCopyEmail}>
              Copy Email
            </button>
          </div>

          <div className="social-links" aria-label="Social links">
            {profile.socials.map((social) => (
              <a
                key={social.label}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className="social-chip"
              >
                {social.label} ↗
              </a>
            ))}
          </div>
        </div>

        <form className="contact-form reveal" onSubmit={handleSubmit} noValidate>
          <div className="form-field">
            <label htmlFor="sender-name">Name</label>
            <input
              type="text"
              id="sender-name"
              name="name"
              placeholder="Ada Lovelace"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              autoComplete="name"
            />
          </div>

          <div className="form-field">
            <label htmlFor="sender-email">Email</label>
            <input
              type="email"
              id="sender-email"
              name="email"
              placeholder="ada@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              autoComplete="email"
            />
          </div>

          <div className="form-field">
            <label htmlFor="sender-message">Message</label>
            <textarea
              id="sender-message"
              name="message"
              rows={4}
              placeholder="Tell me a bit about your project or timeline..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              required
            />
          </div>

          <div className="form-footer">
            <button type="submit" className="btn btn-primary">
              Send Message
            </button>
            <p className="form-status" role="status" aria-live="polite">
              {status}
            </p>
          </div>
        </form>
      </div>
    </section>
  );
}
