import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { TEMPLATES } from '../data/templates';
import type { TemplateId, TemplateMeta } from '../types/layout';
import { TemplateWireframe } from './TemplateWireframe';

interface TemplatesViewProps {
  currentId: TemplateId;
  onUseTemplate: (id: TemplateId) => void;
}

const CATEGORIES: ('All' | TemplateMeta['category'])[] = [
  'All',
  'Core',
  'Marketing',
  'App',
  'Creative',
];

export function TemplatesView({ currentId, onUseTemplate }: TemplatesViewProps) {
  const [category, setCategory] = useState<'All' | TemplateMeta['category']>('All');

  const filtered =
    category === 'All' ? TEMPLATES : TEMPLATES.filter((t) => t.category === category);

  return (
    <main className="page-view">
      <div className="page-view-inner">
        <div className="page-hero">
          <span className="subtle-chip">10 Predefined Layouts</span>
          <h1>Start with a production-ready structure</h1>
          <p>
            Every layout uses semantic HTML5, modern CSS Grid &amp; Flexbox, and clean
            responsive breakpoints ready for customization and export.
          </p>

          <div className="filter-pills" role="group" aria-label="Filter templates by category">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                className={`filter-pill ${category === cat ? 'active' : ''}`}
                onClick={() => setCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="templates-gallery-grid">
          {filtered.map((tpl) => (
            <article
              key={tpl.id}
              className={`gallery-card ${tpl.id === currentId ? 'is-current' : ''}`}
            >
              <div className="gallery-wire">
                <TemplateWireframe id={tpl.id} active={tpl.id === currentId} />
              </div>
              <div className="gallery-card-body">
                <div className="gallery-card-head">
                  <span className="cat-chip">{tpl.category}</span>
                  {tpl.id === currentId && <span className="active-label">Active</span>}
                </div>
                <h2>{tpl.name}</h2>
                <p>{tpl.description}</p>
                <div className="tag-row">
                  {tpl.highlights.map((h) => (
                    <span key={h} className="micro-tag">
                      {h}
                    </span>
                  ))}
                </div>
                <div className="gallery-card-foot">
                  <small>Best for: {tpl.uses}</small>
                  <button
                    type="button"
                    className="btn-compact"
                    onClick={() => onUseTemplate(tpl.id)}
                  >
                    <span>Open</span>
                    <ArrowRight size={13} />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </main>
  );
}
