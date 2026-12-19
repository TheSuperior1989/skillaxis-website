import { Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faCogs,
  faBolt,
  faDraftingCompass,
  faIndustry,
  faLaptopCode,
  faShieldAlt,
  faChartLine,
  faClipboardList,
  faMagnifyingGlassChart,
} from '@fortawesome/free-solid-svg-icons';
import { WEBSITE_AUDIT_PRICE } from '../../data/pricing';
import Reveal from '../motion/Reveal';
import TiltCard from '../motion/TiltCard';
import './ServicesOverview.css';

const services = [
  {
    id: 'design-pack',
    icon: faDraftingCompass,
    problem: 'Need a build-ready design this week?',
    title: 'Design Pack',
    description: 'Model, drawings, flat patterns, BOM, costing, datasheet and a film of it working, checked part by part.',
    price: 'From R18,000',
    link: '/design-pack',
    featured: true,
  },
  {
    id: 'plant',
    icon: faIndustry,
    problem: 'Planning a factory or a new line?',
    title: 'Plant Layouts & Walkthrough Films',
    description: 'Every machine placed and checked for flow, clearance and crane reach, then filmed for the board, the bank or the tender.',
    price: 'From R45,000',
    link: '/cad-design-drafting',
  },
  {
    id: 'capacity',
    icon: faShieldAlt,
    problem: 'A press or jig with no known rating?',
    title: 'Machine Capacity Reports',
    description: 'From photos and a measurement sheet: model, hand calcs, finite-element check, the safe load and the setting to apply.',
    price: 'From R12,000',
    link: '/machine-capacity-report',
  },
  {
    id: 'workshop',
    icon: faClipboardList,
    problem: 'Job cards on paper and parts going missing?',
    title: 'Workshop Management System',
    description: 'The job card, inventory and workflow system a working turbo workshop runs on every day, set up for your workshop.',
    price: 'R15,000 setup + R2,500/month',
    link: '/workshop-software',
    featured: true,
  },
  {
    id: 'motorarmour',
    icon: faShieldAlt,
    problem: 'Motors dying from water and wash-down?',
    title: 'MotorArmour™ Motor Protection',
    description: 'Our motor protection treatment for harsh, wet environments. Every motor tested, certified and tracked by serial number.',
    price: 'Quoted per motor',
    link: '/motorarmour',
    featured: true,
  },
  {
    id: 'cad',
    icon: faDraftingCompass,
    problem: 'Need drawings a workshop can build from?',
    title: 'Drawings, Reverse Engineering & Patent Sets',
    description: 'Manufacturing drawings, BOMs, reverse engineering of worn parts and formal patent drawing sets. From a sketch, a photo or the part itself.',
    price: 'From R3,500',
    link: '/cad-design-drafting',
  },
  {
    id: 'cnc',
    icon: faCogs,
    problem: 'Manual machine that should be CNC?',
    title: 'CNC Conversions & G-code Programming',
    description: 'Mill and lathe conversions, tool changers and production CAM programming, on CNC machines we built and run ourselves.',
    price: 'From R25,000 · programs R550',
    link: '/cnc-conversions',
  },
  {
    id: 'machinery',
    icon: faIndustry,
    problem: 'Nothing off the shelf does the job?',
    title: 'Custom Machinery & Equipment',
    description: 'Jigs, fixtures, test benches, presses and process equipment, designed and costed with design and manufacturing as separate fixed lines.',
    price: 'Design from R45,000',
    link: '/custom-machinery-design',
  },
  {
    id: 'automation',
    icon: faBolt,
    problem: 'Old machine controls letting you down?',
    title: 'Machine Controls & Retrofits',
    description: 'Servo and stepper drives, VFD spindle control, tool changers, electronic lead screws and control panel layouts for existing machines.',
    price: 'From R15,000',
    link: '/automation-retrofits',
  },
  {
    id: 'web',
    icon: faLaptopCode,
    problem: 'Running the business on spreadsheets?',
    title: 'Websites & Business Software',
    description: 'Business websites from R1,500, and custom systems for inventory, bookings, quotes and invoices that staff actually use.',
    price: 'From R1,500',
    link: '/web-software-engineering',
  },
  {
    id: 'ads',
    icon: faChartLine,
    problem: 'The phone isn\'t ringing enough?',
    title: 'Google Ads Management',
    description: 'Campaigns, landing pages and lead tracking, with a daily budget pacer and monthly reports. One client campaign brought in 82 leads last month at R31.69 each.',
    price: 'From R4,400/month',
    link: '/google-ads',
  },
  {
    id: 'website-audit',
    icon: faMagnifyingGlassChart,
    problem: 'Website up, but nobody finds it?',
    title: 'Website SEO, GEO & AEO Audits',
    description: 'A written report that scores your site out of 30 for search results and answer engines, with the evidence from your own pages and a list of what to fix first.',
    price: WEBSITE_AUDIT_PRICE,
    link: '/website-audit',
  },
];

// The same cards, grouped on the three axes of the brand. Their titles, texts, prices and links stay as they are.
const byId = Object.fromEntries(services.map((x) => [x.id, x]));
const groups = [
  { letter: 'X', verb: 'MAKE', ids: ['design-pack', 'plant', 'capacity', 'cad', 'machinery', 'cnc'] },
  { letter: 'Y', verb: 'RUN', ids: ['workshop', 'automation', 'motorarmour'] },
  { letter: 'Z', verb: 'GROW', ids: ['web', 'ads', 'website-audit'] },
];

const ServiceCard = ({ service }) => (
  <TiltCard>
    <Link to={service.link} className={`service-card beam${service.featured ? ' service-card--featured' : ''}`}>
      <div className="service-card-top">
        <div className="service-icon-wrap">
          <FontAwesomeIcon icon={service.icon} />
        </div>
        {service.featured && <span className="service-badge">Proven offer</span>}
      </div>
      <p className="service-problem">{service.problem}</p>
      <h3 className="service-card-title">{service.title}</h3>
      <p className="service-card-desc">{service.description}</p>
      <div className="service-card-foot">
        <span className="service-price">{service.price}</span>
        <span className="service-card-link">Details →</span>
      </div>
    </Link>
  </TiltCard>
);

const ServicesOverview = () => (
  <section className="services-overview" id="services">
    <div className="container">
      <Reveal className="section-header">
        <span className="section-tag">One team on every axis</span>
        <h2 className="section-title">What do you need made, run or grown?</h2>
        <p className="section-subtitle">
          Pick the line that sounds like your week. Every service has a starting price on the page, and every job gets a fixed price in writing.
        </p>
      </Reveal>

      {groups.map((g) => (
        <div key={g.letter} className="axis-group">
          <div className="axis-group-head">
            <div className="axis-group-sticky">
              <span className="axis-group-letter readout" aria-hidden="true">{g.letter}</span>
              <span className="axis-label">{g.letter} {g.verb}</span>
              <span className="axis-group-count readout">{String(g.ids.length).padStart(2, '0')}</span>
            </div>
          </div>
          <div className="services-grid">
            {g.ids.map((id, i) => (
              <Reveal key={id} delay={(i % 2) * 90 + 40}>
                <ServiceCard service={byId[id]} />
              </Reveal>
            ))}
          </div>
        </div>
      ))}
    </div>
  </section>
);

export default ServicesOverview;
