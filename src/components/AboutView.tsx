import { Code2, Cpu, Keyboard, Layers, Shield, Sparkles } from 'lucide-react';

export function AboutView() {
  return (
    <main className="page-view">
      <div className="page-view-inner about-layout">
        <div className="page-hero">
          <span className="subtle-chip">Project Overview</span>
          <h1>About LayoutForge</h1>
          <p>
            LayoutForge is a beginner-friendly, zero-backend HTML5 &amp; CSS3 layout
            generator designed for rapid prototyping, college demonstrations, and clean
            code export.
          </p>
        </div>

        <div className="about-grid">
          <article className="info-card">
            <Layers size={18} className="accent-icon" />
            <h2>10 Semantic Templates</h2>
            <p>
              From single-column articles and dashboards to landing pages and image
              galleries — all built with responsive CSS Grid and Flexbox.
            </p>
          </article>
          <article className="info-card">
            <Code2 size={18} className="accent-icon" />
            <h2>Prism.js &amp; Live Edit</h2>
            <p>
              Inspect clean, indented HTML and CSS with syntax highlighting, or toggle
              Edit Mode to tweak code directly inside the studio.
            </p>
          </article>
          <article className="info-card">
            <Shield size={18} className="accent-icon" />
            <h2>Sandboxed &amp; Accessible</h2>
            <p>
              Live previews run in an isolated iframe (`sandbox=""`), paired with a
              real WCAG 2.1 contrast and semantic structure checker.
            </p>
          </article>
          <article className="info-card">
            <Sparkles size={18} className="accent-icon" />
            <h2>Advanced Studio Tools</h2>
            <p>
              Drag-and-drop block reordering, gradient generator, smart layout
              suggestions, undo/redo history, LocalStorage projects, and ZIP export.
            </p>
          </article>
        </div>

        <div className="about-two-col">
          <section className="info-card">
            <h2>
              <Cpu size={16} /> Project Specification
            </h2>
            <table className="spec-table">
              <tbody>
                <tr>
                  <th>Project Name</th>
                  <td>LayoutForge (HTML/CSS Layout Generator)</td>
                </tr>
                <tr>
                  <th>Project Type</th>
                  <td>Frontend Web Application</td>
                </tr>
                <tr>
                  <th>Core Stack</th>
                  <td>React, TypeScript, Vite, CSS3, Prism.js, JSZip</td>
                </tr>
                <tr>
                  <th>Storage</th>
                  <td>Browser LocalStorage (no login required)</td>
                </tr>
                <tr>
                  <th>Hosting</th>
                  <td>GitHub Pages ready</td>
                </tr>
              </tbody>
            </table>
          </section>

          <section className="info-card">
            <h2>
              <Keyboard size={16} /> Keyboard Shortcuts
            </h2>
            <ul className="shortcut-list">
              <li>
                <kbd>Ctrl</kbd> + <kbd>Z</kbd>
                <span>Undo last layout change</span>
              </li>
              <li>
                <kbd>Ctrl</kbd> + <kbd>Y</kbd>
                <span>Redo undone change</span>
              </li>
              <li>
                <kbd>Esc</kbd>
                <span>Exit fullscreen preview or close modal</span>
              </li>
            </ul>
          </section>
        </div>
      </div>
    </main>
  );
}
