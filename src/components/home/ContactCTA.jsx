import { Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faWhatsapp } from '@fortawesome/free-brands-svg-icons';
import { faPhone, faEnvelope } from '@fortawesome/free-solid-svg-icons';
import { waLink, trackLead, PHONE_PRIMARY, EMAIL } from '../../data/contact';
import Reveal from '../motion/Reveal';
import './ContactCTA.css';

const ContactCTA = () => {
  return (
    <section className="contact-cta-section">
      <div className="contact-cta-grid" aria-hidden="true" />
      <div className="contact-cta-glow" aria-hidden="true" />
      <Reveal className="container contact-cta-inner">
        <span className="section-tag">Next step</span>
        <h2 className="cta-main-title">Tell us what you need built, drawn, fixed or found.</h2>
        <p className="cta-main-sub">
          Send a photo, a sketch or two lines on WhatsApp. You will get straight answers, a realistic timeline and a fixed price, not a sales pitch.
        </p>

        <div className="cta-buttons">
          <a href={waLink()} target="_blank" rel="noopener noreferrer" className="btn btn-primary" onClick={() => trackLead('home_cta_whatsapp')}>
            <FontAwesomeIcon icon={faWhatsapp} /> WhatsApp us
          </a>
          <Link to="/contact" className="btn btn-ghost" onClick={() => trackLead('home_cta_form')}>
            Send an enquiry
          </Link>
        </div>

        <div className="cta-direct">
          <a href={PHONE_PRIMARY.href}><FontAwesomeIcon icon={faPhone} /> {PHONE_PRIMARY.label}</a>
          <a href={`mailto:${EMAIL}`}><FontAwesomeIcon icon={faEnvelope} /> {EMAIL}</a>
        </div>
      </Reveal>
    </section>
  );
};

export default ContactCTA;
