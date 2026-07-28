import './CatPeek.css';

type CatPeekProps = {
  className?: string;
};

export function CatPeek({ className }: CatPeekProps) {
  return (
    <svg
      width="26"
      height="26"
      viewBox="0 0 40 40"
      className={`cat-peek ${className ?? ''}`.trim()}
      aria-hidden="true"
    >
      <path d="M8 12 L14 12 L7 0 Z" fill="#5F5E5A" />
      <path d="M26 12 L32 12 L33 0 Z" fill="#5F5E5A" />
      <circle cx="20" cy="24" r="14" fill="#5F5E5A" />
      <circle cx="15" cy="24" r="2" fill="#F1EFE8" />
      <circle cx="25" cy="24" r="2" fill="#F1EFE8" />
    </svg>
  );
}
