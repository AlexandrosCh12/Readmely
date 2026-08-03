import { useMagnetic } from '../../hooks/useMagnetic';
import { Reveal } from './Reveal';
import './FinalCta.css';

export function FinalCta() {
  const magnetic = useMagnetic<HTMLButtonElement>();

  return (
    <section className="landing-section landing-wrap final-cta">
      <Reveal as="h2">Ready to see your grade?</Reveal>
      <Reveal as="p" className="final-cta__sub">
        Free, no account, takes a few seconds.
      </Reveal>
      <Reveal as="div" className="final-cta__btn-wrap">
        <a href="#hero">
          <button
            type="button"
            className="final-cta__btn"
            ref={magnetic.ref}
            onMouseMove={magnetic.onMouseMove}
            onMouseLeave={magnetic.onMouseLeave}
          >
            Back to the top
          </button>
        </a>
      </Reveal>
    </section>
  );
}
