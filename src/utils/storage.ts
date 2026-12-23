import type { LayoutConfig, SavedProject, StudioTheme } from '../types/layout';
import { getDefaultConfig } from '../data/templates';

const STORAGE_KEYS = {
  config: 'layoutforge_current_config_v1',
  theme: 'layoutforge_studio_theme_v1',
  projects: 'layoutforge_saved_projects_v1',
};

function safeParse<T>(raw: string | null): T | null {
  if (!raw) return null;
  try {
    return JSON.parse(raw) as T;
  } catch {
    return null;
  }
}

export function loadStudioTheme(): StudioTheme {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.theme);
    return raw === 'light' || raw === 'dark' ? raw : 'dark';
  } catch {
    return 'dark';
  }
}

export function saveStudioTheme(theme: StudioTheme): void {
  try {
    localStorage.setItem(STORAGE_KEYS.theme, theme);
  } catch {
    // Ignore storage quota or privacy-mode errors
  }
}

export function isValidConfig(candidate: unknown): candidate is LayoutConfig {
  if (!candidate || typeof candidate !== 'object') return false;
  const obj = candidate as Partial<LayoutConfig>;
  return Boolean(
    obj.templateId &&
      obj.content &&
      obj.colors &&
      obj.typography &&
      obj.spacing &&
      obj.motion &&
      obj.gradient
  );
}

export function mergeWithDefaults(partial: Partial<LayoutConfig>): LayoutConfig {
  const base = getDefaultConfig(partial.templateId ?? 'landing-page');
  return {
    ...base,
    ...partial,
    content: { ...base.content, ...(partial.content ?? {}) },
    colors: { ...base.colors, ...(partial.colors ?? {}) },
    typography: { ...base.typography, ...(partial.typography ?? {}) },
    spacing: { ...base.spacing, ...(partial.spacing ?? {}) },
    motion: { ...base.motion, ...(partial.motion ?? {}) },
    gradient: { ...base.gradient, ...(partial.gradient ?? {}) },
    blocks: Array.isArray(partial.blocks) ? partial.blocks : [],
  };
}

export function loadCurrentConfig(): LayoutConfig {
  try {
    const parsed = safeParse<Partial<LayoutConfig>>(localStorage.getItem(STORAGE_KEYS.config));
    if (parsed && isValidConfig(parsed)) {
      return mergeWithDefaults(parsed);
    }
  } catch {
    // Fallback to default
  }
  return getDefaultConfig('landing-page');
}

export function saveCurrentConfig(config: LayoutConfig): void {
  try {
    localStorage.setItem(STORAGE_KEYS.config, JSON.stringify(config));
  } catch {
    // Ignore storage failures
  }
}

export function loadSavedProjects(): SavedProject[] {
  try {
    const parsed = safeParse<SavedProject[]>(localStorage.getItem(STORAGE_KEYS.projects));
    if (!Array.isArray(parsed)) return [];
    return parsed
      .filter((item) => item && typeof item.id === 'string' && typeof item.name === 'string' && isValidConfig(item.config))
      .map((item) => ({
        ...item,
        config: mergeWithDefaults(item.config),
      }));
  } catch {
    return [];
  }
}

export function saveSavedProjects(projects: SavedProject[]): void {
  try {
    localStorage.setItem(STORAGE_KEYS.projects, JSON.stringify(projects));
  } catch {
    // Ignore storage failures
  }
}
