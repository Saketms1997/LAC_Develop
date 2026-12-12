import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, MessageCircle, Mail, Compass, Layers, Cog, Sparkles, Check } from 'lucide-react';
import { CNC_CATEGORY, CNC_SHOWCASE } from '../data/cnc';
import { addEnquiry } from '../services/store';
import { generateWhatsAppLink } from '../utils/helpers';

const HIGHLIGHTS = [
  { icon: Compass, title: 'Jali & 3D panels', text: 'Repeatable, precision-cut patterns.' },
  { icon: Layers, title: 'Columns & temples', text: 'Carved from solid stone blocks.' },
  { icon: Cog, title: 'Made to your drawing', text: 'From design file to finished piece.' },
];

const NotifyForm = () => {
  const [contact, setContact] = React.useState('');
  const [done, setDone] = React.useState(false);

  const submit = (e) => {
    e.preventDefault();
    const value = contact.trim();
    if (!value) return;
    const isEmail = value.includes('@');
    addEnquiry({
      name: 'CNC launch notification',
      email: isEmail ? value : '',
      phone: isEmail ? '' : value,
      message: 'Please notify me when CNC stone products launch.',
      source: 'cnc-notify',
    });
    setDone(true);
  };

  if (done) {
    return (
      <p role="status" className="cs-done">
        <Check size={18} /> Thank you. We will let you know as soon as CNC launches.
      </p>
    );
  }

  return (
    <form onSubmit={submit} className="cs-form">
      <label htmlFor="cs-contact" className="sr-only">Email or phone number</label>
      <div className="cs-input-wrap">
        <Mail size={16} aria-hidden="true" />
        <input
          id="cs-contact"
          type="text"
          inputMode="email"
          autoComplete="email"
          placeholder="Your email or phone number"
          value={contact}
          onChange={(e) => setContact(e.target.value)}
          required
        />
      </div>
      <button type="submit" className="btn-accent inline-flex items-center justify-center gap-2">
        Notify me <ArrowRight size={16} />
      </button>
    </form>
  );
};

const Preview = () => (
  <div className="cs-preview" aria-hidden="true">
    {CNC_SHOWCASE.slice(0, 6).map((item, i) => (
      <div key={item.src} className="cs-tile" style={{ '--i': i }}>
        <img src={item.src} alt="" loading="lazy" draggable="false" />
      </div>
    ))}
    <span className="cs-veil" />
  </div>
);

/**
 * CNC "Coming Soon" panel.
 * variant="section" - full-width band on the home page
 * variant="page"    - the CNC category view on the products page
 */
const CncComingSoon = ({ variant = 'section' }) => {
  const isPage = variant === 'page';

  return (
    <section
      className={`cnc-section cs-root ${isPage ? 'cs-page' : 'cs-band'}`}
      aria-labelledby={`cs-heading-${variant}`}
    >
      <Preview />
      <div className="cs-inner">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.7 }}
          className="cs-content"
        >
          <span className="cs-badge">
            <span className="cs-pulse" aria-hidden="true" /> Coming Soon
          </span>
          <span className="cs-kicker">Our Specialty</span>
          <h2 id={`cs-heading-${variant}`} className="cs-title">
            CNC Crafted <span>Stone</span>
          </h2>
          <p className="cs-lead">
            We are putting the finishing touches on our CNC range. {CNC_CATEGORY.description}.
            Launching shortly, and custom pieces are already available on request.
          </p>

          <ul className="cs-highlights">
            {HIGHLIGHTS.map(({ icon: Icon, title, text }) => (
              <li key={title}>
                <Icon size={20} aria-hidden="true" />
                <span><strong>{title}</strong>{text}</span>
              </li>
            ))}
          </ul>

          <NotifyForm />

          <div className="cs-actions">
            <a
              href={generateWhatsAppLink('a custom CNC stone piece')}
              target="_blank"
              rel="noopener noreferrer"
              className="cs-link"
            >
              <MessageCircle size={16} /> Ask about a custom piece
            </a>
            {!isPage && (
              <a href="/products" className="cs-link">
                <Sparkles size={16} /> Browse marble, granite &amp; more
              </a>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CncComingSoon;
