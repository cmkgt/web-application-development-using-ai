import type {
  BlockType,
  ColorPalette,
  CustomBlock,
  FontOption,
  LayoutConfig,
  TemplateId,
  TemplateMeta,
} from '../types/layout';

export const TEMPLATES: TemplateMeta[] = [
  {
    id: 'single-column',
    name: 'Single-column layout',
    shortName: 'Single Column',
    category: 'Core',
    description: 'Focused editorial reading flow with a centered content container and crisp hierarchy.',
    uses: 'Blogs, docs, essays, announcements',
    defaultColumns: 2,
    highlights: ['Readable measure', 'Centered container', 'Semantic article flow'],
  },
  {
    id: 'two-column',
    name: 'Two-column layout',
    shortName: 'Two Column',
    category: 'Core',
    description: 'Balanced asymmetric grid pairing a primary content column with a companion panel.',
    uses: 'Feature articles, guides, about pages',
    defaultColumns: 2,
    highlights: ['CSS Grid 2:1', 'Stacks on mobile', 'Sticky companion card'],
  },
  {
    id: 'three-column',
    name: 'Three-column layout',
    shortName: 'Three Column',
    category: 'Core',
    description: 'Classic three-column equal grid showcasing highlights, services, or structured content.',
    uses: 'Services, pricing tiers, comparisons',
    defaultColumns: 3,
    highlights: ['Equal-height columns', 'Responsive collapse', 'Clean spacing'],
  },
  {
    id: 'navbar-cards',
    name: 'Navbar + Cards',
    shortName: 'Navbar + Cards',
    category: 'Marketing',
    description: 'Sticky top navigation bar above an auto-fitting responsive card grid.',
    uses: 'Product catalogs, course lists, directories',
    defaultColumns: 3,
    highlights: ['Flexbox navbar', 'Auto-fit CSS Grid', 'Interactive cards'],
  },
  {
    id: 'sidebar-content',
    name: 'Sidebar + Content',
    shortName: 'Sidebar + Main',
    category: 'App',
    description: 'Fixed-width navigation sidebar paired with a scrollable main workspace area.',
    uses: 'Documentation, admin tools, knowledge bases',
    defaultColumns: 2,
    highlights: ['Two-region grid', 'Quick nav links', 'Mobile drawer-ready flow'],
  },
  {
    id: 'header-content-footer',
    name: 'Header + Content + Footer',
    shortName: 'Header / Footer',
    category: 'Core',
    description: 'Full-height semantic page skeleton using Flexbox sticky footer architecture.',
    uses: 'Starter sites, college projects, micro-sites',
    defaultColumns: 2,
    highlights: ['Sticky footer', 'Full viewport height', 'Clear landmarks'],
  },
  {
    id: 'landing-page',
    name: 'Landing page',
    shortName: 'Landing Page',
    category: 'Marketing',
    description: 'High-impact hero section with CTAs, social proof stats, feature grid, and closing banner.',
    uses: 'Startups, SaaS products, events',
    defaultColumns: 3,
    highlights: ['Bold hero', 'Conversion CTAs', 'Gradient support'],
  },
  {
    id: 'image-gallery',
    name: 'Image gallery',
    shortName: 'Image Gallery',
    category: 'Creative',
    description: 'Responsive visual showcase grid with aspect-locked artwork tiles and hover captions.',
    uses: 'Photography, design feeds, lookbooks',
    defaultColumns: 3,
    highlights: ['Aspect-ratio frames', 'Inline SVG artworks', 'Hover zoom captions'],
  },
  {
    id: 'dashboard',
    name: 'Dashboard',
    shortName: 'Dashboard',
    category: 'App',
    description: 'Compact app layout with sidebar, KPI stat cards, CSS bar chart, and activity table.',
    uses: 'Analytics apps, trackers, student portals',
    defaultColumns: 4,
    highlights: ['KPI metric cards', 'Pure CSS chart', 'Structured data table'],
  },
  {
    id: 'portfolio',
    name: 'Portfolio',
    shortName: 'Portfolio',
    category: 'Creative',
    description: 'Personal developer or designer showcase with bio hero, selected works, and contact section.',
    uses: 'Resumes, developer sites, student portfolios',
    defaultColumns: 3,
    highlights: ['Project cards', 'Skill tags', 'Contact band'],
  },
];

