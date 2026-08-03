import { Reveal } from './Reveal';
import './SampleResults.css';

const SAMPLES = [
  { label: 'Installation', score: '10/10', width: '100%', color: 'var(--success)' },
  { label: 'Usage / examples', score: '7/10', width: '70%', color: 'var(--accent)' },
  { label: 'License', score: '0/10', width: '0%', color: 'var(--danger)' },
  { label: 'Screenshots', score: '0/10', width: '0%', color: 'var(--danger)' },
];

export function SampleResults() {
  return (
    <section className="landing-section">
      <div className="landing-wrap">
        <Reveal as="h2">What a real breakdown looks like</Reveal>
        <div className="sample-grid">
          {SAMPLES.map((sample) => (
            <Reveal key={sample.label} className="mini-cat">
              <div className="mini-cat__row">
                <span>{sample.label}</span>
                <span className="mini-cat__score">{sample.score}</span>
              </div>
              <div className="mini-cat__bar">
                <div style={{ width: sample.width, background: sample.color }} />
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
