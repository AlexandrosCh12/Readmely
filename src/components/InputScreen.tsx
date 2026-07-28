import { useState, type FormEvent } from 'react';
import { FloatingRepoCard } from './FloatingRepoCard';
import { ReadmelyIcon } from './ReadmelyIcon';
import './InputScreen.css';

const TEAL = '#1D9E75';
const AMBER = '#EF9F27';
const RED = '#E24B4A';

const FLOATING_REPOS = [
  { owner: 'facebook', repo: 'react', grade: 'B+', gradeColor: AMBER, top: '6%', left: '8%', duration: '26s', delay: '0s' },
  { owner: 'tailwindlabs', repo: 'tailwindcss', grade: 'A', gradeColor: TEAL, top: '10%', left: '72%', duration: '28s', delay: '-4s' },
  { owner: 'nodejs', repo: 'node', grade: 'C+', gradeColor: RED, top: '18%', left: '4%', duration: '24s', delay: '-8s' },
  { owner: 'vercel', repo: 'next.js', grade: 'A-', gradeColor: TEAL, top: '22%', left: '82%', duration: '30s', delay: '-2s' },
  { owner: 'vuejs', repo: 'core', grade: 'B', gradeColor: AMBER, top: '72%', left: '6%', duration: '25s', delay: '-11s' },
  { owner: 'microsoft', repo: 'vscode', grade: 'B+', gradeColor: AMBER, top: '78%', left: '70%', duration: '29s', delay: '-6s' },
  { owner: 'rust-lang', repo: 'rust', grade: 'A', gradeColor: TEAL, top: '8%', left: '42%', duration: '27s', delay: '-14s' },
  { owner: 'django', repo: 'django', grade: 'B-', gradeColor: AMBER, top: '85%', left: '28%', duration: '23s', delay: '-3s' },
  { owner: 'golang', repo: 'go', grade: 'C', gradeColor: RED, top: '68%', left: '86%', duration: '31s', delay: '-9s' },
  { owner: 'sveltejs', repo: 'svelte', grade: 'A-', gradeColor: TEAL, top: '48%', left: '3%', duration: '26s', delay: '-16s' },
];

type InputScreenProps = {
  error: string | null;
  initialUrl?: string;
  onSubmit: (url: string) => void;
};

export function InputScreen({ error, initialUrl = '', onSubmit }: InputScreenProps) {
  const [url, setUrl] = useState(initialUrl);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    onSubmit(url);
  };

  const handleExample = (example: string) => {
    setUrl(example);
    onSubmit(example);
  };

  return (
    <div className="input-screen">
      <div className="input-screen__floaters">
        {FLOATING_REPOS.map((card) => (
          <FloatingRepoCard
            key={`${card.owner}/${card.repo}`}
            {...card}
            onClick={() => handleExample(`${card.owner}/${card.repo}`)}
          />
        ))}
      </div>

      <div className="input-screen__center">
        <div className="input-screen__content">
          <div className="input-screen__brand">
            <ReadmelyIcon size={36} />
            <span className="input-screen__wordmark">Readmely</span>
          </div>

          <h1 className="input-screen__title">How good is your README?</h1>
          <p className="input-screen__sub">
            Paste a GitHub repo URL and get a detailed score with specific suggestions.
          </p>

          <form className="input-screen__form" onSubmit={handleSubmit}>
            <input
              type="text"
              className="input-screen__input"
              placeholder="github.com/owner/repo"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              aria-label="GitHub repository URL"
              aria-invalid={Boolean(error)}
              aria-describedby={error ? 'input-error' : undefined}
              autoComplete="off"
              spellCheck={false}
            />
            <button type="submit" className="input-screen__submit">
              Grade it
            </button>
          </form>

          {error ? (
            <p id="input-error" className="input-screen__error" role="alert">
              <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
                <circle cx="8" cy="8" r="7" fill="none" stroke="currentColor" strokeWidth="1.5" />
                <path
                  d="M8 4.5v4.5M8 11.5h.01"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
              </svg>
              <span>{error}</span>
            </p>
          ) : null}
        </div>
      </div>
    </div>
  );
}
