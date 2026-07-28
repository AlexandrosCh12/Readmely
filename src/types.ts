export type Section = {
  level: number;
  title: string;
  content: string;
  startLine: number;
};

export type CriterionResult = {
  id: string;
  label: string;
  earned: number;
  max: 10;
  passed: boolean;
  missing?: string;
  suggestion?: string;
  good?: string;
};

export type ScoreResult = {
  total: number;
  results: CriterionResult[];
};

export type AppState = 'idle' | 'loading' | 'results';

export type GitHubErrorKind = 'not_found' | 'rate_limit' | 'generic';

export class GitHubError extends Error {
  kind: GitHubErrorKind;

  constructor(kind: GitHubErrorKind, message: string) {
    super(message);
    this.kind = kind;
    this.name = 'GitHubError';
  }
}
