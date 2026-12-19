import { Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faWhatsapp } from '@fortawesome/free-brands-svg-icons';
import { faCheck } from '@fortawesome/free-solid-svg-icons';
import SEO from '../common/SEO';
import AxisFilm from './AxisFilm';
import { waLink, trackLead } from '../../data/contact';
import './Hero.css';

// The headline sits on the first screen of the scroll film and hands over to it as the visitor scrolls.
// It stays in the prerendered HTML as plain text for search engines and for browsers without scripts.
const Hero = () => (
  <>
    <SEO
      title="Engineering, CNC and Software, Pretoria"
      description="SkillAxis Dynamics designs, draws, machines and builds the software for South African workshops and factories. CNC, CAD, machinery. Fixed prices. Pretoria."
      canonical="/"
      schema={{
        '@context': 'https://schema.org',
        '@type': 'WebSite',
        name: 'SkillAxis Dynamics',
        url: 'https://www.skillaxisdynamics.co.za',
      }}
    />
    <AxisFilm>
      <div className="hero-text">
        <span className="hero-tag axis-label"><span className="hero-dot" /> Engineering and software · Pretoria, South Africa</span>
        <h1 className="hero-title">
          <span className="hero-line" data-axis="X">Make it.</span>{' '}
          <span className="hero-line" data-axis="Y">Run it.</span>{' '}
          <span className="hero-line" data-axis="Z">Grow it.</span>
        </h1>
        <p className="hero-sign">One team on every axis.</p>
        <p className="hero-subtitle">
          SkillAxis Dynamics is a hands-on engineering company for workshops, factories and technical businesses. Plant layouts and walkthrough films, machine design with finite-element checks, manufacturing drawings, CNC conversions and programming, workshop management software and MotorArmour motor protection, all from the team that does the work.
        </p>
        <ul className="hero-checks">
          <li><FontAwesomeIcon icon={faCheck} /> Fixed price in writing before we start</li>
          <li><FontAwesomeIcon icon={faCheck} /> One team, start to finish</li>
          <li><FontAwesomeIcon icon={faCheck} /> You own the drawings, files and programs</li>
        </ul>
        <div className="hero-buttons">
          <Link to="/contact" className="btn btn-primary" onClick={() => trackLead('home_hero_form')}>
            Get a fixed-price quote
          </Link>
          <a href={waLink()} target="_blank" rel="noopener noreferrer" className="btn btn-ghost" onClick={() => trackLead('home_hero_whatsapp')}>
            <FontAwesomeIcon icon={faWhatsapp} /> WhatsApp 078 296 4786
          </a>
          <Link to="/how-it-works" className="hero-link">How a project runs →</Link>
        </div>
      </div>
    </AxisFilm>
    <div id="after-film" aria-hidden="true" />
  </>
);

export default Hero;
