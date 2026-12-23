import type { AISuggestion, LayoutConfig } from '../types/layout';
import { COLOR_PALETTES, FONT_OPTIONS } from '../data/templates';

export type ProjectGoal = 'saas' | 'portfolio' | 'blog' | 'analytics' | 'gallery' | 'college';

export const GOAL_OPTIONS: { id: ProjectGoal; label: string; hint: string }[] = [
  { id: 'saas', label: 'SaaS / Startup', hint: 'Hero + features + CTA conversion flow' },
  { id: 'portfolio', label: 'Developer Portfolio', hint: 'Projects showcase + skills + bio' },
  { id: 'blog', label: 'Blog / Article', hint: 'Focused editorial reading comfort' },
  { id: 'analytics', label: 'Admin Dashboard', hint: 'Sidebar + KPIs + chart + table' },
  { id: 'gallery', label: 'Photo / Art Gallery', hint: 'Visual aspect-locked grid showcase' },
  { id: 'college', label: 'College Mini Project', hint: 'Clean navbar + semantic card grid' },
];

export function generateAISuggestions(goal: ProjectGoal, preferDark: boolean): AISuggestion[] {
  const palette = preferDark ? COLOR_PALETTES[1] : COLOR_PALETTES[0];
  const emerald = COLOR_PALETTES[2];
  const tealDark = COLOR_PALETTES[4];
  const rose = COLOR_PALETTES[5];
  const sunset = COLOR_PALETTES[3];

  const baseSuggestions: Record<ProjectGoal, AISuggestion[]> = {
    saas: [
      {
        id: 'saas-conversion',
        title: 'High-Impact Launch Landing',
        reason: 'Pairs a gradient hero with a 3-column feature grid and closing CTA banner for clear conversion flow.',
        confidence: 96,
        patch: {
          templateId: 'landing-page',
          columnsCount: 3,
          colors: preferDark ? tealDark.colors : palette.colors,
          typography: { fontFamily: FONT_OPTIONS[2].value, fontSize: 16, lineHeight: 1.6, headingWeight: 700 },
          gradient: { enabled: true, type: 'linear', angle: 135, startColor: preferDark ? '#14b8a6' : '#2563eb', endColor: preferDark ? '#3b82f6' : '#06b6d4', target: 'hero' },
          motion: { hoverEffect: 'lift', entranceAnimation: 'slide-up', durationMs: 260 },
        } as Partial<LayoutConfig>,
      },
      {
        id: 'saas-catalog',
        title: 'Clean Pricing & Feature Cards',
        reason: 'Equal-height three-column cards let visitors scan plans and value props side-by-side effortlessly.',
        confidence: 88,
        patch: {
          templateId: 'three-column',
          columnsCount: 3,
          colors: emerald.colors,
          typography: { fontFamily: FONT_OPTIONS[0].value, fontSize: 16, lineHeight: 1.6, headingWeight: 700 },
          gradient: { enabled: false, type: 'linear', angle: 135, startColor: '#059669', endColor: '#0ea5e9', target: 'none' },
          motion: { hoverEffect: 'border-accent', entranceAnimation: 'fade-in', durationMs: 220 },
        } as Partial<LayoutConfig>,
      },
    ],
    portfolio: [
      {
        id: 'port-modern',
        title: 'Developer Showcase',
        reason: 'Highlights your name, featured builds, and core tech stack with crisp geometric typography.',
        confidence: 97,
        patch: {
          templateId: 'portfolio',
          columnsCount: 3,
          colors: preferDark ? COLOR_PALETTES[1].colors : tealDark.colors,
          typography: { fontFamily: FONT_OPTIONS[2].value, fontSize: 16, lineHeight: 1.65, headingWeight: 700 },
          gradient: { enabled: true, type: 'linear', angle: 135, startColor: '#6366f1', endColor: '#ec4899', target: 'hero' },
          motion: { hoverEffect: 'lift', entranceAnimation: 'slide-up', durationMs: 280 },
        } as Partial<LayoutConfig>,
      },
      {
        id: 'port-editorial',
        title: 'Minimal Creative Resume',
        reason: 'Two-column layout puts experience front and center beside a scannable quick-summary sidebar.',
        confidence: 86,
        patch: {
          templateId: 'two-column',
          colors: rose.colors,
          typography: { fontFamily: FONT_OPTIONS[3].value, fontSize: 16, lineHeight: 1.7, headingWeight: 700 },
          motion: { hoverEffect: 'scale', entranceAnimation: 'fade-in', durationMs: 260 },
        } as Partial<LayoutConfig>,
      },
    ],
    blog: [
      {
        id: 'blog-focus',
        title: 'Focused Serif Reader',
        reason: 'Single-column layout with generous line height and classic serif font maximizes reading comfort.',
        confidence: 95,
        patch: {
          templateId: 'single-column',
          colors: preferDark ? COLOR_PALETTES[1].colors : sunset.colors,
          typography: { fontFamily: FONT_OPTIONS[4].value, fontSize: 17, lineHeight: 1.75, headingWeight: 700 },
          gradient: { enabled: false, type: 'linear', angle: 135, startColor: '#d97706', endColor: '#ef4444', target: 'none' },
          motion: { hoverEffect: 'none', entranceAnimation: 'fade-in', durationMs: 240 },
        } as Partial<LayoutConfig>,
      },
      {
        id: 'blog-docs',
        title: 'Article + Companion Panel',
        reason: 'Two-column grid balances long-form text with quick reference notes and links.',
        confidence: 89,
        patch: {
          templateId: 'two-column',
          colors: COLOR_PALETTES[0].colors,
          typography: { fontFamily: FONT_OPTIONS[0].value, fontSize: 16, lineHeight: 1.65, headingWeight: 700 },
        } as Partial<LayoutConfig>,
      },
    ],
    analytics: [
      {
        id: 'dash-pro',
        title: 'KPI Telemetry Dashboard',
        reason: 'Four KPI cards, CSS bar chart, and recent activity table give instant operational clarity.',
        confidence: 98,
        patch: {
          templateId: 'dashboard',
          columnsCount: 4,
          colors: preferDark ? COLOR_PALETTES[4].colors : COLOR_PALETTES[0].colors,
          typography: { fontFamily: FONT_OPTIONS[0].value, fontSize: 15, lineHeight: 1.5, headingWeight: 700 },
          motion: { hoverEffect: 'border-accent', entranceAnimation: 'fade-in', durationMs: 200 },
        } as Partial<LayoutConfig>,
      },
      {
        id: 'dash-sidebar',
        title: 'Admin Sidebar Workspace',
        reason: 'Clean documentation-style navigation sidebar suited for multi-page tools and trackers.',
        confidence: 87,
        patch: {
          templateId: 'sidebar-content',
          colors: preferDark ? COLOR_PALETTES[1].colors : emerald.colors,
        } as Partial<LayoutConfig>,
      },
    ],
    gallery: [
      {
        id: 'gal-grid',
        title: 'Cinematic Visual Showcase',
        reason: 'Aspect-locked responsive tiles with subtle hover zoom keep photography and design work sharp.',
        confidence: 97,
        patch: {
          templateId: 'image-gallery',
          columnsCount: 3,
          colors: preferDark ? COLOR_PALETTES[1].colors : rose.colors,
          typography: { fontFamily: FONT_OPTIONS[1].value, fontSize: 16, lineHeight: 1.55, headingWeight: 700 },
          motion: { hoverEffect: 'scale', entranceAnimation: 'zoom-subtle', durationMs: 280 },
        } as Partial<LayoutConfig>,
      },
      {
        id: 'gal-cards',
        title: 'Compact 4-Column Lookbook',
        reason: 'Fits more visual collections above the fold on wide desktop monitors.',
        confidence: 85,
        patch: {
          templateId: 'image-gallery',
          columnsCount: 4,
          colors: COLOR_PALETTES[0].colors,
        } as Partial<LayoutConfig>,
      },
    ],
    college: [
      {
        id: 'college-demo',
        title: 'Classic Demo-Ready Cards',
        reason: 'Demonstrates Flexbox navbar, CSS Grid cards, responsive breakpoints, and clean semantic HTML.',
        confidence: 96,
        patch: {
          templateId: 'navbar-cards',
          columnsCount: 3,
          colors: COLOR_PALETTES[0].colors,
          typography: { fontFamily: FONT_OPTIONS[0].value, fontSize: 16, lineHeight: 1.6, headingWeight: 700 },
          motion: { hoverEffect: 'lift', entranceAnimation: 'slide-up', durationMs: 240 },
        } as Partial<LayoutConfig>,
      },
      {
        id: 'college-shell',
        title: 'Header + Content + Footer Shell',
        reason: 'Crystal-clear textbook architecture perfect for explaining sticky footers and semantic tags.',
        confidence: 91,
        patch: {
          templateId: 'header-content-footer',
          colors: emerald.colors,
          typography: { fontFamily: FONT_OPTIONS[1].value, fontSize: 16, lineHeight: 1.6, headingWeight: 700 },
        } as Partial<LayoutConfig>,
      },
    ],
  };

  return baseSuggestions[goal];
}
