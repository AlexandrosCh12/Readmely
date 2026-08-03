import { useEffect, useRef } from 'react';
import './PageSpotlight.css';

export function PageSpotlight() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleMove = (e: MouseEvent) => {
      ref.current?.style.setProperty('--mx', `${e.clientX}px`);
      ref.current?.style.setProperty('--my', `${e.clientY}px`);
    };
    document.addEventListener('mousemove', handleMove);
    return () => document.removeEventListener('mousemove', handleMove);
  }, []);

  return <div className="page-spotlight" ref={ref} />;
}
