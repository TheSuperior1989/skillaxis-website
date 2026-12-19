import { Head } from 'vite-react-ssg';
import { Link } from 'react-router-dom';
import Hero from './Hero';
import ProofStrip from './ProofStrip';
import BrandFilm from './BrandFilm';
import Showreel from './Showreel';
import Timeline from '../common/Timeline';
import ServicesOverview from './ServicesOverview';
import FeaturedProjects from './FeaturedProjects';
import WhyUs from './WhyUs';
import ContactCTA from './ContactCTA';
import { FaqSection, SectionHeader } from '../common/ServiceBlocks';
import { faqSchemaFrom } from '../../data/schema';
import './HomePage.css';

const faqs = [
  {
    q: 'Do you work outside Pretoria?',
    a: 'Yes. Drawings, CAM programming, software and Google Ads are done remotely for clients anywhere in South Africa. Machine and installation work is done on site, with travel quoted as its own fixed line.',
  },
  {
    q: 'I only have a sketch or a broken part. Can you still help?',
    a: 'That is how most jobs start. We work from sketches, photos, measurements and physical parts, and turn them into proper 3D models and manufacturing drawings.',
  },
  {
    q: 'How do you price?',
    a: 'Fixed prices only, never hourly. Each page lists a starting price so you know the ballpark before you contact us. Your written quote splits design, manufacturing and installation so you can see exactly what you are paying for.',
  },
  {
    q: 'Who will I be dealing with?',
    a: 'Engineers. SkillAxis is an engineering and software company with a team of specialists behind every job, so the engineer who scopes your job is the one who does it, and the drafting, documentation and reporting around it are done fast. For larger builds we bring in trusted fabricators and electricians and manage them for you.',
  },
  {
    q: 'Can I see the work before I commit?',
    a: 'Yes. Ask on WhatsApp and we will walk you through a live demo of the workshop software, sample drawing packages or campaign reports relevant to your job.',
  },
];

const HomePage = () => (
  <div className="home-page">
    <Head>
      <script type="application/ld+json">{JSON.stringify(faqSchemaFrom(faqs))}</script>
    </Head>
    <Hero />
    {/* ONE LINE film parked until the client plant clips are cut out (Tiaan, 22 Nov 2026). Restore: import FlagshipFilm and put <FlagshipFilm /> back here. */}
    <ProofStrip />
    <BrandFilm />
    <ServicesOverview />
    <hr className="hairline" />
    <Showreel />
    {/* this section has its own top and bottom borders, so no hairlines around it */}
    <FeaturedProjects />
    <section className="sp-section sp-alt home-timeline">
      <div className="container">
        <SectionHeader tag="How it works" title="From a WhatsApp photo to a finished job" subtitle="Six stages, each with a fixed price, a check and a handover. The full version shows what you get, what we need and when you pay." />
        <Timeline compact />
        <div className="sb-center">
          <Link to="/how-it-works" className="btn btn-ghost">See the full journey, timelines and payment points</Link>
        </div>
      </div>
    </section>
    <hr className="hairline" />
    <WhyUs />
    <hr className="hairline" />
    <FaqSection faqs={faqs} alt={false} />
    <hr className="hairline" />
    <ContactCTA />
  </div>
);

export default HomePage;
