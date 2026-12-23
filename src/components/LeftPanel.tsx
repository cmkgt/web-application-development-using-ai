import { useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Copy,
  GripVertical,
  Layout,
  Palette,
  Plus,
  ShieldCheck,
  Sliders,
  Sparkles,
  Trash2,
  Type,
  Wand2,
  XCircle,
} from 'lucide-react';
import type {
  AccessibilityCheck,
  AISuggestion,
  BlockType,
  CustomBlock,
  EntranceAnimation,
  GradientTarget,
  GradientType,
  HoverEffect,
  InspectorTab,
  LayoutConfig,
  ShadowLevel,
  TemplateId,
} from '../types/layout';
import {
  BLOCK_CATALOG,
  COLOR_PALETTES,
  createBlock,
  FONT_OPTIONS,
  GRADIENT_PRESETS,
  TEMPLATES,
} from '../data/templates';
import { buildGradientCss } from '../utils/codeGenerator';
import { copyToClipboard } from '../utils/export';
import { generateAISuggestions, GOAL_OPTIONS, type ProjectGoal } from '../utils/aiSuggestions';
import { TemplateWireframe } from './TemplateWireframe';

interface LeftPanelProps {
  config: LayoutConfig;
  activeTab: InspectorTab;
  onTabChange: (tab: InspectorTab) => void;
  onSelectTemplate: (templateId: TemplateId) => void;
  onUpdateConfig: (updater: (prev: LayoutConfig) => LayoutConfig) => void;
  onApplySuggestion: (suggestion: AISuggestion) => void;
  checks: AccessibilityCheck[];
  a11yScore: number;
  onApplyFix: (fixAction: NonNullable<AccessibilityCheck['fixAction']>) => void;
  onNotify: (msg: string) => void;
}

