import { useState } from 'react';
import { shareCard } from '../lib/shareCard';
import type { CriterionResult, ScoreResult } from '../types';
import { CategoryCard } from './CategoryCard';
import { CategoryModal } from './CategoryModal';
import { ReadmelyIcon } from './ReadmelyIcon';
import './ResultsScreen.css';

type ResultsScreenProps = {
  owner: string;
  repo: string;
  score: ScoreResult;
  onReset: () => void;
};

function letterGrade(total: number): string {
  if (total >= 90) return 'A';
  if (total >= 75) return 'B';
  if (total >= 60) return 'C';
  if (total >= 40) return 'D';
  return 'F';
}

function totalBandColor(total: number): string {
  if (total >= 80) return 'var(--success)';
  if (total >= 50) return 'var(--warning)';
  return 'var(--danger)';
}

function GitHubMark() {
  return (
    <svg width="18" height="18" viewBox="0 0 16 16" aria-hidden="true">
      <path
        fill="currentColor"
        d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8z"
      />
    </svg>
  );
}

function ScoreRing({ total }: { total: number }) {
  const size = 140;
  const stroke = 10;
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const offset = c - (total / 100) * c;
  const color = totalBandColor(total);

  return (
    <div className="score-ring">
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke="var(--border)"
          strokeWidth={stroke}
        />
        <circle
          className="score-ring__progress"
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke={color}
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={c}
          strokeDashoffset={offset}
          transform={`rotate(-90 ${size / 2} ${size / 2})`}
        />
      </svg>
      <div className="score-ring__label">
        <span className="score-ring__total" style={{ color }}>
          {total}
        </span>
        <span className="score-ring__max">/100</span>
      </div>
    </div>
  );
}

export function ResultsScreen({ owner, repo, score, onReset }: ResultsScreenProps) {
  const [active, setActive] = useState<CriterionResult | null>(null);
  const [sharing, setSharing] = useState(false);
  const grade = letterGrade(score.total);
  const gradeColor = totalBandColor(score.total);

  const handleShare = async () => {
    if (sharing) return;
    setSharing(true);
    try {
      await shareCard({ owner, repo, score });
    } catch {
      // Download may still have failed silently; leave UI quiet for MVP
    } finally {
      setSharing(false);
    }
  };

  return (
    <div className="results-screen">
      <header className="results-screen__header">
        <div className="results-screen__brand">
          <ReadmelyIcon size={28} />
          <span>Readmely</span>
        </div>
        <div className="results-screen__actions">
          <button
            type="button"
            className="results-screen__share"
            onClick={handleShare}
            disabled={sharing}
          >
            {sharing ? 'Sharing…' : 'Share'}
          </button>
          <button type="button" className="results-screen__again" onClick={onReset}>
            Grade another
          </button>
        </div>
      </header>

      <div className="results-screen__repo">
        <GitHubMark />
        <a
          href={`https://github.com/${owner}/${repo}`}
          target="_blank"
          rel="noopener noreferrer"
        >
          {owner}/{repo}
        </a>
      </div>

      <div className="results-screen__score-row">
        <ScoreRing total={score.total} />
        <div className="results-screen__grade" style={{ borderColor: gradeColor, color: gradeColor }}>
          <span className="results-screen__grade-letter">{grade}</span>
          <span className="results-screen__grade-label">Grade</span>
        </div>
      </div>

      <div className="results-screen__grid">
        {score.results.map((r) => (
          <CategoryCard key={r.id} result={r} onClick={() => setActive(r)} />
        ))}
      </div>

      {active ? <CategoryModal result={active} onClose={() => setActive(null)} /> : null}
    </div>
  );
}
