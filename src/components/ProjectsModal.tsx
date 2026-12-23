import { useEffect, useState, type ChangeEvent } from 'react';
import { Download, FolderOpen, Save, Trash2, Upload, X } from 'lucide-react';
import type { LayoutConfig, SavedProject } from '../types/layout';
import { isValidConfig, mergeWithDefaults } from '../utils/storage';
import { downloadTextFile } from '../utils/export';
import { slugify } from '../utils/color';

interface ProjectsModalProps {
  isOpen: boolean;
  projects: SavedProject[];
  currentConfig: LayoutConfig;
  onClose: () => void;
  onSaveNew: (name: string) => void;
  onLoadProject: (project: SavedProject) => void;
  onDeleteProject: (id: string) => void;
  onImportProject: (name: string, config: LayoutConfig) => void;
  onNotify: (msg: string) => void;
}

export function ProjectsModal({
  isOpen,
  projects,
  currentConfig,
  onClose,
  onSaveNew,
  onLoadProject,
  onDeleteProject,
  onImportProject,
  onNotify,
}: ProjectsModalProps) {
  const [name, setName] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (!isOpen) return;
    setName(`${currentConfig.content.brandName || 'Layout'} Project`);
    setError('');
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, currentConfig.content.brandName, onClose]);

  if (!isOpen) return null;

  const handleSave = () => {
    const trimmed = name.trim();
    if (!trimmed) {
      setError('Please enter a project name.');
      return;
    }
    setError('');
    onSaveNew(trimmed);
    setName('');
  };

  const handleImportJson = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) return;
    try {
      const text = await file.text();
      const parsed = JSON.parse(text) as { name?: string; config?: unknown };
      const candidate = parsed.config ?? parsed;
      if (!isValidConfig(candidate)) {
        setError('Invalid project JSON format.');
        return;
      }
      setError('');
      const importedName =
        typeof parsed.name === 'string' && parsed.name.trim()
          ? parsed.name.trim()
          : file.name.replace(/\.json$/i, '');
      onImportProject(importedName, mergeWithDefaults(candidate));
    } catch {
      setError('Could not read JSON file. Please verify the file contents.');
    }
  };

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="projects-modal-title">
      <div className="modal-card">
        <div className="modal-head">
          <h2 id="projects-modal-title">Saved Projects</h2>
          <button type="button" className="icon-btn-sm" onClick={onClose} aria-label="Close modal">
            <X size={16} />
          </button>
        </div>

        <div className="modal-save-row">
          <input
            type="text"
            value={name}
            maxLength={50}
            placeholder="Project name..."
            onChange={(e) => setName(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') handleSave();
            }}
          />
          <button type="button" className="tb-btn tb-primary" onClick={handleSave}>
            <Save size={14} />
            <span>Save Current</span>
          </button>
        </div>

        {error && <p className="form-error">{error}</p>}

        <div className="modal-json-actions">
          <button
            type="button"
            className="btn-compact"
            onClick={() => {
              downloadTextFile(
                `${slugify(currentConfig.content.brandName)}.layoutforge.json`,
                JSON.stringify({ name: name.trim() || 'LayoutForge Project', config: currentConfig }, null, 2),
                'application/json'
              );
              onNotify('Exported project JSON.');
            }}
          >
            <Download size={13} />
            <span>Export JSON</span>
          </button>
          <label className="btn-compact file-label">
            <Upload size={13} />
            <span>Import JSON</span>
            <input type="file" accept="application/json,.json" hidden onChange={handleImportJson} />
          </label>
        </div>

        <div className="saved-list">
          {projects.length === 0 ? (
            <p className="empty-state">
              No saved projects yet. Save your current layout above to store it in
              browser LocalStorage.
            </p>
          ) : (
            projects.map((project) => (
              <div key={project.id} className="saved-item">
                <div>
                  <strong>{project.name}</strong>
                  <small>
                    {project.config.templateId} ·{' '}
                    {new Date(project.updatedAt).toLocaleString()}
                  </small>
                </div>
                <div className="saved-actions">
                  <button
                    type="button"
                    className="btn-compact"
                    onClick={() => onLoadProject(project)}
                  >
                    <FolderOpen size={13} />
                    <span>Load</span>
                  </button>
                  <button
                    type="button"
                    className="icon-btn-sm danger-icon"
                    onClick={() => onDeleteProject(project.id)}
                    aria-label={`Delete ${project.name}`}
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
