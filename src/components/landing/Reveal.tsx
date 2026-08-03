import type { CSSProperties, ElementType, ReactNode } from 'react';
import { useScrollReveal } from '../../hooks/useScrollReveal';

type RevealProps = {
  as?: ElementType;
  className?: string;
  children: ReactNode;
  style?: CSSProperties;
};

export function Reveal({ as: Tag = 'div', className = '', children, style }: RevealProps) {
  const { ref, className: revealClass } = useScrollReveal<HTMLElement>();
  const combined = className ? `${revealClass} ${className}` : revealClass;
  return (
    <Tag ref={ref} className={combined} style={style}>
      {children}
    </Tag>
  );
}
