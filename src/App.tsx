import { useCallback, useEffect, useMemo, useState } from 'react';
import { TopNav } from './components/TopNav';
import { LeftPanel } from './components/LeftPanel';
import { PreviewPanel } from './components/PreviewPanel';
import { CodePanel } from './components/CodePanel';
import { BottomToolbar } from './components/BottomToolbar';
import { TemplatesView } from './components/TemplatesView';
import { AboutView } from './components/AboutView';
import { ProjectsModal } from './components/ProjectsModal';
import { getDefaultConfig, getTemplateMeta } from './data/templates';
import { useHistoryState } from './hooks/useHistoryState';
import type {
  AccessibilityCheck,
  AISuggestion,
  AppView,
  CodeTab,
  DeviceMode,
  InspectorTab,
  LayoutConfig,
  SavedProject,
  StudioTheme,
  TemplateId,
} from './types/layout';
import { getAccessibilityScore, runAccessibilityAudit } from './utils/accessibility';
import { generateCode, generateCombinedHtml } from './utils/codeGenerator';
import { suggestAccessibleMutedText, suggestAccessibleText } from './utils/color';
import { copyToClipboard, downloadTextFile, exportProjectZip } from './utils/export';
import {
  loadCurrentConfig,
  loadSavedProjects,
  loadStudioTheme,
  mergeWithDefaults,
  saveCurrentConfig,
  saveSavedProjects,
  saveStudioTheme,
} from './utils/storage';

