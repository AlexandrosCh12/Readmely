import { Reveal } from './Reveal';
import './HowItWorks.css';

const STEPS = [
  { num: '1', title: 'Paste a repo URL', body: 'Any public GitHub repository.' },
  { num: '2', title: 'We read the README', body: 'Fetched live from the GitHub API.' },
  { num: '3', title: 'Get your score and fixes', body: '10 categories, ranked by what to fix first.' },
];

export function HowItWorks() {
  return (
    <section className="landing-section">
      <div className="landing-wrap">
        <Reveal as="h2">Three steps, no setup</Reveal>
        <div className="steps">
          {STEPS.map((step) => (
            <Reveal key={step.num} className="step">
              <div className="step-num">{step.num}</div>
              <h3>{step.title}</h3>
              <p>{step.body}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