export const COLOR_PALETTES: ColorPalette[] = [
  {
    id: 'ocean-slate',
    name: 'Ocean Slate',
    colors: {
      background: '#f8fafc',
      surface: '#ffffff',
      text: '#0f172a',
      mutedText: '#475569',
      primary: '#2563eb',
      buttonText: '#ffffff',
      border: '#e2e8f0',
    },
    gradientStart: '#2563eb',
    gradientEnd: '#06b6d4',
  },
  {
    id: 'midnight-indigo',
    name: 'Midnight Indigo',
    colors: {
      background: '#0b1120',
      surface: '#111827',
      text: '#f1f5f9',
      mutedText: '#94a3b8',
      primary: '#6366f1',
      buttonText: '#ffffff',
      border: '#1e293b',
    },
    gradientStart: '#6366f1',
    gradientEnd: '#ec4899',
  },
  {
    id: 'emerald-clean',
    name: 'Emerald Clean',
    colors: {
      background: '#f0fdf4',
      surface: '#ffffff',
      text: '#052e16',
      mutedText: '#3f6212',
      primary: '#059669',
      buttonText: '#ffffff',
      border: '#bbf7d0',
    },
    gradientStart: '#059669',
    gradientEnd: '#0ea5e9',
  },
  {
    id: 'sunset-amber',
    name: 'Sunset Amber',
    colors: {
      background: '#fffbeb',
      surface: '#ffffff',
      text: '#1c1917',
      mutedText: '#57534e',
      primary: '#d97706',
      buttonText: '#ffffff',
      border: '#fde68a',
    },
    gradientStart: '#f59e0b',
    gradientEnd: '#ef4444',
  },
  {
    id: 'charcoal-teal',
    name: 'Charcoal Teal',
    colors: {
      background: '#0f172a',
      surface: '#1e293b',
      text: '#f8fafc',
      mutedText: '#cbd5e1',
      primary: '#14b8a6',
      buttonText: '#042f2e',
      border: '#334155',
    },
    gradientStart: '#14b8a6',
    gradientEnd: '#3b82f6',
  },
  {
    id: 'rose-editorial',
    name: 'Rose Editorial',
    colors: {
      background: '#fff1f2',
      surface: '#ffffff',
      text: '#1f2937',
      mutedText: '#6b7280',
      primary: '#e11d48',
      buttonText: '#ffffff',
      border: '#fecdd3',
    },
    gradientStart: '#e11d48',
    gradientEnd: '#8b5cf6',
  },
];

export const FONT_OPTIONS: FontOption[] = [
  { label: 'Inter (Modern Sans)', value: "'Inter', system-ui, -apple-system, sans-serif", category: 'Sans' },
  { label: 'Poppins (Geometric)', value: "'Poppins', system-ui, sans-serif", category: 'Sans' },
  { label: 'Space Grotesk (Tech)', value: "'Space Grotesk', system-ui, sans-serif", category: 'Display' },
  { label: 'Playfair Display (Serif)', value: "'Playfair Display', Georgia, serif", category: 'Serif' },
  { label: 'Georgia (Classic Serif)', value: "Georgia, 'Times New Roman', serif", category: 'Serif' },
  { label: 'System UI (Native)', value: "system-ui, -apple-system, 'Segoe UI', sans-serif", category: 'Sans' },
  { label: 'JetBrains Mono (Code)', value: "'JetBrains Mono', ui-monospace, monospace", category: 'Mono' },
];

