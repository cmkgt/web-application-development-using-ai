export type TemplateId =
  | 'single-column'
  | 'two-column'
  | 'three-column'
  | 'navbar-cards'
  | 'sidebar-content'
  | 'header-content-footer'
  | 'landing-page'
  | 'image-gallery'
  | 'dashboard'
  | 'portfolio';

export type DeviceMode = 'desktop' | 'tablet' | 'mobile';
export type StudioTheme = 'dark' | 'light';
export type AppView = 'studio' | 'templates' | 'about';
export type CodeTab = 'html' | 'css' | 'combined';
export type InspectorTab = 'layout' | 'colors' | 'type' | 'smart';

export type BlockType =
  | 'hero'
  | 'features'
  | 'stats'
  | 'testimonial'
  | 'cta'
  | 'newsletter'
  | 'contact';

export interface CustomBlock {
  id: string;
  type: BlockType;
  title: string;
  subtitle: string;
  buttonText: string;
  enabled: boolean;
}

export type HoverEffect = 'none' | 'lift' | 'glow' | 'scale' | 'border-accent';
export type EntranceAnimation = 'none' | 'fade-in' | 'slide-up' | 'zoom-subtle';
export type ShadowLevel = 'none' | 'soft' | 'medium' | 'strong';
export type GradientType = 'linear' | 'radial';
export type GradientTarget = 'none' | 'hero' | 'button' | 'background';

export interface GradientConfig {
  enabled: boolean;
  type: GradientType;
  angle: number;
  startColor: string;
  endColor: string;
  target: GradientTarget;
}

export interface ColorsConfig {
  background: string;
  surface: string;
  text: string;
  mutedText: string;
  primary: string;
  buttonText: string;
  border: string;
}

export interface TypographyConfig {
  fontFamily: string;
  fontSize: number;
  lineHeight: number;
  headingWeight: number;
}

export interface SpacingConfig {
  containerMargin: number;
  sectionPadding: number;
  cardPadding: number;
  gap: number;
  borderRadius: number;
  maxWidth: number;
  shadow: ShadowLevel;
}

export interface MotionConfig {
  hoverEffect: HoverEffect;
  entranceAnimation: EntranceAnimation;
  durationMs: number;
}

export interface ContentConfig {
  brandName: string;
  pageTitle: string;
  tagline: string;
  ctaLabel: string;
  footerText: string;
}

export interface LayoutConfig {
  templateId: TemplateId;
  content: ContentConfig;
  colors: ColorsConfig;
  typography: TypographyConfig;
  spacing: SpacingConfig;
  motion: MotionConfig;
  gradient: GradientConfig;
  showNavbar: boolean;
  showFooter: boolean;
  columnsCount: 2 | 3 | 4;
  blocks: CustomBlock[];
}

export interface TemplateMeta {
  id: TemplateId;
  name: string;
  shortName: string;
  category: 'Core' | 'Marketing' | 'App' | 'Creative';
  description: string;
  uses: string;
  defaultColumns: 2 | 3 | 4;
  highlights: string[];
}

export interface ColorPalette {
  id: string;
  name: string;
  colors: ColorsConfig;
  gradientStart: string;
  gradientEnd: string;
}

export interface FontOption {
  label: string;
  value: string;
  category: 'Sans' | 'Serif' | 'Display' | 'Mono';
}

export interface SavedProject {
  id: string;
  name: string;
  updatedAt: string;
  config: LayoutConfig;
}

export interface AccessibilityCheck {
  id: string;
  label: string;
  category: 'Contrast' | 'Typography' | 'Semantics' | 'Media' | 'Motion';
  status: 'pass' | 'warn' | 'fail';
  detail: string;
  ratio?: number;
  fixAction?: 'fix-text' | 'fix-button' | 'fix-muted' | 'fix-font-size';
}

export interface AISuggestion {
  id: string;
  title: string;
  reason: string;
  confidence: number;
  patch: Partial<LayoutConfig>;
}
