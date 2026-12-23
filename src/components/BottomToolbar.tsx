import {
  Archive,
  Check,
  Copy,
  Download,
  Redo2,
  RotateCcw,
  Save,
  Undo2,
} from 'lucide-react';

interface BottomToolbarProps {
  canUndo: boolean;
  canRedo: boolean;
  copiedKey: string | null;
  a11yScore: number;
  isExportingZip: boolean;
  onUndo: () => void;
  onRedo: () => void;
  onCopyHtml: () => void;
  onCopyCss: () => void;
  onDownloadHtml: () => void;
  onDownloadCss: () => void;
  onExportZip: () => void;
  onSaveProject: () => void;
  onReset: () => void;
}

export function BottomToolbar({
  canUndo,
  canRedo,
  copiedKey,
  a11yScore,
  isExportingZip,
  onUndo,
  onRedo,
  onCopyHtml,
  onCopyCss,
  onDownloadHtml,
  onDownloadCss,
  onExportZip,
  onSaveProject,
  onReset,
}: BottomToolbarProps) {
  return (
    <footer className="bottom-toolbar" aria-label="Export and history actions">
      <div className="toolbar-group">
        <button
          type="button"
          className="tb-btn"
          onClick={onUndo}
          disabled={!canUndo}
          title="Undo (Ctrl+Z)"
        >
          <Undo2 size={15} />
          <span className="hide-md">Undo</span>
        </button>
        <button
          type="button"
          className="tb-btn"
          onClick={onRedo}
          disabled={!canRedo}
          title="Redo (Ctrl+Y)"
        >
          <Redo2 size={15} />
          <span className="hide-md">Redo</span>
        </button>
        <span className={`a11y-pill ${a11yScore >= 90 ? 'good' : a11yScore >= 70 ? 'warn' : 'bad'}`}>
          A11y {a11yScore}%
        </span>
      </div>

      <div className="toolbar-group toolbar-center">
        <button type="button" className="tb-btn" onClick={onCopyHtml}>
          {copiedKey === 'html' ? <Check size={15} /> : <Copy size={15} />}
          <span>{copiedKey === 'html' ? 'Copied HTML' : 'Copy HTML'}</span>
        </button>
        <button type="button" className="tb-btn" onClick={onCopyCss}>
          {copiedKey === 'css' ? <Check size={15} /> : <Copy size={15} />}
          <span>{copiedKey === 'css' ? 'Copied CSS' : 'Copy CSS'}</span>
        </button>
        <button type="button" className="tb-btn" onClick={onDownloadHtml}>
          <Download size={15} />
          <span className="hide-sm">index.html</span>
        </button>
        <button type="button" className="tb-btn" onClick={onDownloadCss}>
          <Download size={15} />
          <span className="hide-sm">styles.css</span>
        </button>
        <button
          type="button"
          className="tb-btn tb-primary"
          onClick={onExportZip}
          disabled={isExportingZip}
        >
          <Archive size={15} />
          <span>{isExportingZip ? 'Zipping…' : 'Export ZIP'}</span>
        </button>
      </div>

      <div className="toolbar-group">
        <button type="button" className="tb-btn" onClick={onSaveProject} title="Save project to browser storage">
          <Save size={15} />
          <span className="hide-md">Save</span>
        </button>
        <button type="button" className="tb-btn tb-danger" onClick={onReset} title="Reset default settings">
          <RotateCcw size={15} />
          <span className="hide-sm">Reset</span>
        </button>
      </div>
    </footer>
  );
}
