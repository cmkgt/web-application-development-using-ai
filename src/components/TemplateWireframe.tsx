import type { TemplateId } from '../types/layout';

interface Props {
  id: TemplateId;
  active?: boolean;
}

export function TemplateWireframe({ id, active }: Props) {
  const accent = active ? 'var(--accent)' : 'var(--wire-accent)';
  const block = 'var(--wire-block)';
  const muted = 'var(--wire-muted)';

  switch (id) {
    case 'single-column':
      return (
        <svg viewBox="0 0 120 72" className="wireframe-svg" aria-hidden="true">
          <rect x="4" y="4" width="112" height="10" rx="2" fill={muted} />
          <rect x="24" y="20" width="72" height="9" rx="2" fill={accent} />
          <rect x="24" y="33" width="72" height="22" rx="2" fill={block} />
          <rect x="4" y="60" width="112" height="8" rx="2" fill={muted} />
        </svg>
      );
    case 'two-column':
      return (
        <svg viewBox="0 0 120 72" className="wireframe-svg" aria-hidden="true">
          <rect x="4" y="4" width="112" height="10" rx="2" fill={muted} />
          <rect x="4" y="18" width="72" height="38" rx="2" fill={block} />
          <rect x="80" y="18" width="36" height="38" rx="2" fill={accent} opacity="0.7" />
          <rect x="4" y="60" width="112" height="8" rx="2" fill={muted} />
        </svg>
      );
    case 'three-column':
      return (
        <svg viewBox="0 0 120 72" className="wireframe-svg" aria-hidden="true">
          <rect x="4" y="4" width="112" height="10" rx="2" fill={muted} />
          <rect x="4" y="20" width="34" height="36" rx="2" fill={block} />
          <rect x="43" y="20" width="34" height="36" rx="2" fill={accent} opacity="0.75" />
          <rect x="82" y="20" width="34" height="36" rx="2" fill={block} />
          <rect x="4" y="60" width="112" height="8" rx="2" fill={muted} />
        </svg>
      );
    case 'navbar-cards':
      return (
        <svg viewBox="0 0 120 72" className="wireframe-svg" aria-hidden="true">
          <rect x="4" y="4" width="112" height="11" rx="2" fill={accent} />
          <rect x="4" y="20" width="34" height="22" rx="2" fill={block} />
          <rect x="43" y="20" width="34" height="22" rx="2" fill={block} />
          <rect x="82" y="20" width="34" height="22" rx="2" fill={block} />
          <rect x="4" y="46" width="34" height="22" rx="2" fill={block} />
          <rect x="43" y="46" width="34" height="22" rx="2" fill={block} />
          <rect x="82" y="46" width="34" height="22" rx="2" fill={block} />
        </svg>
      );
    case 'sidebar-content':
      return (
        <svg viewBox="0 0 120 72" className="wireframe-svg" aria-hidden="true">
          <rect x="4" y="4" width="112" height="10" rx="2" fill={muted} />
          <rect x="4" y="18" width="28" height="50" rx="2" fill={accent} opacity="0.75" />
          <rect x="36" y="18" width="80" height="22" rx="2" fill={block} />
          <rect x="36" y="44" width="38" height="24" rx="2" fill={block} />
          <rect x="78" y="44" width="38" height="24" rx="2" fill={block} />
        </svg>
      );
    case 'header-content-footer':
      return (
        <svg viewBox="0 0 120 72" className="wireframe-svg" aria-hidden="true">
          <rect x="4" y="4" width="112" height="12" rx="2" fill={accent} />
          <rect x="12" y="22" width="96" height="30" rx="2" fill={block} />
          <rect x="4" y="57" width="112" height="11" rx="2" fill={muted} />
        </svg>
      );
    case 'landing-page':
      return (
        <svg viewBox="0 0 120 72" className="wireframe-svg" aria-hidden="true">
          <rect x="4" y="4" width="112" height="8" rx="2" fill={muted} />
          <rect x="4" y="15" width="112" height="24" rx="2" fill={accent} />
          <rect x="4" y="43" width="34" height="16" rx="2" fill={block} />
          <rect x="43" y="43" width="34" height="16" rx="2" fill={block} />
          <rect x="82" y="43" width="34" height="16" rx="2" fill={block} />
          <rect x="4" y="62" width="112" height="6" rx="2" fill={muted} />
        </svg>
      );
    case 'image-gallery':
      return (
        <svg viewBox="0 0 120 72" className="wireframe-svg" aria-hidden="true">
          <rect x="4" y="4" width="112" height="8" rx="2" fill={muted} />
          <rect x="4" y="16" width="34" height="24" rx="2" fill={accent} opacity="0.8" />
          <rect x="43" y="16" width="34" height="24" rx="2" fill={block} />
          <rect x="82" y="16" width="34" height="24" rx="2" fill={accent} opacity="0.55" />
          <rect x="4" y="44" width="34" height="24" rx="2" fill={block} />
          <rect x="43" y="44" width="34" height="24" rx="2" fill={accent} opacity="0.7" />
          <rect x="82" y="44" width="34" height="24" rx="2" fill={block} />
        </svg>
      );
    case 'dashboard':
      return (
        <svg viewBox="0 0 120 72" className="wireframe-svg" aria-hidden="true">
          <rect x="4" y="4" width="24" height="64" rx="2" fill={muted} />
          <rect x="32" y="4" width="19" height="16" rx="2" fill={accent} />
          <rect x="55" y="4" width="19" height="16" rx="2" fill={block} />
          <rect x="78" y="4" width="19" height="16" rx="2" fill={block} />
          <rect x="101" y="4" width="15" height="16" rx="2" fill={block} />
          <rect x="32" y="24" width="42" height="44" rx="2" fill={block} />
          <rect x="78" y="24" width="38" height="44" rx="2" fill={accent} opacity="0.45" />
        </svg>
      );
    case 'portfolio':
      return (
        <svg viewBox="0 0 120 72" className="wireframe-svg" aria-hidden="true">
          <rect x="4" y="4" width="112" height="20" rx="2" fill={accent} />
          <rect x="4" y="28" width="34" height="24" rx="2" fill={block} />
          <rect x="43" y="28" width="34" height="24" rx="2" fill={block} />
          <rect x="82" y="28" width="34" height="24" rx="2" fill={block} />
          <rect x="4" y="56" width="112" height="12" rx="2" fill={muted} />
        </svg>
      );
  }
}
