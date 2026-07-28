import './FloatingRepoCard.css';

type Props = {
  owner: string;
  repo: string;
  grade: string;
  gradeColor: string; // '#1D9E75' teal / '#EF9F27' amber / '#E24B4A' red
  top: string; // e.g. '5%'
  left: string; // e.g. '35%'
  duration: string; // e.g. '24s'
  delay: string; // e.g. '2s'
  onClick: () => void;
};

export function FloatingRepoCard({
  owner,
  repo,
  grade,
  gradeColor,
  top,
  left,
  duration,
  delay,
  onClick,
}: Props) {
  return (
    <div
      className="floating-repo-card"
      style={{ top, left, animationDuration: duration, animationDelay: delay }}
      onClick={onClick}
    >
      {owner}/{repo}{' '}
      <span className="grade-badge" style={{ color: gradeColor, background: `${gradeColor}26` }}>
        {grade}
      </span>
    </div>
  );
}
