import { CatPeek } from './CatPeek';
import { ReadmelyIcon } from './ReadmelyIcon';
import './LoadingScreen.css';

export function LoadingScreen() {
  return (
    <div className="loading-screen" aria-busy="true" aria-live="polite">
      <div className="loading-screen__placeholders" aria-hidden="true">
        {[0, 1, 2, 3].map((i) => (
          <div key={i} className="loading-screen__ph-card" />
        ))}
      </div>

      <div className="loading-screen__center">
        <div className="loading-screen__icon-stack">
          <CatPeek className="loading-screen__cat" />
          <ReadmelyIcon size={96} badgeColor="#1D9E75" className="loading-screen__icon" />
        </div>
        <p className="loading-screen__label">Grading README…</p>
        <div className="loading-screen__bar" role="progressbar" aria-label="Loading">
          <div className="loading-screen__bar-fill" />
        </div>
      </div>
    </div>
  );
}