export function LeftPanel({
  config,
  activeTab,
  onTabChange,
  onSelectTemplate,
  onUpdateConfig,
  onApplySuggestion,
  checks,
  a11yScore,
  onApplyFix,
  onNotify,
}: LeftPanelProps) {
  const [dragIndex, setDragIndex] = useState<number | null>(null);
  const [blockTypeToAdd, setBlockTypeToAdd] = useState<BlockType>('cta');
  const [aiGoal, setAiGoal] = useState<ProjectGoal>('saas');
  const [aiPreferDark, setAiPreferDark] = useState(false);

  const suggestions = generateAISuggestions(aiGoal, aiPreferDark);
  const gradientCss = buildGradientCss(config);

  const handleDragStart = (index: number) => {
    setDragIndex(index);
  };

  const handleDrop = (targetIndex: number) => {
    if (dragIndex === null || dragIndex === targetIndex) {
      setDragIndex(null);
      return;
    }
    onUpdateConfig((prev) => {
      const next = [...prev.blocks];
      const [moved] = next.splice(dragIndex, 1);
      next.splice(targetIndex, 0, moved);
      return { ...prev, blocks: next };
    });
    setDragIndex(null);
  };

  const updateBlock = (id: string, patch: Partial<CustomBlock>) => {
    onUpdateConfig((prev) => ({
      ...prev,
      blocks: prev.blocks.map((b) => (b.id === id ? { ...b, ...patch } : b)),
    }));
  };

  return (
    <aside className="left-panel" aria-label="Layout customization controls">
      <div className="inspector-tabs" role="tablist" aria-label="Control categories">
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'layout'}
          className={`insp-tab ${activeTab === 'layout' ? 'active' : ''}`}
          onClick={() => onTabChange('layout')}
        >
          <Layout size={14} />
          <span>Layout</span>
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'colors'}
          className={`insp-tab ${activeTab === 'colors' ? 'active' : ''}`}
          onClick={() => onTabChange('colors')}
        >
          <Palette size={14} />
          <span>Colors</span>
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'type'}
          className={`insp-tab ${activeTab === 'type' ? 'active' : ''}`}
          onClick={() => onTabChange('type')}
        >
          <Type size={14} />
          <span>Style</span>
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'smart'}
          className={`insp-tab ${activeTab === 'smart' ? 'active' : ''}`}
          onClick={() => onTabChange('smart')}
        >
          <Sparkles size={14} />
          <span>Smart</span>
        </button>
      </div>

      <div className="inspector-scroll">
        {activeTab === 'layout' && (
          <div className="insp-section-stack">
            <section className="control-card">
              <h3 className="control-heading">Choose Layout</h3>
              <div className="mini-template-grid">
                {TEMPLATES.map((tpl) => (
                  <button
                    key={tpl.id}
                    type="button"
                    className={`mini-tpl-btn ${config.templateId === tpl.id ? 'active' : ''}`}
                    onClick={() => onSelectTemplate(tpl.id)}
                    title={tpl.name}
                  >
                    <TemplateWireframe id={tpl.id} active={config.templateId === tpl.id} />
                    <span>{tpl.shortName}</span>
                  </button>
                ))}
              </div>
            </section>

            <section className="control-card">
              <h3 className="control-heading">Structure & Content</h3>
              <div className="toggle-row">
                <label className="switch-label">
                  <input
                    type="checkbox"
                    checked={config.showNavbar}
                    onChange={(e) =>
                      onUpdateConfig((p) => ({ ...p, showNavbar: e.target.checked }))
                    }
                  />
                  <span>Show Navbar</span>
                </label>
                <label className="switch-label">
                  <input
                    type="checkbox"
                    checked={config.showFooter}
                    onChange={(e) =>
                      onUpdateConfig((p) => ({ ...p, showFooter: e.target.checked }))
                    }
                  />
                  <span>Show Footer</span>
                </label>
              </div>

              <label className="field-label">
                <span>Grid Columns</span>
                <select
                  value={config.columnsCount}
                  onChange={(e) =>
                    onUpdateConfig((p) => ({
                      ...p,
                      columnsCount: Number(e.target.value) as 2 | 3 | 4,
                    }))
                  }
                >
                  <option value={2}>2 columns</option>
                  <option value={3}>3 columns</option>
                  <option value={4}>4 columns</option>
                </select>
              </label>

              <label className="field-label">
                <span>Brand Name</span>
                <input
                  type="text"
                  maxLength={40}
                  value={config.content.brandName}
                  onChange={(e) =>
                    onUpdateConfig((p) => ({
                      ...p,
                      content: { ...p.content, brandName: e.target.value },
                    }))
                  }
                />
              </label>

              <label className="field-label">
                <span>Main Heading</span>
                <input
                  type="text"
                  maxLength={90}
                  value={config.content.pageTitle}
                  onChange={(e) =>
                    onUpdateConfig((p) => ({
                      ...p,
                      content: { ...p.content, pageTitle: e.target.value },
                    }))
                  }
                />
              </label>

              <label className="field-label">
                <span>Tagline</span>
                <textarea
                  rows={2}
                  maxLength={220}
                  value={config.content.tagline}
                  onChange={(e) =>
                    onUpdateConfig((p) => ({
                      ...p,
                      content: { ...p.content, tagline: e.target.value },
                    }))
                  }
                />
              </label>

              <label className="field-label">
                <span>Button Text</span>
                <input
                  type="text"
                  maxLength={32}
                  value={config.content.ctaLabel}
                  onChange={(e) =>
                    onUpdateConfig((p) => ({
                      ...p,
                      content: { ...p.content, ctaLabel: e.target.value },
                    }))
                  }
                />
              </label>
            </section>

            <section className="control-card">
              <div className="heading-with-badge">
                <h3 className="control-heading">Drag & Drop Blocks</h3>
                <span className="mini-badge">{config.blocks.length}</span>
              </div>
              <div className="add-block-row">
                <select
                  value={blockTypeToAdd}
                  onChange={(e) => setBlockTypeToAdd(e.target.value as BlockType)}
                  aria-label="Block type to add"
                >
                  {(Object.keys(BLOCK_CATALOG) as BlockType[]).map((key) => (
                    <option key={key} value={key}>
                      {BLOCK_CATALOG[key].label}
                    </option>
                  ))}
                </select>
                <button
                  type="button"
                  className="btn-compact"
                  onClick={() => {
                    onUpdateConfig((p) => ({
                      ...p,
                      blocks: [...p.blocks, createBlock(blockTypeToAdd)],
                    }));
                    onNotify(`Added ${BLOCK_CATALOG[blockTypeToAdd].label} block`);
                  }}
                >
                  <Plus size={14} />
                  <span>Add</span>
                </button>
              </div>

              {config.blocks.length === 0 ? (
                <p className="hint-text">Add sections above, then drag to reorder them live.</p>
              ) : (
                <ul className="block-list">
                  {config.blocks.map((block, index) => (
                    <li
                      key={block.id}
                      draggable
                      onDragStart={() => handleDragStart(index)}
                      onDragOver={(e) => e.preventDefault()}
                      onDrop={() => handleDrop(index)}
                      className={`block-item ${dragIndex === index ? 'dragging' : ''}`}
                    >
                      <div className="block-item-head">
                        <span className="drag-handle" title="Drag to reorder">
                          <GripVertical size={14} />
                        </span>
                        <label className="block-toggle">
                          <input
                            type="checkbox"
                            checked={block.enabled}
                            onChange={(e) =>
                              updateBlock(block.id, { enabled: e.target.checked })
                            }
                          />
                          <span>{BLOCK_CATALOG[block.type].label}</span>
                        </label>
                        <button
                          type="button"
                          className="icon-btn-xs"
                          onClick={() =>
                            onUpdateConfig((p) => ({
                              ...p,
                              blocks: p.blocks.filter((b) => b.id !== block.id),
                            }))
                          }
                          aria-label={`Remove ${BLOCK_CATALOG[block.type].label}`}
                        >
                          <Trash2 size={13} />
                        </button>
                      </div>
                      <input
                        type="text"
                        className="block-title-input"
                        value={block.title}
                        onChange={(e) => updateBlock(block.id, { title: e.target.value })}
                        aria-label="Block title"
                      />
                    </li>
                  ))}
                </ul>
              )}
            </section>
          </div>
        )}

        {activeTab === 'colors' && (
          <div className="insp-section-stack">
            <section className="control-card">
              <h3 className="control-heading">Theme Palettes</h3>
              <div className="palette-grid">
                {COLOR_PALETTES.map((palette) => (
                  <button
                    key={palette.id}
                    type="button"
                    className="palette-chip"
                    onClick={() => {
                      onUpdateConfig((p) => ({
                        ...p,
                        colors: { ...palette.colors },
                        gradient: {
                          ...p.gradient,
                          startColor: palette.gradientStart,
                          endColor: palette.gradientEnd,
                        },
                      }));
                      onNotify(`Applied ${palette.name} palette`);
                    }}
                  >
                    <span className="palette-swatches" aria-hidden="true">
                      <i style={{ background: palette.colors.background }} />
                      <i style={{ background: palette.colors.primary }} />
                      <i style={{ background: palette.colors.text }} />
                    </span>
                    <span>{palette.name}</span>
                  </button>
                ))}
              </div>
            </section>

            <section className="control-card">
              <h3 className="control-heading">Color Pickers</h3>
              <div className="color-picker-list">
                {(
                  [
                    ['background', 'Background'],
                    ['surface', 'Card Surface'],
                    ['text', 'Body Text'],
                    ['mutedText', 'Muted Text'],
                    ['primary', 'Button / Accent'],
                    ['buttonText', 'Button Text'],
                    ['border', 'Border'],
                  ] as const
                ).map(([key, label]) => (
                  <label key={key} className="color-row">
                    <span>{label}</span>
                    <div className="color-input-wrap">
                      <input
                        type="color"
                        value={config.colors[key]}
                        onChange={(e) =>
                          onUpdateConfig((p) => ({
                            ...p,
                            colors: { ...p.colors, [key]: e.target.value },
                          }))
                        }
                      />
                      <span className="hex-code">{config.colors[key]}</span>
                    </div>
                  </label>
                ))}
              </div>
            </section>

            <section className="control-card">
              <div className="heading-with-badge">
                <h3 className="control-heading">Gradient Generator</h3>
                <label className="switch-inline">
                  <input
                    type="checkbox"
                    checked={config.gradient.enabled}
                    onChange={(e) =>
                      onUpdateConfig((p) => ({
                        ...p,
                        gradient: { ...p.gradient, enabled: e.target.checked },
                      }))
                    }
                  />
                  <span>On</span>
                </label>
              </div>

              <div className="gradient-preview-bar" style={{ background: gradientCss }} />

              <div className="field-row-2">
                <label className="field-label">
                  <span>Type</span>
                  <select
                    value={config.gradient.type}
                    onChange={(e) =>
                      onUpdateConfig((p) => ({
                        ...p,
                        gradient: { ...p.gradient, type: e.target.value as GradientType },
                      }))
                    }
                  >
                    <option value="linear">Linear</option>
                    <option value="radial">Radial</option>
                  </select>
                </label>

                <label className="field-label">
                  <span>Apply To</span>
                  <select
                    value={config.gradient.target}
                    onChange={(e) =>
                      onUpdateConfig((p) => ({
                        ...p,
                        gradient: { ...p.gradient, target: e.target.value as GradientTarget },
                      }))
                    }
                  >
                    <option value="hero">Hero Banner</option>
                    <option value="button">Primary Button</option>
                    <option value="background">Page Background</option>
                    <option value="none">None</option>
                  </select>
                </label>
              </div>

              {config.gradient.type === 'linear' && (
                <label className="range-label">
                  <div>
                    <span>Angle</span>
                    <strong>{config.gradient.angle}°</strong>
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={360}
                    value={config.gradient.angle}
                    onChange={(e) =>
                      onUpdateConfig((p) => ({
                        ...p,
                        gradient: { ...p.gradient, angle: Number(e.target.value) },
                      }))
                    }
                  />
                </label>
              )}

              <div className="field-row-2">
                <label className="color-compact">
                  <span>Start</span>
                  <input
                    type="color"
                    value={config.gradient.startColor}
                    onChange={(e) =>
                      onUpdateConfig((p) => ({
                        ...p,
                        gradient: { ...p.gradient, startColor: e.target.value },
                      }))
                    }
                  />
                </label>
                <label className="color-compact">
                  <span>End</span>
                  <input
                    type="color"
                    value={config.gradient.endColor}
                    onChange={(e) =>
                      onUpdateConfig((p) => ({
                        ...p,
                        gradient: { ...p.gradient, endColor: e.target.value },
                      }))
                    }
                  />
                </label>
              </div>

              <div className="grad-presets">
                {GRADIENT_PRESETS.map((gp) => (
                  <button
                    key={gp.label}
                    type="button"
                    className="grad-dot"
                    title={gp.label}
                    style={{
                      background: `linear-gradient(${gp.angle}deg, ${gp.start}, ${gp.end})`,
                    }}
                    onClick={() =>
                      onUpdateConfig((p) => ({
                        ...p,
                        gradient: {
                          ...p.gradient,
                          enabled: true,
                          startColor: gp.start,
                          endColor: gp.end,
                          angle: gp.angle,
                        },
                      }))
                    }
                  />
                ))}
              </div>

              <button
                type="button"
                className="btn-compact full-width"
                onClick={async () => {
                  const ok = await copyToClipboard(`background: ${gradientCss};`);
                  onNotify(ok ? 'Copied gradient CSS!' : 'Could not copy gradient CSS.');
                }}
              >
                <Copy size={13} />
                <span>Copy Gradient CSS</span>
              </button>
            </section>
          </div>
        )}

        {activeTab === 'type' && (
          <div className="insp-section-stack">
            <section className="control-card">
              <h3 className="control-heading">Typography</h3>
              <label className="field-label">
                <span>Font Family</span>
                <select
                  value={config.typography.fontFamily}
                  onChange={(e) =>
                    onUpdateConfig((p) => ({
                      ...p,
                      typography: { ...p.typography, fontFamily: e.target.value },
                    }))
                  }
                >
                  {FONT_OPTIONS.map((font) => (
                    <option key={font.label} value={font.value}>
                      {font.label}
                    </option>
                  ))}
                </select>
              </label>

              <label className="range-label">
                <div>
                  <span>Base Font Size</span>
                  <strong>{config.typography.fontSize}px</strong>
                </div>
                <input
                  type="range"
                  min={12}
                  max={22}
                  value={config.typography.fontSize}
                  onChange={(e) =>
                    onUpdateConfig((p) => ({
                      ...p,
                      typography: { ...p.typography, fontSize: Number(e.target.value) },
                    }))
                  }
                />
              </label>

              <label className="range-label">
                <div>
                  <span>Line Height</span>
                  <strong>{config.typography.lineHeight.toFixed(2)}</strong>
                </div>
                <input
                  type="range"
                  min={1.2}
                  max={2.1}
                  step={0.05}
                  value={config.typography.lineHeight}
                  onChange={(e) =>
                    onUpdateConfig((p) => ({
                      ...p,
                      typography: { ...p.typography, lineHeight: Number(e.target.value) },
                    }))
                  }
                />
              </label>

              <label className="field-label">
                <span>Heading Weight</span>
                <select
                  value={config.typography.headingWeight}
                  onChange={(e) =>
                    onUpdateConfig((p) => ({
                      ...p,
                      typography: { ...p.typography, headingWeight: Number(e.target.value) },
                    }))
                  }
                >
                  <option value={500}>Medium (500)</option>
                  <option value={600}>SemiBold (600)</option>
                  <option value={700}>Bold (700)</option>
                  <option value={800}>ExtraBold (800)</option>
                </select>
              </label>
            </section>

            <section className="control-card">
              <div className="heading-with-badge">
                <h3 className="control-heading">Spacing & Shape</h3>
                <Sliders size={13} className="muted-icon" />
              </div>

              {(
                [
                  ['containerMargin', 'Outer Margin', 8, 48, 'px'],
                  ['sectionPadding', 'Section Padding', 16, 80, 'px'],
                  ['cardPadding', 'Card Padding', 12, 44, 'px'],
                  ['gap', 'Grid / Flex Gap', 8, 40, 'px'],
                  ['borderRadius', 'Border Radius', 0, 28, 'px'],
                  ['maxWidth', 'Container Max Width', 840, 1440, 'px'],
                ] as const
              ).map(([key, label, min, max, unit]) => (
                <label key={key} className="range-label">
                  <div>
                    <span>{label}</span>
                    <strong>
                      {config.spacing[key]}
                      {unit}
                    </strong>
                  </div>
                  <input
                    type="range"
                    min={min}
                    max={max}
                    step={key === 'maxWidth' ? 20 : 1}
                    value={config.spacing[key]}
                    onChange={(e) =>
                      onUpdateConfig((p) => ({
                        ...p,
                        spacing: { ...p.spacing, [key]: Number(e.target.value) },
                      }))
                    }
                  />
                </label>
              ))}

              <label className="field-label">
                <span>Card Elevation / Shadow</span>
                <select
                  value={config.spacing.shadow}
                  onChange={(e) =>
                    onUpdateConfig((p) => ({
                      ...p,
                      spacing: { ...p.spacing, shadow: e.target.value as ShadowLevel },
                    }))
                  }
                >
                  <option value="none">Flat (None)</option>
                  <option value="soft">Soft Shadow</option>
                  <option value="medium">Medium Shadow</option>
                  <option value="strong">Strong Elevation</option>
                </select>
              </label>
            </section>
          </div>
        )}

        {activeTab === 'smart' && (
          <div className="insp-section-stack">
            <section className="control-card">
              <div className="heading-with-badge">
                <h3 className="control-heading">
                  <Wand2 size={14} /> AI Layout Suggestions
                </h3>
              </div>
              <label className="field-label">
                <span>Project Goal</span>
                <select
                  value={aiGoal}
                  onChange={(e) => setAiGoal(e.target.value as ProjectGoal)}
                >
                  {GOAL_OPTIONS.map((opt) => (
                    <option key={opt.id} value={opt.id}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </label>
              <label className="switch-label">
                <input
                  type="checkbox"
                  checked={aiPreferDark}
                  onChange={(e) => setAiPreferDark(e.target.checked)}
                />
                <span>Prefer dark color scheme</span>
              </label>

              <div className="suggestion-list">
                {suggestions.map((sug) => (
                  <div key={sug.id} className="suggestion-card">
                    <div className="sug-head">
                      <strong>{sug.title}</strong>
                      <span className="conf-pill">{sug.confidence}% match</span>
                    </div>
                    <p>{sug.reason}</p>
                    <button
                      type="button"
                      className="btn-compact full-width"
                      onClick={() => onApplySuggestion(sug)}
                    >
                      <Sparkles size={13} />
                      <span>Apply Suggestion</span>
                    </button>
                  </div>
                ))}
              </div>
            </section>

            <section className="control-card">
              <div className="heading-with-badge">
                <h3 className="control-heading">
                  <ShieldCheck size={14} /> Accessibility Checker
                </h3>
                <span
                  className={`mini-badge ${
                    a11yScore >= 90 ? 'good' : a11yScore >= 70 ? 'warn' : 'bad'
                  }`}
                >
                  {a11yScore}/100
                </span>
              </div>

              <ul className="a11y-list">
                {checks.map((item) => (
                  <li key={item.id} className={`a11y-item ${item.status}`}>
                    <div className="a11y-head">
                      {item.status === 'pass' ? (
                        <CheckCircle2 size={14} />
                      ) : item.status === 'warn' ? (
                        <AlertTriangle size={14} />
                      ) : (
                        <XCircle size={14} />
                      )}
                      <span>{item.label}</span>
                    </div>
                    <p>{item.detail}</p>
                    {item.fixAction && (
                      <button
                        type="button"
                        className="fix-btn"
                        onClick={() => onApplyFix(item.fixAction!)}
                      >
                        Auto-fix
                      </button>
                    )}
                  </li>
                ))}
              </ul>
            </section>

            <section className="control-card">
              <h3 className="control-heading">Animations & Hover Effects</h3>
              <label className="field-label">
                <span>Card Hover Effect</span>
                <select
                  value={config.motion.hoverEffect}
                  onChange={(e) =>
                    onUpdateConfig((p) => ({
                      ...p,
                      motion: { ...p.motion, hoverEffect: e.target.value as HoverEffect },
                    }))
                  }
                >
                  <option value="none">None</option>
                  <option value="lift">Lift & Shadow</option>
                  <option value="glow">Primary Glow</option>
                  <option value="scale">Subtle Scale</option>
                  <option value="border-accent">Accent Border</option>
                </select>
              </label>

              <label className="field-label">
                <span>Entrance Animation</span>
                <select
                  value={config.motion.entranceAnimation}
                  onChange={(e) =>
                    onUpdateConfig((p) => ({
                      ...p,
                      motion: {
                        ...p.motion,
                        entranceAnimation: e.target.value as EntranceAnimation,
                      },
                    }))
                  }
                >
                  <option value="none">None</option>
                  <option value="fade-in">Fade In</option>
                  <option value="slide-up">Slide Up</option>
                  <option value="zoom-subtle">Subtle Zoom</option>
                </select>
              </label>

              <label className="range-label">
                <div>
                  <span>Transition Speed</span>
                  <strong>{config.motion.durationMs}ms</strong>
                </div>
                <input
                  type="range"
                  min={120}
                  max={700}
                  step={20}
                  value={config.motion.durationMs}
                  onChange={(e) =>
                    onUpdateConfig((p) => ({
                      ...p,
                      motion: { ...p.motion, durationMs: Number(e.target.value) },
                    }))
                  }
                />
              </label>
            </section>
          </div>
        )}
      </div>
    </aside>
  );
}
