type ReadmelyIconProps = {
  size?: number;
  badgeColor?: string;
  className?: string;
};

export function ReadmelyIcon({
  size = 96,
  badgeColor = '#1D9E75',
  className,
}: ReadmelyIconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      className={className}
      aria-hidden="true"
    >
      <rect x="2" y="2" width="36" height="36" rx="9" fill="#EF9F27" />
      <rect x="10" y="9" width="20" height="27" rx="3" fill="#FFFFFF" />
      <rect x="13" y="15" width="14" height="2" rx="1" fill="#EF9F27" opacity="0.55" />
      <rect x="13" y="20" width="14" height="2" rx="1" fill="#EF9F27" opacity="0.55" />
      <rect x="13" y="25" width="10" height="2" rx="1" fill="#EF9F27" opacity="0.55" />
      <circle cx="30" cy="30" r="6" fill={badgeColor} />
      <path
        d="M27.5 30 L29.5 32 L32.5 27.5"
        fill="none"
        stroke="#fff"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
