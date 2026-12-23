import { useMemo } from 'react';
import Prism from 'prismjs';
import 'prismjs/components/prism-markup';
import 'prismjs/components/prism-css';
import { Check, Code2, Copy, Eye, Pencil, RefreshCw } from 'lucide-react';
import type { CodeTab } from '../types/layout';

interface CodePanelProps {
  activeTab: CodeTab;
  onTabChange: (tab: CodeTab) => void;
  html: string;
  css: string;
  combined: string;
  editMode: boolean;
  onToggleEditMode: () => void;
  isEdited: boolean;
  onChangeHtml: (val: string) => void;
  onChangeCss: (val: string) => void;
  onSyncFromControls: () => void;
  copiedKey: string | null;
  onCopyActive: () => void;
}

export function CodePanel({
  activeTab,
  onTabChange,
  html,
  css,
  combined,
  editMode,
  onToggleEditMode,
  isEdited,
  onChangeHtml,
  onChangeCss,
  onSyncFromControls,
  copiedKey,
  onCopyActive,
}: CodePanelProps) {
  const codeText = activeTab === 'html' ? html : activeTab === 'css' ? css : combined;
  const language = activeTab === 'css' ? 'css' : 'markup';

  const highlighted = useMemo(() => {
    const grammar = Prism.languages[language] ?? Prism.languages.markup;
    return Prism.highlight(codeText, grammar, language);
  }, [codeText, language]);

  const lineCount = useMemo(() => codeText.split('\n').length, [codeText]);

  const canEdit = activeTab !== 'combined';

  return (
    <aside className="code-panel" aria-label="Generated HTML and CSS code">
      <div className="panel-header code-header">
        <div className="code-tabs" role="tablist" aria-label="Code file tabs">
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'html'}
            className={`code-tab ${activeTab === 'html' ? 'active' : ''}`}
            onClick={() => onTabChange('html')}
          >
            <Code2 size={13} />
            <span>index.html</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'css'}
            className={`code-tab ${activeTab === 'css' ? 'active' : ''}`}
            onClick={() => onTabChange('css')}
          >
            <span>styles.css</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'combined'}
            className={`code-tab ${activeTab === 'combined' ? 'active' : ''}`}
            onClick={() => onTabChange('combined')}
          >
            <span>Combined</span>
          </button>
        </div>

        <div className="code-actions">
          {isEdited && (
            <button
              type="button"
              className="icon-btn-sm warn-icon"
              onClick={onSyncFromControls}
              title="Revert custom edits and sync from controls"
              aria-label="Sync code from controls"
            >
              <RefreshCw size={13} />
            </button>
          )}
          <button
            type="button"
            className={`icon-btn-sm ${editMode && canEdit ? 'active' : ''}`}
            onClick={onToggleEditMode}
            disabled={!canEdit}
            title={
              !canEdit
                ? 'Switch to index.html or styles.css to edit'
                : editMode
                ? 'Switch to highlighted view'
                : 'Edit code directly'
            }
            aria-label={editMode ? 'View highlighted code' : 'Edit code directly'}
          >
            {editMode && canEdit ? <Eye size={13} /> : <Pencil size={13} />}
          </button>
          <button
            type="button"
            className="icon-btn-sm"
            onClick={onCopyActive}
            title="Copy active file"
            aria-label="Copy active file"
          >
            {copiedKey === `active-${activeTab}` ? <Check size={13} /> : <Copy size={13} />}
          </button>
        </div>
      </div>

      <div className="code-meta-bar">
        <span>{activeTab === 'css' ? 'CSS3' : 'HTML5'} · {lineCount} lines</span>
        <span>{editMode && canEdit ? 'Live Edit Mode' : 'Prism.js Highlighted'}</span>
      </div>

      <div className="code-body">
        {editMode && canEdit ? (
          <textarea
            className="code-editor"
            spellCheck={false}
            value={activeTab === 'html' ? html : css}
            onChange={(e) => {
              if (activeTab === 'html') onChangeHtml(e.target.value);
              else onChangeCss(e.target.value);
            }}
            aria-label={`Edit ${activeTab === 'html' ? 'HTML' : 'CSS'} code`}
          />
        ) : (
          <pre className={`code-pre language-${language}`}>
            <code
              className={`language-${language}`}
              dangerouslySetInnerHTML={{ __html: highlighted }}
            />
          </pre>
        )}
      </div>
    </aside>
  );
}
