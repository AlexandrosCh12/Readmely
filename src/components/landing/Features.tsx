import { Reveal } from './Reveal';
import './Features.css';

const FEATURES = [
  {
    title: '10 categories, one clear score',
    body: 'Everything from installation steps to license, weighted equally so nothing hides in an average.',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="var(--accent)" strokeWidth="1.6" aria-hidden="true">
        <rect x="3" y="3" width="8" height="8" rx="2" />
        <rect x="13" y="3" width="8" height="8" rx="2" />
        <rect x="3" y="13" width="8" height="8" rx="2" />
        <rect x="13" y="13" width="8" height="8" rx="2" />
      </svg>
    ),
  },
  {
    title: "Tells you exactly what's missing",
    body: "Click any category to see what's missing and a specific suggestion to fix it — not just a number.",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="var(--accent)" strokeWidth="1.6" aria-hidden="true">
        <circle cx="11" cy="11" r="7" />
        <path d="M21 21l-5-5" strokeLinecap="round" />
        <path d="M8 11l2 2 4-4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    title: 'Nothing to install, nothing to sign up for',
    body: 'Paste a URL, get your score straight from the GitHub API, right in your browser.',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="var(--accent)" strokeWidth="1.6" aria-hidden="true">
        <path d="M13 2L4 14h6l-1 8 9-12h-6l1-8z" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    title: 'A score card worth sharing',
    body: "Export a clean, on-brand card for your README's grade, ready to post anywhere.",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="var(--accent)" strokeWidth="1.6" aria-hidden="true">
        <rect x="3" y="3" width="18" height="18" rx="3" />
        <path d="M8 12h8M8 16h5" strokeLinecap="round" />
      </svg>
    ),
  },
];

export function Features() {
  return (
    <section className="landing-section">
      <div className="landing-wrap">
        <Reveal as="h2">Everything you need to ship a great README</Reveal>
        <div className="feat-grid">
          {FEATURES.map((feat) => (
            <Reveal key={feat.title} className="feat-card">
              {feat.icon}
              <h3>{feat.title}</h3>
              <p>{feat.body}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
