import Reveal from '../motion/Reveal';
import Counter from '../motion/Counter';
import './ProofStrip.css';

const proof = [
  { value: '3,300+', label: 'job cards run through workshop software we built' },
  { value: '3 days', label: 'from engineering review to a redesigned, fully checked mechanism with client documents' },
  { value: '1,100', label: 'motors in the MotorArmour programme for one national distributor, started with a 2-motor pilot' },
  { value: '82', label: 'leads in one month from R2,599 of Google Ads spend' },
];

// The four figures that used to sit in the hero, counted up as they come into view.
const ProofStrip = () => (
  <section className="proof-strip sheet-grid" aria-label="In figures">
    <div className="container">
      <dl className="proof-grid">
        {proof.map((p, i) => (
          <Reveal key={p.value} className="proof-item" delay={i * 90}>
            <dt><Counter value={p.value} /></dt>
            <dd>{p.label}</dd>
          </Reveal>
        ))}
      </dl>
    </div>
  </section>
);

export default ProofStrip;
