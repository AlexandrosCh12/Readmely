import type { CriterionResult, ScoreResult, Section } from '../types';

const BADGE_HOSTS =
  /shields\.io|badge\.fury\.io|badgen\.net|img\.shields\.io|travis-ci\.(org|com)|circleci\.com|codecov\.io|coveralls\.io|sonarcloud\.io|github\.com\/[^)\s]+\/(?:actions|workflows)|api\.codeclimate\.com|ci\.appveyor\.com|david-dm\.org|snyk\.io|dependabot\.com/i;

const IMAGE_MD = /!\[[^\]]*]\(([^)\s]+)(?:\s+"[^"]*")?\)|<img[^>]+src=["']([^"']+)["'][^>]*>/gi;

const LICENSE_NAMES =
  /\b(MIT|Apache(?:\s*License)?(?:\s*2\.0)?|GPL(?:-?v?[23])?|BSD(?:-[23]-Clause)?|ISC|MPL(?:-?2\.0)?|Unlicense|LGPL|AGPL|CC0|Creative Commons)\b/i;

const CODE_BLOCK = /```[\s\S]*?```|~~~[\s\S]*?~~~|^(?: {4}|\t).+$/m;

const LONG_README_WORDS = 800;

function findSection(sections: Section[], pattern: RegExp): Section | undefined {
  return sections.find((s) => pattern.test(s.title));
}

function hasCodeBlock(text: string): boolean {
  return CODE_BLOCK.test(text);
}

function wordCount(markdown: string): number {
  const stripped = markdown
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/!\[[^\]]*]\([^)]*\)/g, ' ')
    .replace(/\[[^\]]*]\([^)]*\)/g, ' ')
    .replace(/[#>*_`~\-|=]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  if (!stripped) return 0;
  return stripped.split(' ').filter(Boolean).length;
}

function extractImageUrls(markdown: string): string[] {
  const urls: string[] = [];
  let match: RegExpExecArray | null;
  const re = new RegExp(IMAGE_MD.source, IMAGE_MD.flags);
  while ((match = re.exec(markdown)) !== null) {
    const url = match[1] || match[2];
    if (url) urls.push(url);
  }
  return urls;
}

function hasToc(markdown: string, sections: Section[]): boolean {
  if (findSection(sections, /table\s+of\s+contents|contents/i)) {
    return true;
  }
  // List of anchor links near the top (first ~40 lines)
  const top = markdown.split(/\r?\n/).slice(0, 40).join('\n');
  const anchorLinks = top.match(/\[[^\]]+]\(#[^)]+\)/g);
  return Boolean(anchorLinks && anchorLinks.length >= 3);
}

function headingLevelsOk(sections: Section[]): boolean {
  if (sections.length <= 1) return false;
  const levels = sections.map((s) => s.level);
  // Check no skips between consecutive headings relative to previous min context
  let prev = levels[0];
  for (let i = 1; i < levels.length; i++) {
    const level = levels[i];
    if (level > prev + 1) return false;
    prev = level;
  }
  return true;
}

function result(
  id: string,
  label: string,
  earned: number,
  messages: { good: string; missing: string; suggestion: string },
): CriterionResult {
  const clamped = Math.max(0, Math.min(10, Math.round(earned)));
  const passed = clamped >= 7;
  if (clamped === 10) {
    return { id, label, earned: clamped, max: 10, passed: true, good: messages.good };
  }
  return {
    id,
    label,
    earned: clamped,
    max: 10,
    passed,
    missing: messages.missing,
    suggestion: messages.suggestion,
  };
}

function scoreTitleDescription(markdown: string, sections: Section[]): CriterionResult {
  const lines = markdown.split(/\r?\n/);
  const firstNonEmpty = lines.find((l) => l.trim().length > 0)?.trim() ?? '';
  const isH1 = /^#\s+\S/.test(firstNonEmpty);

  const first = sections[0];
  let desc = '';
  if (first && first.level === 1) {
    desc = first.content.trim();
  } else if (isH1) {
    // Description between H1 line and next heading
    let started = false;
    const parts: string[] = [];
    for (const line of lines) {
      if (!started) {
        if (/^#\s+\S/.test(line.trim())) started = true;
        continue;
      }
      if (/^#{1,6}\s+/.test(line)) break;
      parts.push(line);
    }
    desc = parts.join('\n').trim();
  }

  // Strip badges from description length check
  const descText = desc
    .replace(/!\[[^\]]*]\([^)]*\)/g, '')
    .replace(/<img[^>]*>/gi, '')
    .replace(/\s+/g, ' ')
    .trim();

  let earned = 0;
  if (isH1 || (first && first.level === 1)) {
    earned = 5;
    if (descText.length > 20) earned = 10;
    else if (descText.length > 0) earned = 7;
  }

  return result('title', 'Title & description', earned, {
    good: 'Good — clear title and description.',
    missing: isH1
      ? 'Title is present but the description is too short or missing.'
      : 'README does not start with an H1 title and description.',
    suggestion:
      'Start with a single `# Project Name` heading, then a short paragraph (20+ characters) summarizing what the project does.',
  });
}

function scoreBadges(markdown: string): CriterionResult {
  const urls = extractImageUrls(markdown);
  const badges = urls.filter((u) => BADGE_HOSTS.test(u));
  const earned = badges.length > 0 ? 10 : 0;
  return result('badges', 'Badges', earned, {
    good: 'Good — status badges are present.',
    missing: 'No status badges found.',
    suggestion:
      'Add shields.io (or similar) badges near the top for build status, license, version, or coverage.',
  });
}

function scoreInstallation(sections: Section[]): CriterionResult {
  const section = findSection(sections, /install|getting started|setup|quick start/i);
  let earned = 0;
  if (section) {
    earned = hasCodeBlock(section.content) ? 10 : 5;
  }
  return result('installation', 'Installation', earned, {
    good: 'Good — installation steps include a code block.',
    missing: section
      ? 'Installation section exists but has no code block.'
      : 'No installation / setup section found.',
    suggestion:
      'Add an ## Installation (or Getting Started) section with copy-pasteable install commands in a fenced code block.',
  });
}

function scoreUsage(sections: Section[]): CriterionResult {
  const section = findSection(sections, /usage|example|how to use/i);
  let earned = 0;
  if (section) {
    earned = hasCodeBlock(section.content) ? 10 : 5;
  }
  return result('usage', 'Usage / examples', earned, {
    good: 'Good — usage examples include code.',
    missing: section
      ? 'Usage section exists but has no code examples.'
      : 'No usage / examples section found.',
    suggestion:
      'Add a ## Usage or ## Examples section with at least one fenced code block showing how to use the project.',
  });
}

function scoreLicense(markdown: string, sections: Section[]): CriterionResult {
  const hasHeading = Boolean(findSection(sections, /license/i));
  const hasName = LICENSE_NAMES.test(markdown);
  const urls = extractImageUrls(markdown);
  const hasBadge = urls.some((u) => /license/i.test(u) && BADGE_HOSTS.test(u));
  const earned = hasHeading || hasName || hasBadge ? 10 : 0;
  return result('license', 'License', earned, {
    good: 'Good — license information is present.',
    missing: 'No license section, name, or badge found.',
    suggestion: 'Add a ## License section (or a license badge) stating the license, e.g. MIT.',
  });
}

function scoreContributing(sections: Section[]): CriterionResult {
  const section = findSection(sections, /contribut/i);
  const earned = section ? 10 : 0;
  return result('contributing', 'Contributing', earned, {
    good: 'Good — contributing guidelines are linked or described.',
    missing: 'No contributing section found.',
    suggestion:
      'Add a ## Contributing section explaining how others can help (issues, PRs, style guides).',
  });
}

function scoreScreenshots(markdown: string): CriterionResult {
  const urls = extractImageUrls(markdown);
  const screenshots = urls.filter((u) => !BADGE_HOSTS.test(u));
  const earned = screenshots.length > 0 ? 10 : 0;
  return result('screenshots', 'Screenshots', earned, {
    good: 'Good — screenshots or demo images are included.',
    missing: 'No screenshots or demo images found.',
    suggestion:
      'Embed at least one real image (not a badge) showing the UI, CLI output, or a diagram of the project.',
  });
}

function scoreStructure(sections: Section[]): CriterionResult {
  const multiple = sections.length > 1;
  const noSkip = headingLevelsOk(sections);
  let earned = 0;
  if (multiple && noSkip) earned = 10;
  else if (multiple) earned = 5;
  else if (sections.length === 1) earned = 2;

  return result('structure', 'Structure / headings', earned, {
    good: 'Good — headings are well structured without skipped levels.',
    missing: !multiple
      ? 'README has too few headings.'
      : 'Heading levels skip (e.g. H1 jump to H3).',
    suggestion:
      'Use a clear hierarchy (H1 → H2 → H3) without skipping levels, and break content into multiple headed sections.',
  });
}

function scoreLength(markdown: string, sections: Section[]): CriterionResult {
  const words = wordCount(markdown);
  const toc = hasToc(markdown, sections);
  let earned = 0;

  if (words < 50) {
    earned = Math.round((words / 50) * 4); // 0–4
  } else if (words < 150) {
    earned = 4 + Math.round(((words - 50) / 100) * 6); // 4–10
  } else if (words <= 3000) {
    earned = 10;
  } else {
    // Very long
    earned = toc ? 10 : 8;
  }

  return result('length', 'README length', earned, {
    good: 'Good — README length is in a solid range.',
    missing:
      words < 150
        ? 'README is quite short.'
        : 'README is very long without a table of contents.',
    suggestion:
      words < 150
        ? 'Expand key sections (install, usage, examples) so readers have enough context — aim for roughly 150+ words.'
        : 'Add a Table of Contents so readers can navigate a long README.',
  });
}

function scoreToc(markdown: string, sections: Section[]): CriterionResult {
  const words = wordCount(markdown);
  const isLong = words >= LONG_README_WORDS;
  if (!isLong) {
    return result('toc', 'Table of contents', 10, {
      good: 'Good — TOC not needed for a shorter README.',
      missing: '',
      suggestion: '',
    });
  }

  const toc = hasToc(markdown, sections);
  return result('toc', 'Table of contents', toc ? 10 : 0, {
    good: 'Good — table of contents helps navigate a long README.',
    missing: 'Long README is missing a table of contents.',
    suggestion:
      'Add a ## Table of Contents near the top with anchor links to major sections.',
  });
}

export function scoreReadme(markdown: string, sections: Section[]): ScoreResult {
  const results: CriterionResult[] = [
    scoreTitleDescription(markdown, sections),
    scoreBadges(markdown),
    scoreInstallation(sections),
    scoreUsage(sections),
    scoreLicense(markdown, sections),
    scoreContributing(sections),
    scoreScreenshots(markdown),
    scoreStructure(sections),
    scoreLength(markdown, sections),
    scoreToc(markdown, sections),
  ];

  const total = results.reduce((sum, r) => sum + r.earned, 0);
  return { total, results };
}
