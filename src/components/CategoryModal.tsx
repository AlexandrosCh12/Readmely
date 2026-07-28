import { useEffect } from 'react';
import type { CriterionResult } from '../types';
import { bandColor } from './CategoryCard';
import './CategoryModal.css';

type CategoryModalProps = {
  result: CriterionResult;
  onClose: () => void;
};

export function CategoryModal({ result, onClose }: CategoryModalProps) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  const color = bandColor(result.earned, result.max);
  const isGood = result.earned === result.max && result.good;

  return (
    <div className="category-modal" role="presentation" onClick={onClose}>
      <div
        className="category-modal__panel"
        role="dialog"
        aria-modal="true"
        aria-labelledby="category-modal-title"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="category-modal__header">
          <h2 id="category-modal-title" className="category-modal__title">
            {result.label}
          </h2>
          <span className="category-modal__score" style={{ color }}>
            {result.earned}/{result.max}
          </span>
        </div>

        {isGood ? (
          <p className="category-modal__good">{result.good}</p>
        ) : (
          <div className="category-modal__body">
            {result.missing ? (
              <div className="category-modal__block">
                <span className="category-modal__kicker">Missing</span>
                <p>{result.missing}</p>
              </div>
            ) : null}
            {result.suggestion ? (
              <div className="category-modal__block">
                <span className="category-modal__kicker">Suggestion</span>
                <p>{result.suggestion}</p>
              </div>
            ) : null}
          </div>
        )}

        <button type="button" className="category-modal__close" onClick={onClose}>
          Close
        </button>
      </div>
    </div>
  );
}
