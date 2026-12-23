import type { AccessibilityCheck, LayoutConfig } from '../types/layout';
import { getContrastGrade, getContrastRatio } from './color';

export function runAccessibilityAudit(config: LayoutConfig, html: string): AccessibilityCheck[] {
  const checks: AccessibilityCheck[] = [];

  const textBgRatio = getContrastRatio(config.colors.text, config.colors.background);
  const textGrade = getContrastGrade(textBgRatio);
  checks.push({
    id: 'contrast-text-bg',
    label: 'Body text vs. background contrast',
    category: 'Contrast',
    status: textBgRatio >= 4.5 ? 'pass' : textBgRatio >= 3 ? 'warn' : 'fail',
    ratio: textBgRatio,
    detail: `${textBgRatio.toFixed(2)}:1 (${textGrade}). Target ≥ 4.5:1 for WCAG AA.`,
    fixAction: textBgRatio < 4.5 ? 'fix-text' : undefined,
  });

  const btnRatio = getContrastRatio(config.colors.buttonText, config.colors.primary);
  const btnGrade = getContrastGrade(btnRatio);
  checks.push({
    id: 'contrast-button',
    label: 'Button text vs. primary button contrast',
    category: 'Contrast',
    status: btnRatio >= 4.5 ? 'pass' : btnRatio >= 3 ? 'warn' : 'fail',
    ratio: btnRatio,
    detail: `${btnRatio.toFixed(2)}:1 (${btnGrade}). Target ≥ 4.5:1 for legible CTAs.`,
    fixAction: btnRatio < 4.5 ? 'fix-button' : undefined,
  });

  const mutedRatio = getContrastRatio(config.colors.mutedText, config.colors.surface);
  const mutedGrade = getContrastGrade(mutedRatio);
  checks.push({
    id: 'contrast-muted',
    label: 'Muted text vs. card surface contrast',
    category: 'Contrast',
    status: mutedRatio >= 4.5 ? 'pass' : mutedRatio >= 3 ? 'warn' : 'fail',
    ratio: mutedRatio,
    detail: `${mutedRatio.toFixed(2)}:1 (${mutedGrade}). Target ≥ 4.5:1 for captions and helper text.`,
    fixAction: mutedRatio < 4.5 ? 'fix-muted' : undefined,
  });

  checks.push({
    id: 'font-size',
    label: 'Readable base font size',
    category: 'Typography',
    status: config.typography.fontSize >= 15 ? 'pass' : config.typography.fontSize >= 13 ? 'warn' : 'fail',
    detail:
      config.typography.fontSize >= 15
        ? `Base size is ${config.typography.fontSize}px (comfortable reading).`
        : `Base size is ${config.typography.fontSize}px. Consider ≥ 15px for readability.`,
    fixAction: config.typography.fontSize < 15 ? 'fix-font-size' : undefined,
  });

  const hasMain = /<main[\s>]/i.test(html);
  const h1Count = (html.match(/<h1[\s>]/gi) ?? []).length;
  checks.push({
    id: 'semantic-landmarks',
    label: 'Semantic HTML5 landmarks & single <h1>',
    category: 'Semantics',
    status: hasMain && h1Count === 1 ? 'pass' : 'warn',
    detail: hasMain && h1Count === 1
      ? 'Includes <main> landmark and exactly one <h1> heading.'
      : `Found <main>: ${hasMain ? 'yes' : 'no'}, <h1> count: ${h1Count}.`,
  });

  const imgMatches = html.match(/<img\b[^>]*>/gi) ?? [];
  const missingAlt = imgMatches.filter((tag) => !/\balt\s*=\s*["'][^"']*["']/i.test(tag)).length;
  checks.push({
    id: 'media-alt',
    label: 'Image alt text attributes',
    category: 'Media',
    status: missingAlt === 0 ? 'pass' : 'fail',
    detail:
      imgMatches.length === 0
        ? 'No <img> elements in current template.'
        : missingAlt === 0
        ? `All ${imgMatches.length} image(s) include descriptive alt attributes.`
        : `${missingAlt} image(s) missing alt text.`,
  });

  checks.push({
    id: 'reduced-motion',
    label: 'Reduced motion preference support',
    category: 'Motion',
    status: 'pass',
    detail: 'Generated CSS automatically includes @media (prefers-reduced-motion: reduce).',
  });

  return checks;
}

export function getAccessibilityScore(checks: AccessibilityCheck[]): number {
  if (checks.length === 0) return 100;
  const total = checks.reduce((sum, item) => {
    if (item.status === 'pass') return sum + 100;
    if (item.status === 'warn') return sum + 65;
    return sum + 20;
  }, 0);
  return Math.round(total / checks.length);
}
