import type { Section } from '../types';

/**
 * Split raw markdown into sections on ATX headings (# … ######).
 */
export function parseSections(markdown: string): Section[] {
  const lines = markdown.split(/\r?\n/);
  const sections: Section[] = [];
  let current: Section | null = null;
  const contentLines: string[] = [];

  const flush = () => {
    if (!current) return;
    current.content = contentLines.join('\n').trim();
    sections.push(current);
    contentLines.length = 0;
  };

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const headingMatch = /^(#{1,6})\s+(.+?)\s*$/.exec(line);
    if (headingMatch) {
      flush();
      current = {
        level: headingMatch[1].length,
        title: headingMatch[2].replace(/#+\s*$/, '').trim(),
        content: '',
        startLine: i + 1,
      };
      continue;
    }

    if (current) {
      contentLines.push(line);
    } else {
      // Preamble before first heading — treat as synthetic level-0 section if needed
      // Criteria that need H1 look at first heading; preamble is ignored as a section.
    }
  }

  flush();
  return sections;
}
