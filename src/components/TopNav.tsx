import { FolderKanban, Info, LayoutGrid, Layers, Moon, Sun, Home } from 'lucide-react';
import type { AppView, StudioTheme } from '../types/layout';

interface TopNavProps {
  view: AppView;
  theme: StudioTheme;
  savedCount: number;
  onNavigate: (view: AppView) => void;
  onToggleTheme: () => void;
  onOpenProjects: () => void;
}

export function TopNav({
  view,
  theme,
  savedCount,
  onNavigate,
  onToggleTheme,
  onOpenProjects,
}: TopNavProps) {
  return (
    <header className="top-nav">
      <button
        type="button"
        className="brand-btn"
        onClick={() => onNavigate('studio')}
        aria-label="LayoutForge Home"
      >
        <span className="brand-logo" aria-hidden="true">
          <Layers size={18} />
        </span>
        <span className="brand-text">
          Layout<span>Forge</span>
        </span>
        <span className="brand-tag">HTML / CSS Studio</span>
      </button>

      <nav className="nav-tabs" aria-label="Primary navigation">
        <button
          type="button"
          className={`nav-tab ${view === 'studio' ? 'active' : ''}`}
          onClick={() => onNavigate('studio')}
        >
          <Home size={15} />
          <span>Home</span>
        </button>
        <button
          type="button"
          className={`nav-tab ${view === 'templates' ? 'active' : ''}`}
          onClick={() => onNavigate('templates')}
        >
          <LayoutGrid size={15} />
          <span>Templates</span>
        </button>
        <button
          type="button"
          className={`nav-tab ${view === 'about' ? 'active' : ''}`}
          onClick={() => onNavigate('about')}
        >
          <Info size={15} />
          <span>About</span>
        </button>
      </nav>

      <div className="nav-actions">
        <button
          type="button"
          className="ghost-btn"
          onClick={onOpenProjects}
          title="Save or load projects"
        >
          <FolderKanban size={15} />
          <span className="hide-sm">Projects</span>
          {savedCount > 0 && <span className="count-pill">{savedCount}</span>}
        </button>

        <button
          type="button"
          className="icon-btn"
          onClick={onToggleTheme}
          title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
          aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
        >
          {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
        </button>
      </div>
    </header>
  );
}
