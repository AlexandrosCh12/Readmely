import { useCallback, useRef, useState } from 'react';
import { PageSpotlight } from './components/PageSpotlight';
import { FinalCta } from './components/landing/FinalCta';
import { Features } from './components/landing/Features';
import { Hero } from './components/landing/Hero';
import { HowItWorks } from './components/landing/HowItWorks';
import { SampleResults } from './components/landing/SampleResults';
import { LoadingScreen } from './components/LoadingScreen';
import { ResultsScreen } from './components/ResultsScreen';
import { fetchReadme, parseGitHubUrl } from './lib/github';
import { parseSections } from './lib/parser';
import { scoreReadme } from './lib/scoring';
import type { AppState, ScoreResult } from './types';
import { GitHubError } from './types';
import './App.css';
import './components/landing/landing.css';

const INVALID_URL = "That doesn't look like a GitHub repo URL.";

export default function App() {
  const [state, setState] = useState<AppState>('idle');
  const [error, setError] = useState<string | null>(null);
  const [url, setUrl] = useState('');
  const [owner, setOwner] = useState('');
  const [repo, setRepo] = useState('');
  const [score, setScore] = useState<ScoreResult | null>(null);
  const requestId = useRef(0);

  const grade = useCallback(async (rawUrl: string) => {
    setUrl(rawUrl);
    setError(null);

    const parsed = parseGitHubUrl(rawUrl);
    if (!parsed) {
      setError(INVALID_URL);
      setState('idle');
      return;
    }

    const id = ++requestId.current;
    setOwner(parsed.owner);
    setRepo(parsed.repo);
    setState('loading');

    try {
      const markdown = await fetchReadme(parsed.owner, parsed.repo);
      if (id !== requestId.current) return;
      const sections = parseSections(markdown);
      const result = scoreReadme(markdown, sections);
      setScore(result);
      setState('results');
    } catch (err) {
      if (id !== requestId.current) return;
      if (err instanceof GitHubError) {
        setError(err.message);
      } else {
        setError('Something went wrong, try again.');
      }
      setScore(null);
      setState('idle');
    }
  }, []);

  const reset = useCallback(() => {
    requestId.current += 1;
    setState('idle');
    setError(null);
    setScore(null);
    setUrl('');
  }, []);

  return (
    <div className="app">
      {state === 'idle' && (
        <>
          <PageSpotlight />
          <Hero error={error} initialUrl={url} onSubmit={grade} />
          <Features />
          <HowItWorks />
          <SampleResults />
          <FinalCta />
          <footer className="landing-footer">readmely.dev</footer>
        </>
      )}
      {state === 'loading' && <LoadingScreen />}
      {state === 'results' && score && (
        <ResultsScreen owner={owner} repo={repo} score={score} onReset={reset} />
      )}
    </div>
  );
}
