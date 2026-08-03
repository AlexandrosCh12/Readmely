import { useEffect, useRef, useState, type ReactNode } from 'react';
import './TerminalDemo.css';

const EXAMPLES = [
  { cmd: 'readmely grade facebook/react', score: '82', grade: 'B+', color: '#EF9F27' },
  { cmd: 'readmely grade tailwindlabs/tailwindcss', score: '94', grade: 'A', color: '#1D9E75' },
  { cmd: 'readmely grade nodejs/node', score: '61', grade: 'C+', color: '#E24B4A' },
];

function scoreHtml(score: string, grade: string, color: string) {
  return (
    <>
      score: <span className="terminal__score" style={{ color }}>{score}</span>/100 · grade: {grade}
    </>
  );
}

export function TerminalDemo() {
  const [cmd, setCmd] = useState('');
  const [out, setOut] = useState<ReactNode>(null);
  const [showOut, setShowOut] = useState(false);
  const timersRef = useRef<ReturnType<typeof setTimeout>[]>([]);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const clearAll = () => {
      timersRef.current.forEach(clearTimeout);
      timersRef.current = [];
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    };

    const schedule = (fn: () => void, ms: number) => {
      const id = setTimeout(fn, ms);
      timersRef.current.push(id);
    };

    const typeLoop = (i: number) => {
      const ex = EXAMPLES[i % EXAMPLES.length];
      setShowOut(false);

      if (reduceMotion) {
        setCmd(ex.cmd);
        setOut(scoreHtml(ex.score, ex.grade, ex.color));
        setShowOut(true);
        return;
      }

      setCmd('');
      setOut(null);
      let c = 0;

      intervalRef.current = setInterval(() => {
        setCmd(ex.cmd.slice(0, c + 1));
        c++;
        if (c >= ex.cmd.length) {
          if (intervalRef.current) {
            clearInterval(intervalRef.current);
            intervalRef.current = null;
          }
          schedule(() => {
            setOut(scoreHtml(ex.score, ex.grade, ex.color));
            setShowOut(true);
          }, 300);
          schedule(() => typeLoop(i + 1), 3200);
        }
      }, 45);
    };

    typeLoop(0);
    return clearAll;
  }, []);

  return (
    <div className="terminal" aria-hidden="true">
      <span className="terminal__line">$ </span>
      <span className="terminal__cmd">{cmd}</span>
      <span className="terminal__caret" />
      <span className={`terminal__out${showOut ? ' show' : ''}`}>{out}</span>
    </div>
  );
}