export const GRADIENT_PRESETS = [
  { label: 'Indigo → Cyan', start: '#4f46e5', end: '#06b6d4', angle: 135 },
  { label: 'Sunset Glow', start: '#f97316', end: '#ec4899', angle: 120 },
  { label: 'Emerald Sea', start: '#059669', end: '#0ea5e9', angle: 135 },
  { label: 'Deep Space', start: '#0f172a', end: '#312e81', angle: 160 },
  { label: 'Royal Violet', start: '#7c3aed', end: '#2563eb', angle: 135 },
];

export const BLOCK_CATALOG: Record<BlockType, { label: string; title: string; subtitle: string; buttonText: string }> = {
  hero: {
    label: 'Extra Hero',
    title: 'Ship faster with clean code',
    subtitle: 'Modular HTML5 and CSS3 blocks crafted with semantic structure and responsive grids.',
    buttonText: 'Explore Features',
  },
  features: {
    label: 'Feature Grid',
    title: 'Built for speed and clarity',
    subtitle: 'Reusable Flexbox and CSS Grid utilities keep every screen consistent across devices.',
    buttonText: 'Learn More',
  },
  stats: {
    label: 'Stats Row',
    title: 'Trusted by makers worldwide',
    subtitle: 'Real outcomes measured across modern frontend workflows.',
    buttonText: 'View Report',
  },
  testimonial: {
    label: 'Testimonial',
    title: '"This cut our prototyping time in half."',
    subtitle: '— Priya Nair, Frontend Engineering Student',
    buttonText: 'Read Story',
  },
  cta: {
    label: 'CTA Banner',
    title: 'Ready to launch your next project?',
    subtitle: 'Export clean, dependency-free HTML and CSS files in a single click.',
    buttonText: 'Get Started Free',
  },
  newsletter: {
    label: 'Newsletter',
    title: 'Stay in the loop',
    subtitle: 'Get monthly layout tips, CSS Grid tricks, and accessibility checklists.',
    buttonText: 'Subscribe',
  },
  contact: {
    label: 'Contact Card',
    title: 'Have a question or idea?',
    subtitle: 'Reach out anytime — semantic, accessible form markup ready to hook up.',
    buttonText: 'Send Message',
  },
};

export function createBlock(type: BlockType): CustomBlock {
  const preset = BLOCK_CATALOG[type];
  return {
    id: `${type}-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    type,
    title: preset.title,
    subtitle: preset.subtitle,
    buttonText: preset.buttonText,
    enabled: true,
  };
}

export function getDefaultConfig(templateId: TemplateId = 'landing-page'): LayoutConfig {
  const meta = TEMPLATES.find((t) => t.id === templateId) ?? TEMPLATES[6];
  return {
    templateId,
    content: {
      brandName: 'LayoutForge',
      pageTitle: 'Build beautiful, responsive web layouts effortlessly',
      tagline: 'Choose a template, customize colors, typography, and spacing, then export clean semantic HTML5 and CSS3 code.',
      ctaLabel: 'Get Started',
      footerText: '© 2026 LayoutForge Demo. Built with semantic HTML5 & CSS3.',
    },
    colors: { ...COLOR_PALETTES[0].colors },
    typography: {
      fontFamily: FONT_OPTIONS[0].value,
      fontSize: 16,
      lineHeight: 1.6,
      headingWeight: 700,
    },
    spacing: {
      containerMargin: 16,
      sectionPadding: 40,
      cardPadding: 24,
      gap: 20,
      borderRadius: 12,
      maxWidth: 1160,
      shadow: 'soft',
    },
    motion: {
      hoverEffect: 'lift',
      entranceAnimation: 'fade-in',
      durationMs: 260,
    },
    gradient: {
      enabled: true,
      type: 'linear',
      angle: 135,
      startColor: '#2563eb',
      endColor: '#06b6d4',
      target: 'hero',
    },
    showNavbar: true,
    showFooter: true,
    columnsCount: meta.defaultColumns,
    blocks: [],
  };
}

export function getTemplateMeta(templateId: TemplateId): TemplateMeta {
  return TEMPLATES.find((t) => t.id === templateId) ?? TEMPLATES[0];
}
