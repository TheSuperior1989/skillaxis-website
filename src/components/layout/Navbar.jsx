import { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBars, faTimes, faChevronDown } from '@fortawesome/free-solid-svg-icons';
import LogoAnimated from '../common/LogoAnimated';
import { getLenis } from '../motion/motionStore';
import { useMotionMode } from '../motion/useMotionMode';
import './Navbar.css';

const services = [
  { label: 'Design Pack: model, drawings, costing, film', path: '/design-pack' },
  { label: 'Machine Capacity & Stress Reports', path: '/machine-capacity-report' },
  { label: 'Workshop Management System', path: '/workshop-software', divider: true },
  { label: 'MotorArmour™ Motor Protection', path: '/motorarmour' },
  { label: 'CAD Drawings & Reverse Engineering', path: '/cad-design-drafting', divider: true },
  { label: 'CNC Conversions & Programming', path: '/cnc-conversions' },
  { label: 'Custom Machinery', path: '/custom-machinery-design' },
  { label: 'Machine Controls & Retrofits', path: '/automation-retrofits' },
  { label: 'Websites & Software', path: '/web-software-engineering', divider: true },
  { label: 'Google Ads', path: '/google-ads' },
  { label: 'Website SEO, GEO & AEO Audits', path: '/website-audit' },
  { label: 'All services and prices', path: '/services', divider: true },
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const location = useLocation();
  const dropdownRef = useRef(null);

  const toggleMenu = () => setIsOpen(prev => !prev);

  // The open phone menu holds the page still: the body stops scrolling and so does the smooth scroller.
  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : 'unset';
    const lenis = getLenis();
    if (lenis) (isOpen ? lenis.stop() : lenis.start());
  }, [isOpen]);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
    setServicesOpen(false);
  }, [location]);

  useEffect(() => {
    return () => { document.body.style.overflow = 'unset'; };
  }, []);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setServicesOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const isServiceActive = services.some(s => location.pathname === s.path);
  const motionMode = useMotionMode();

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="navbar-container">
        <Link to="/" className="navbar-logo">
          <LogoAnimated tone="dark" play={motionMode === 'hold' ? 'none' : 'once'} className="logo-image" />
        </Link>

        <button type="button" className="menu-icon" onClick={toggleMenu} aria-label="Toggle menu" aria-expanded={isOpen}>
          <FontAwesomeIcon icon={isOpen ? faTimes : faBars} />
        </button>

        <ul className={isOpen ? 'nav-menu active' : 'nav-menu'} data-lenis-prevent>
          <li className="nav-item">
            <Link to="/" className={location.pathname === '/' ? 'nav-link active' : 'nav-link'}>
              Home
            </Link>
          </li>

          <li className={`nav-item has-dropdown ${servicesOpen ? 'open' : ''}`} ref={dropdownRef}>
            <button
              className={`nav-link dropdown-toggle ${isServiceActive ? 'active' : ''}`}
              onClick={() => setServicesOpen(prev => !prev)}
              aria-expanded={servicesOpen}
            >
              Services <FontAwesomeIcon icon={faChevronDown} className="chevron" />
            </button>
            <ul className="dropdown-menu">
              {services.map(({ label, path, divider }) => (
                <li key={path} className={divider ? 'dropdown-divider' : ''}>
                  <Link
                    to={path}
                    className={location.pathname === path ? 'dropdown-link active' : 'dropdown-link'}
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </li>

          <li className="nav-item">
            <Link to="/case-studies" className={location.pathname === '/case-studies' ? 'nav-link active' : 'nav-link'}>
              Projects
            </Link>
          </li>

          <li className="nav-item">
            <Link to="/how-it-works" className={location.pathname === '/how-it-works' ? 'nav-link active' : 'nav-link'}>
              How it works
            </Link>
          </li>

          <li className="nav-item">
            <Link to="/pricing" className={location.pathname === '/pricing' ? 'nav-link active' : 'nav-link'}>
              Pricing
            </Link>
          </li>

          <li className="nav-item">
            <Link to="/about" className={location.pathname === '/about' ? 'nav-link active' : 'nav-link'}>
              About
            </Link>
          </li>

          <li className="nav-item">
            <Link to="/contact" className={location.pathname === '/contact' ? 'nav-link active' : 'nav-link'}>
              Contact
            </Link>
          </li>

          <li className="nav-item nav-cta">
            <Link to="/contact" className="btn btn-primary nav-quote-btn">
              Get a Quote
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