export default function App() {
  const history = useHistoryState<LayoutConfig>(() => loadCurrentConfig());
  const config = history.value;

  const [theme, setTheme] = useState<StudioTheme>(() => loadStudioTheme());
  const [view, setView] = useState<AppView>('studio');
  const [device, setDevice] = useState<DeviceMode>('desktop');
  const [inspectorTab, setInspectorTab] = useState<InspectorTab>('layout');
  const [codeTab, setCodeTab] = useState<CodeTab>('html');
  const [editMode, setEditMode] = useState(false);

  const [customHtml, setCustomHtml] = useState<string | null>(null);
  const [customCss, setCustomCss] = useState<string | null>(null);

  const [projects, setProjects] = useState<SavedProject[]>(() => loadSavedProjects());
  const [projectsOpen, setProjectsOpen] = useState(false);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [isExportingZip, setIsExportingZip] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const notify = useCallback((message: string) => {
    setToast(message);
  }, []);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 2400);
    return () => window.clearTimeout(timer);
  }, [toast]);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    saveStudioTheme(theme);
  }, [theme]);

  useEffect(() => {
    saveCurrentConfig(config);
  }, [config]);

  useEffect(() => {
    saveSavedProjects(projects);
  }, [projects]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      const isEditingInput =
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable);

      if (isEditingInput) return;

      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'z') {
        event.preventDefault();
        if (event.shiftKey) history.redo();
        else history.undo();
      } else if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'y') {
        event.preventDefault();
        history.redo();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [history]);

  const generated = useMemo(() => generateCode(config), [config]);

  const activeHtml = customHtml ?? generated.html;
  const activeCss = customCss ?? generated.css;
  const activeCombined = useMemo(
    () => (customHtml !== null || customCss !== null ? generateCombinedHtml(activeHtml, activeCss) : generated.combined),
    [activeHtml, activeCss, customHtml, customCss, generated.combined]
  );

  const isEditedCode = customHtml !== null || customCss !== null;

  const a11yChecks = useMemo(
    () => runAccessibilityAudit(config, activeHtml),
    [config, activeHtml]
  );
  const a11yScore = useMemo(() => getAccessibilityScore(a11yChecks), [a11yChecks]);

  const clearCustomEdits = useCallback(() => {
    setCustomHtml(null);
    setCustomCss(null);
  }, []);

  const handleUpdateConfig = useCallback(
    (updater: (prev: LayoutConfig) => LayoutConfig) => {
      clearCustomEdits();
      history.set(updater);
    },
    [clearCustomEdits, history]
  );

  const handleSelectTemplate = useCallback(
    (templateId: TemplateId) => {
      const meta = getTemplateMeta(templateId);
      clearCustomEdits();
      history.set((prev) => ({
        ...prev,
        templateId,
        columnsCount: meta.defaultColumns,
      }));
      notify(`Loaded ${meta.name}`);
    },
    [clearCustomEdits, history, notify]
  );

  const handleApplySuggestion = useCallback(
    (suggestion: AISuggestion) => {
      clearCustomEdits();
      history.set((prev) =>
        mergeWithDefaults({
          ...prev,
          ...suggestion.patch,
          colors: { ...prev.colors, ...(suggestion.patch.colors ?? {}) },
          typography: { ...prev.typography, ...(suggestion.patch.typography ?? {}) },
          gradient: { ...prev.gradient, ...(suggestion.patch.gradient ?? {}) },
          motion: { ...prev.motion, ...(suggestion.patch.motion ?? {}) },
        })
      );
      notify(`Applied "${suggestion.title}"`);
    },
    [clearCustomEdits, history, notify]
  );

  const handleApplyFix = useCallback(
    (fixAction: NonNullable<AccessibilityCheck['fixAction']>) => {
      clearCustomEdits();
      history.set((prev) => {
        if (fixAction === 'fix-text') {
          return {
            ...prev,
            colors: {
              ...prev.colors,
              text: suggestAccessibleText(prev.colors.background),
            },
          };
        }
        if (fixAction === 'fix-button') {
          return {
            ...prev,
            colors: {
              ...prev.colors,
              buttonText: suggestAccessibleText(prev.colors.primary),
            },
          };
        }
        if (fixAction === 'fix-muted') {
          return {
            ...prev,
            colors: {
              ...prev.colors,
              mutedText: suggestAccessibleMutedText(prev.colors.surface),
            },
          };
        }
        return {
          ...prev,
          typography: { ...prev.typography, fontSize: 16 },
        };
      });
      notify('Applied WCAG contrast/readability fix');
    },
    [clearCustomEdits, history, notify]
  );

  const markCopied = useCallback((key: string) => {
    setCopiedKey(key);
    window.setTimeout(() => {
      setCopiedKey((curr) => (curr === key ? null : curr));
    }, 1800);
  }, []);

  const handleCopy = useCallback(
    async (key: string, text: string, label: string) => {
      const ok = await copyToClipboard(text);
      if (ok) {
        markCopied(key);
        notify(`Copied ${label} to clipboard`);
      } else {
        notify(`Clipboard unavailable — select and copy ${label} manually.`);
      }
    },
    [markCopied, notify]
  );

  const handleExportZip = useCallback(async () => {
    setIsExportingZip(true);
    try {
      await exportProjectZip(config, activeHtml, activeCss);
      notify('ZIP archive downloaded');
    } catch {
      notify('Failed to create ZIP archive');
    } finally {
      setIsExportingZip(false);
    }
  }, [config, activeHtml, activeCss, notify]);

  const handleSaveProject = useCallback(
    (name: string) => {
      const entry: SavedProject = {
        id: `proj-${Date.now()}`,
        name,
        updatedAt: new Date().toISOString(),
        config,
      };
      setProjects((prev) => [entry, ...prev]);
      notify(`Saved "${name}"`);
    },
    [config, notify]
  );

  const handleReset = useCallback(() => {
    const ok = window.confirm('Reset layout customization back to default settings?');
    if (!ok) return;
    clearCustomEdits();
    setEditMode(false);
    history.set(getDefaultConfig('landing-page'));
    notify('Restored default settings');
  }, [clearCustomEdits, history, notify]);

  const activeTemplateName = getTemplateMeta(config.templateId).name;

  return (
    <div className="app-shell">
      <TopNav
        view={view}
        theme={theme}
        savedCount={projects.length}
        onNavigate={setView}
        onToggleTheme={() => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))}
        onOpenProjects={() => setProjectsOpen(true)}
      />

      {view === 'studio' && (
        <>
          <main className="studio-grid">
            <LeftPanel
              config={config}
              activeTab={inspectorTab}
              onTabChange={setInspectorTab}
              onSelectTemplate={handleSelectTemplate}
              onUpdateConfig={handleUpdateConfig}
              onApplySuggestion={handleApplySuggestion}
              checks={a11yChecks}
              a11yScore={a11yScore}
              onApplyFix={handleApplyFix}
              onNotify={notify}
            />

            <PreviewPanel
              srcDoc={activeCombined}
              device={device}
              onDeviceChange={setDevice}
              templateName={activeTemplateName}
              isEditedCode={isEditedCode}
            />

            <CodePanel
              activeTab={codeTab}
              onTabChange={setCodeTab}
              html={activeHtml}
              css={activeCss}
              combined={activeCombined}
              editMode={editMode}
              onToggleEditMode={() => setEditMode((m) => !m)}
              isEdited={isEditedCode}
              onChangeHtml={(val) => setCustomHtml(val)}
              onChangeCss={(val) => setCustomCss(val)}
              onSyncFromControls={() => {
                clearCustomEdits();
                setEditMode(false);
                notify('Synced code with visual controls');
              }}
              copiedKey={copiedKey}
              onCopyActive={() => {
                const text =
                  codeTab === 'html'
                    ? activeHtml
                    : codeTab === 'css'
                    ? activeCss
                    : activeCombined;
                void handleCopy(`active-${codeTab}`, text, codeTab.toUpperCase());
              }}
            />
          </main>

          <BottomToolbar
            canUndo={history.canUndo}
            canRedo={history.canRedo}
            copiedKey={copiedKey}
            a11yScore={a11yScore}
            isExportingZip={isExportingZip}
            onUndo={history.undo}
            onRedo={history.redo}
            onCopyHtml={() => void handleCopy('html', activeHtml, 'HTML')}
            onCopyCss={() => void handleCopy('css', activeCss, 'CSS')}
            onDownloadHtml={() => {
              downloadTextFile('index.html', activeHtml, 'text/html;charset=utf-8');
              notify('Downloaded index.html');
            }}
            onDownloadCss={() => {
              downloadTextFile('styles.css', activeCss, 'text/css;charset=utf-8');
              notify('Downloaded styles.css');
            }}
            onExportZip={() => void handleExportZip()}
            onSaveProject={() => setProjectsOpen(true)}
            onReset={handleReset}
          />
        </>
      )}

      {view === 'templates' && (
        <TemplatesView
          currentId={config.templateId}
          onUseTemplate={(id) => {
            handleSelectTemplate(id);
            setView('studio');
          }}
        />
      )}

      {view === 'about' && <AboutView />}

      <ProjectsModal
        isOpen={projectsOpen}
        projects={projects}
        currentConfig={config}
        onClose={() => setProjectsOpen(false)}
        onSaveNew={handleSaveProject}
        onLoadProject={(proj) => {
          clearCustomEdits();
          history.set(mergeWithDefaults(proj.config));
          setProjectsOpen(false);
          setView('studio');
          notify(`Loaded "${proj.name}"`);
        }}
        onDeleteProject={(id) => {
          setProjects((prev) => prev.filter((p) => p.id !== id));
          notify('Deleted saved project');
        }}
        onImportProject={(name, importedConfig) => {
          clearCustomEdits();
          history.set(importedConfig);
          const entry: SavedProject = {
            id: `proj-${Date.now()}`,
            name,
            updatedAt: new Date().toISOString(),
            config: importedConfig,
          };
          setProjects((prev) => [entry, ...prev]);
          setProjectsOpen(false);
          setView('studio');
          notify(`Imported "${name}"`);
        }}
        onNotify={notify}
      />

      {toast && (
        <div className="toast" role="status" aria-live="polite">
          {toast}
        </div>
      )}
    </div>
  );
}
