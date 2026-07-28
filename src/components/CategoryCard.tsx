import type { CriterionResult } from '../types';
import './CategoryCard.css';

export function bandColor(earned: number, max: number): string {
  const ratio = earned / max;
  if (ratio >= 0.8) return 'var(--success)';
  if (ratio >= 0.5) return 'var(--warning)';
  return 'var(--danger)';
}

type CategoryCardProps = {
  result: CriterionResult;
  onClick: () => void;
};

export function CategoryCard({ result, onClick }: CategoryCardProps) {
  const color = bandColor(result.earned, result.max);
  const pct = (result.earned / result.max) * 100;

  return (
    <button type="button" className="category-card" onClick={onClick}>
      <div className="category-card__top">
        <span className="category-card__label">{result.label}</span>
        <span className="category-card__score" style={{ color }}>
          {result.earned}/{result.max}
        </span>
      </div>
      <div className="category-card__track">
        <div
          className="category-card__fill"
          style={{ width: `${pct}%`, background: color }}
        />
      </div>
    </button>
  );
}
