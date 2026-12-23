import type { CustomBlock, LayoutConfig, ShadowLevel } from '../types/layout';
import { escapeHtml, normalizeHex, sanitizeText } from './color';

export interface GeneratedCode {
  html: string;
  css: string;
  combined: string;
}

function getShadowValue(level: ShadowLevel): string {
  switch (level) {
    case 'none':
      return 'none';
    case 'soft':
      return '0 4px 16px rgba(15, 23, 42, 0.08)';
    case 'medium':
      return '0 10px 28px rgba(15, 23, 42, 0.14)';
    case 'strong':
      return '0 18px 40px rgba(15, 23, 42, 0.22)';
  }
}

export function buildGradientCss(config: LayoutConfig): string {
  const start = normalizeHex(config.gradient.startColor, '#2563eb');
  const end = normalizeHex(config.gradient.endColor, '#06b6d4');
  if (config.gradient.type === 'radial') {
    return `radial-gradient(circle at top left, ${start}, ${end})`;
  }
  const angle = Math.min(360, Math.max(0, Math.round(config.gradient.angle)));
  return `linear-gradient(${angle}deg, ${start}, ${end})`;
}

function makeGallerySvg(label: string, colorA: string, colorB: string, index: number): string {
  const shapes = [
    `<circle cx="280" cy="120" r="78" fill="rgba(255,255,255,0.22)" /><rect x="64" y="160" width="180" height="90" rx="18" fill="rgba(255,255,255,0.16)" />`,
    `<polygon points="200,45 340,220 60,220" fill="rgba(255,255,255,0.2)" /><circle cx="110" cy="95" r="36" fill="rgba(255,255,255,0.18)" />`,
    `<rect x="44" y="60" width="150" height="150" rx="28" fill="rgba(255,255,255,0.18)" /><circle cx="285" cy="180" r="65" fill="rgba(255,255,255,0.22)" />`,
    `<path d="M0 190 Q120 110 240 175 T400 140 L400 260 L0 260 Z" fill="rgba(255,255,255,0.22)" />`,
    `<circle cx="140" cy="130" r="70" fill="rgba(255,255,255,0.16)" /><circle cx="250" cy="130" r="70" fill="rgba(255,255,255,0.16)" />`,
    `<rect x="70" y="55" width="260" height="54" rx="16" fill="rgba(255,255,255,0.2)" /><rect x="70" y="130" width="190" height="54" rx="16" fill="rgba(255,255,255,0.14)" />`,
  ];
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 260'><defs><linearGradient id='g${index}' x1='0' y1='0' x2='1' y2='1'><stop offset='0%' stop-color='${colorA}'/><stop offset='100%' stop-color='${colorB}'/></linearGradient></defs><rect width='400' height='260' fill='url(#g${index})'/>${shapes[index % shapes.length]}<text x='24' y='238' fill='rgba(255,255,255,0.92)' font-family='sans-serif' font-size='18' font-weight='600'>${label}</text></svg>`;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

function renderCustomBlock(block: CustomBlock, animClass: string): string {
  const title = escapeHtml(sanitizeText(block.title));
  const subtitle = escapeHtml(sanitizeText(block.subtitle));
  const btn = escapeHtml(sanitizeText(block.buttonText));

  switch (block.type) {
    case 'hero':
      return `    <section class="hero custom-block ${animClass}">
      <div class="container hero-inner">
        <h2>${title}</h2>
        <p class="lead">${subtitle}</p>
        <a href="#top" class="btn btn-primary">${btn}</a>
      </div>
    </section>`;
    case 'features':
      return `    <section class="section custom-block ${animClass}">
      <div class="container">
        <div class="section-head">
          <h2>${title}</h2>
          <p class="muted">${subtitle}</p>
        </div>
        <div class="card-grid cols-3">
          <article class="card"><h3>Semantic Markup</h3><p class="muted">Clean HTML5 tags structured for accessibility and SEO.</p></article>
          <article class="card"><h3>Responsive Grids</h3><p class="muted">Fluid CSS Grid and Flexbox rules adapt to every screen size.</p></article>
          <article class="card"><h3>Zero Overhead</h3><p class="muted">Pure CSS variables with no heavy runtime framework required.</p></article>
        </div>
      </div>
    </section>`;
    case 'stats':
      return `    <section class="section custom-block ${animClass}">
      <div class="container">
        <div class="section-head">
          <h2>${title}</h2>
          <p class="muted">${subtitle}</p>
        </div>
        <div class="stats-grid">
          <div class="card stat-card"><strong class="stat-value">10+</strong><span class="muted">Ready Layouts</span></div>
          <div class="card stat-card"><strong class="stat-value">100%</strong><span class="muted">Responsive CSS</span></div>
          <div class="card stat-card"><strong class="stat-value">AA+</strong><span class="muted">Contrast Tested</span></div>
        </div>
      </div>
    </section>`;
    case 'testimonial':
      return `    <section class="section custom-block ${animClass}">
      <div class="container">
        <blockquote class="card quote-card">
          <p class="quote-text">${title}</p>
          <footer class="muted">${subtitle}</footer>
        </blockquote>
      </div>
    </section>`;
    case 'cta':
      return `    <section class="section custom-block ${animClass}">
      <div class="container">
        <div class="cta-banner">
          <div>
            <h2>${title}</h2>
            <p class="muted">${subtitle}</p>
          </div>
          <a href="#top" class="btn btn-primary">${btn}</a>
        </div>
      </div>
    </section>`;
    case 'newsletter':
      return `    <section class="section custom-block ${animClass}">
      <div class="container">
        <div class="card newsletter-card">
          <h2>${title}</h2>
          <p class="muted">${subtitle}</p>
          <form class="newsletter-form" action="#" method="post">
            <label class="sr-only" for="email-${block.id}">Email address</label>
            <input id="email-${block.id}" type="email" placeholder="you@example.com" required />
            <button type="submit" class="btn btn-primary">${btn}</button>
          </form>
        </div>
      </div>
    </section>`;
    case 'contact':
      return `    <section class="section custom-block ${animClass}">
      <div class="container">
        <div class="card contact-card">
          <h2>${title}</h2>
          <p class="muted">${subtitle}</p>
          <form class="contact-form" action="#" method="post">
            <div class="form-row">
              <input type="text" placeholder="Your name" aria-label="Your name" required />
              <input type="email" placeholder="Your email" aria-label="Your email" required />
            </div>
            <textarea rows="3" placeholder="Write your message..." aria-label="Message" required></textarea>
            <button type="submit" class="btn btn-primary">${btn}</button>
          </form>
        </div>
      </div>
    </section>`;
  }
}

export function generateHtml(config: LayoutConfig): string {
  const brand = escapeHtml(sanitizeText(config.content.brandName || 'LayoutForge'));
  const title = escapeHtml(sanitizeText(config.content.pageTitle || 'Welcome'));
  const tagline = escapeHtml(sanitizeText(config.content.tagline || 'Modern responsive web layout.'));
  const cta = escapeHtml(sanitizeText(config.content.ctaLabel || 'Get Started'));
  const footer = escapeHtml(sanitizeText(config.content.footerText || '© 2026 LayoutForge.'));
  const animClass = config.motion.entranceAnimation !== 'none' ? 'animate-in' : '';
  const colsClass = `cols-${config.columnsCount}`;

  const navbar = config.showNavbar
    ? `  <header class="site-header" id="top">
    <div class="container nav-inner">
      <a href="#top" class="brand">${brand}</a>
      <nav aria-label="Primary navigation">
        <ul class="nav-links">
          <li><a href="#main">Home</a></li>
          <li><a href="#features">Features</a></li>
          <li><a href="#about">About</a></li>
          <li><a href="#contact" class="btn btn-primary btn-sm">${cta}</a></li>
        </ul>
      </nav>
    </div>
  </header>\n\n`
    : '';

  const footerHtml = config.showFooter
    ? `\n  <footer class="site-footer" id="contact">
    <div class="container footer-inner">
      <p>${footer}</p>
      <div class="footer-links">
        <a href="#top">Back to top</a>
        <a href="#features">Documentation</a>
      </div>
    </div>
  </footer>`
    : '';

  const extraBlocks = config.blocks
    .filter((b) => b.enabled)
    .map((b) => renderCustomBlock(b, animClass))
    .join('\n\n');

  let mainContent = '';

  switch (config.templateId) {
    case 'single-column':
      mainContent = `  <main id="main" class="section">
    <article class="container single-col ${animClass}">
      <span class="eyebrow">Editorial Layout</span>
      <h1>${title}</h1>
      <p class="lead">${tagline}</p>
      <div class="card article-body">
        <h2>Why clean layout structure matters</h2>
        <p class="muted">Single-column layouts keep reading width comfortable and eliminate visual noise. Ideal for essays, documentation, tutorials, and project reports.</p>
        <p class="muted">Using semantic HTML5 landmarks like header, main, article, and footer ensures strong accessibility and effortless maintenance.</p>
        <a href="#features" class="btn btn-primary">${cta}</a>
      </div>
    </article>
  </main>`;
      break;

    case 'two-column':
      mainContent = `  <main id="main" class="section">
    <div class="container two-col ${animClass}">
      <article class="card">
        <span class="eyebrow">Primary Column</span>
        <h1>${title}</h1>
        <p class="lead">${tagline}</p>
        <p class="muted">This primary column spans two-thirds of the desktop grid, giving rich room for tutorials, articles, or product details while automatically stacking on smaller devices.</p>
        <div class="action-row">
          <a href="#features" class="btn btn-primary">${cta}</a>
          <a href="#about" class="btn btn-outline">Learn More</a>
        </div>
      </article>
      <aside class="card" id="about">
        <h2>Quick Summary</h2>
        <ul class="clean-list muted">
          <li>Built with responsive CSS Grid</li>
          <li>Zero external layout dependencies</li>
          <li>Automatic mobile stacking below 768px</li>
          <li>Accessible heading hierarchy</li>
        </ul>
      </aside>
    </div>
  </main>`;
      break;

    case 'three-column':
      mainContent = `  <main id="main" class="section">
    <div class="container ${animClass}">
      <div class="section-head center">
        <span class="eyebrow">Three-Column Grid</span>
        <h1>${title}</h1>
        <p class="lead">${tagline}</p>
      </div>
      <div class="card-grid cols-3" id="features">
        <article class="card">
          <h3>01. Structure</h3>
          <p class="muted">Organize key ideas into equal-height semantic cards powered by CSS Grid.</p>
          <a href="#top" class="btn btn-outline btn-sm">Explore</a>
        </article>
        <article class="card">
          <h3>02. Customize</h3>
          <p class="muted">Tune colors, spacing, typography, and shadows with reusable CSS variables.</p>
          <a href="#top" class="btn btn-primary btn-sm">${cta}</a>
        </article>
        <article class="card">
          <h3>03. Export</h3>
          <p class="muted">Download clean HTML5 and CSS3 files ready to host on GitHub Pages.</p>
          <a href="#top" class="btn btn-outline btn-sm">Download</a>
        </article>
      </div>
    </div>
  </main>`;
      break;

    case 'navbar-cards':
      mainContent = `  <main id="main" class="section">
    <div class="container ${animClass}">
      <div class="section-head">
        <h1>${title}</h1>
        <p class="lead">${tagline}</p>
      </div>
      <div class="card-grid ${colsClass}" id="features">
        <article class="card"><span class="badge">Module 1</span><h3>Flexbox Navigation</h3><p class="muted">Aligned header links that stay balanced across desktop and tablet screens.</p><a href="#top" class="btn btn-primary btn-sm">Open</a></article>
        <article class="card"><span class="badge">Module 2</span><h3>Responsive Cards</h3><p class="muted">Auto-fitting CSS Grid tiles maintain crisp gaps without manual media rules.</p><a href="#top" class="btn btn-outline btn-sm">Open</a></article>
        <article class="card"><span class="badge">Module 3</span><h3>Design Tokens</h3><p class="muted">Centralized CSS custom properties simplify light and dark theme styling.</p><a href="#top" class="btn btn-outline btn-sm">Open</a></article>
        <article class="card"><span class="badge">Module 4</span><h3>Accessible Forms</h3><p class="muted">Proper labels, visible focus states, and strong WCAG contrast ratios.</p><a href="#top" class="btn btn-outline btn-sm">Open</a></article>
        <article class="card"><span class="badge">Module 5</span><h3>Smooth Motion</h3><p class="muted">Hardware-accelerated hover effects respecting prefers-reduced-motion.</p><a href="#top" class="btn btn-outline btn-sm">Open</a></article>
        <article class="card"><span class="badge">Module 6</span><h3>Clean Export</h3><p class="muted">Readable, properly indented code ready for any college or client demo.</p><a href="#top" class="btn btn-outline btn-sm">Open</a></article>
      </div>
    </div>
  </main>`;
      break;

    case 'sidebar-content':
      mainContent = `  <main id="main" class="section">
    <div class="container sidebar-layout ${animClass}">
      <aside class="card sidebar-panel" aria-label="Sidebar navigation">
        <h2>Navigation</h2>
        <nav>
          <ul class="sidebar-links">
            <li><a href="#overview" class="active">Overview</a></li>
            <li><a href="#getting-started">Getting Started</a></li>
            <li><a href="#components">Components</a></li>
            <li><a href="#themes">Themes & Tokens</a></li>
            <li><a href="#deploy">Deployment</a></li>
          </ul>
        </nav>
      </aside>
      <section class="sidebar-main" id="overview">
        <div class="card">
          <span class="eyebrow">Documentation Workspace</span>
          <h1>${title}</h1>
          <p class="lead">${tagline}</p>
          <a href="#getting-started" class="btn btn-primary">${cta}</a>
        </div>
        <div class="card-grid cols-2" id="getting-started">
          <article class="card"><h3>Quick Setup</h3><p class="muted">Drop index.html and styles.css into any folder and open them in your browser.</p></article>
          <article class="card"><h3>Modular Sections</h3><p class="muted">Extend this workspace by adding cards, tables, or custom blocks seamlessly.</p></article>
        </div>
      </section>
    </div>
  </main>`;
      break;

    case 'header-content-footer':
      mainContent = `  <main id="main" class="section flex-grow">
    <div class="container ${animClass}">
      <div class="card center-box">
        <span class="eyebrow">Classic Semantic Shell</span>
        <h1>${title}</h1>
        <p class="lead">${tagline}</p>
        <div class="action-row center-row">
          <a href="#features" class="btn btn-primary">${cta}</a>
          <a href="#about" class="btn btn-outline">View Spec</a>
        </div>
      </div>
      <div class="card-grid cols-2 section-sm" id="features">
        <article class="card"><h3>Sticky Footer</h3><p class="muted">Flexbox column layout pushes the footer cleanly to the bottom even on short pages.</p></article>
        <article class="card" id="about"><h3>Clear Landmarks</h3><p class="muted">Uses header, main, section, and footer elements for screen-reader clarity.</p></article>
      </div>
    </div>
  </main>`;
      break;

    case 'landing-page':
      mainContent = `  <main id="main">
    <section class="hero ${animClass}">
      <div class="container hero-inner">
        <span class="eyebrow eyebrow-hero">Launch Faster</span>
        <h1>${title}</h1>
        <p class="lead">${tagline}</p>
        <div class="action-row center-row">
          <a href="#features" class="btn btn-primary">${cta}</a>
          <a href="#about" class="btn btn-outline btn-hero-outline">Explore Layouts</a>
        </div>
      </div>
    </section>

    <section class="section" id="features">
      <div class="container ${animClass}">
        <div class="section-head center">
          <h2>Everything you need to design faster</h2>
          <p class="muted">Crafted with modern CSS Grid, Flexbox, and accessible color palettes.</p>
        </div>
        <div class="card-grid ${colsClass}">
          <article class="card"><h3>Live Preview</h3><p class="muted">See every color, font, and spacing tweak reflected instantly across screen sizes.</p></article>
          <article class="card"><h3>Clean Code</h3><p class="muted">Export well-indented HTML5 and CSS3 files with zero unnecessary dependencies.</p></article>
          <article class="card"><h3>Accessible Defaults</h3><p class="muted">Check WCAG contrast ratios and semantic structure before you publish.</p></article>
        </div>
      </div>
    </section>

    <section class="section-sm" id="about">
      <div class="container">
        <div class="cta-banner">
          <div>
            <h2>Ready to build your website?</h2>
            <p class="muted">Download your HTML and CSS files and deploy in minutes on GitHub Pages.</p>
          </div>
          <a href="#top" class="btn btn-primary">${cta}</a>
        </div>
      </div>
    </section>
  </main>`;
      break;

    case 'image-gallery': {
      const p1 = normalizeHex(config.colors.primary, '#2563eb');
      const p2 = normalizeHex(config.gradient.endColor, '#06b6d4');
      const items = [
        { title: 'Coastal Horizon', a: p1, b: p2 },
        { title: 'Geometric Dusk', a: '#7c3aed', b: '#ec4899' },
        { title: 'Emerald Ridge', a: '#059669', b: '#0ea5e9' },
        { title: 'Amber Valley', a: '#d97706', b: '#ef4444' },
        { title: 'Midnight Grid', a: '#1e293b', b: '#4f46e5' },
        { title: 'Nordic Light', a: '#0284c7', b: '#2dd4bf' },
      ];
      const figures = items
        .map(
          (item, i) => `        <figure class="card gallery-item">
          <img src="${makeGallerySvg(item.title, item.a, item.b, i)}" alt="${item.title} abstract gradient artwork" loading="lazy" />
          <figcaption><strong>${item.title}</strong><span class="muted">Digital study · 0${i + 1}</span></figcaption>
        </figure>`
        )
        .join('\n');
      mainContent = `  <main id="main" class="section">
    <div class="container ${animClass}">
      <div class="section-head">
        <span class="eyebrow">Visual Showcase</span>
        <h1>${title}</h1>
        <p class="lead">${tagline}</p>
      </div>
      <div class="gallery-grid ${colsClass}" id="features">
${figures}
      </div>
    </div>
  </main>`;
      break;
    }

    case 'dashboard':
      mainContent = `  <main id="main" class="section">
    <div class="container dashboard-layout ${animClass}">
      <aside class="card sidebar-panel" aria-label="Dashboard navigation">
        <h2>${brand}</h2>
        <nav>
          <ul class="sidebar-links">
            <li><a href="#overview" class="active">Overview</a></li>
            <li><a href="#analytics">Analytics</a></li>
            <li><a href="#projects">Projects</a></li>
            <li><a href="#team">Team</a></li>
            <li><a href="#settings">Settings</a></li>
          </ul>
        </nav>
      </aside>
      <section class="dashboard-main" id="overview">
        <div class="dash-header">
          <div>
            <h1>Dashboard Overview</h1>
            <p class="muted">${tagline}</p>
          </div>
          <a href="#projects" class="btn btn-primary btn-sm">${cta}</a>
        </div>
        <div class="stats-grid cols-4" id="analytics">
          <article class="card stat-card"><span class="muted">Active Users</span><strong class="stat-value">12,480</strong><span class="badge">+14.2%</span></article>
          <article class="card stat-card"><span class="muted">Page Views</span><strong class="stat-value">84.3k</strong><span class="badge">+9.8%</span></article>
          <article class="card stat-card"><span class="muted">Conversion</span><strong class="stat-value">4.6%</strong><span class="badge">+1.1%</span></article>
          <article class="card stat-card"><span class="muted">Avg. Latency</span><strong class="stat-value">142ms</strong><span class="badge">Optimal</span></article>
        </div>
        <div class="dash-panels">
          <article class="card">
            <h2>Weekly Activity</h2>
            <div class="bar-chart" role="img" aria-label="Bar chart showing weekly activity from Monday to Sunday">
              <div class="bar-col"><span style="height: 45%"></span><small>Mon</small></div>
              <div class="bar-col"><span style="height: 68%"></span><small>Tue</small></div>
              <div class="bar-col"><span style="height: 55%"></span><small>Wed</small></div>
              <div class="bar-col"><span style="height: 82%"></span><small>Thu</small></div>
              <div class="bar-col"><span style="height: 92%"></span><small>Fri</small></div>
              <div class="bar-col"><span style="height: 60%"></span><small>Sat</small></div>
              <div class="bar-col"><span style="height: 74%"></span><small>Sun</small></div>
            </div>
          </article>
          <article class="card" id="projects">
            <h2>Recent Projects</h2>
            <div class="table-wrap">
              <table>
                <thead>
                  <tr><th>Project</th><th>Status</th><th>Updated</th></tr>
                </thead>
                <tbody>
                  <tr><td>Landing Refresh</td><td><span class="badge">Live</span></td><td class="muted">2h ago</td></tr>
                  <tr><td>Mobile Navigation</td><td><span class="badge">Review</span></td><td class="muted">5h ago</td></tr>
                  <tr><td>Theme Tokens</td><td><span class="badge">Done</span></td><td class="muted">1d ago</td></tr>
                </tbody>
              </table>
            </div>
          </article>
        </div>
      </section>
    </div>
  </main>`;
      break;

    case 'portfolio':
      mainContent = `  <main id="main">
    <section class="hero ${animClass}">
      <div class="container hero-inner">
        <span class="eyebrow eyebrow-hero">Available for Projects</span>
        <h1>${title}</h1>
        <p class="lead">${tagline}</p>
        <div class="action-row center-row">
          <a href="#work" class="btn btn-primary">${cta}</a>
          <a href="#skills" class="btn btn-outline btn-hero-outline">Skills & Stack</a>
        </div>
      </div>
    </section>

    <section class="section" id="work">
      <div class="container ${animClass}">
        <div class="section-head">
          <h2>Selected Work</h2>
          <p class="muted">Recent frontend experiments and engineering builds.</p>
        </div>
        <div class="card-grid ${colsClass}">
          <article class="card"><span class="badge">HTML / CSS</span><h3>Design System Kit</h3><p class="muted">Accessible component library powered by CSS custom properties.</p><a href="#top" class="btn btn-outline btn-sm">Case Study</a></article>
          <article class="card"><span class="badge">JavaScript</span><h3>Task Flow App</h3><p class="muted">Keyboard-first planner storing tasks securely in LocalStorage.</p><a href="#top" class="btn btn-outline btn-sm">Case Study</a></article>
          <article class="card"><span class="badge">Responsive UI</span><h3>Campus Event Hub</h3><p class="muted">Fast, mobile-friendly portal built for college tech festivals.</p><a href="#top" class="btn btn-outline btn-sm">Case Study</a></article>
        </div>
      </div>
    </section>

    <section class="section-sm" id="skills">
      <div class="container">
        <div class="card skills-card">
          <h2>Core Skills</h2>
          <div class="tag-list">
            <span class="tag">HTML5</span>
            <span class="tag">CSS3</span>
            <span class="tag">CSS Grid</span>
            <span class="tag">Flexbox</span>
            <span class="tag">JavaScript</span>
            <span class="tag">Accessibility</span>
            <span class="tag">Git & GitHub</span>
          </div>
        </div>
      </div>
    </section>
  </main>`;
      break;
  }

  const extraSection = extraBlocks ? `\n\n  <!-- Added Drag & Drop Blocks -->\n  <div class="extra-blocks">\n${extraBlocks}\n  </div>` : '';

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${brand} — ${title}</title>
  <link rel="stylesheet" href="styles.css" />
</head>
<body>
${navbar}${mainContent}${extraSection}
${footerHtml}
</body>
</html>
`;
}

export function generateCss(config: LayoutConfig): string {
  const c = config.colors;
  const bg = normalizeHex(c.background, '#f8fafc');
  const surface = normalizeHex(c.surface, '#ffffff');
  const text = normalizeHex(c.text, '#0f172a');
  const muted = normalizeHex(c.mutedText, '#475569');
  const primary = normalizeHex(c.primary, '#2563eb');
  const btnText = normalizeHex(c.buttonText, '#ffffff');
  const border = normalizeHex(c.border, '#e2e8f0');

  const gradientCss = buildGradientCss(config);
  const useHeroGradient = config.gradient.enabled && config.gradient.target === 'hero';
  const useBtnGradient = config.gradient.enabled && config.gradient.target === 'button';
  const useBgGradient = config.gradient.enabled && config.gradient.target === 'background';

  const duration = Math.min(900, Math.max(100, Math.round(config.motion.durationMs)));

  const hoverRule = (() => {
    switch (config.motion.hoverEffect) {
      case 'lift':
        return `transform: translateY(-4px); box-shadow: 0 14px 30px rgba(15, 23, 42, 0.14);`;
      case 'glow':
        return `box-shadow: 0 0 0 2px var(--color-primary), 0 10px 26px rgba(37, 99, 235, 0.25);`;
      case 'scale':
        return `transform: scale(1.02);`;
      case 'border-accent':
        return `border-color: var(--color-primary);`;
      default:
        return `/* No hover animation selected */`;
    }
  })();

  const entranceKeyframes = (() => {
    switch (config.motion.entranceAnimation) {
      case 'fade-in':
        return `@keyframes enterAnim {\n  from { opacity: 0; }\n  to { opacity: 1; }\n}`;
      case 'slide-up':
        return `@keyframes enterAnim {\n  from { opacity: 0; transform: translateY(16px); }\n  to { opacity: 1; transform: translateY(0); }\n}`;
      case 'zoom-subtle':
        return `@keyframes enterAnim {\n  from { opacity: 0; transform: scale(0.97); }\n  to { opacity: 1; transform: scale(1); }\n}`;
      default:
        return '';
    }
  })();

  return `/* Generated by LayoutForge — Clean HTML5 & CSS3 */
:root {
  --color-bg: ${bg};
  --color-surface: ${surface};
  --color-text: ${text};
  --color-muted: ${muted};
  --color-primary: ${primary};
  --color-btn-text: ${btnText};
  --color-border: ${border};
  --font-family: ${config.typography.fontFamily};
  --font-size-base: ${config.typography.fontSize}px;
  --line-height: ${config.typography.lineHeight};
  --heading-weight: ${config.typography.headingWeight};
  --container-max: ${config.spacing.maxWidth}px;
  --space-margin: ${config.spacing.containerMargin}px;
  --space-section: ${config.spacing.sectionPadding}px;
  --space-card: ${config.spacing.cardPadding}px;
  --space-gap: ${config.spacing.gap}px;
  --radius: ${config.spacing.borderRadius}px;
  --shadow: ${getShadowValue(config.spacing.shadow)};
  --transition: ${duration}ms ease;
}

*,
*::before,
*::after {
  box-sizing: border-box;
}

html {
  scroll-behavior: smooth;
}

body {
  margin: 0;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  font-family: var(--font-family);
  font-size: var(--font-size-base);
  line-height: var(--line-height);
  color: var(--color-text);
  background: ${useBgGradient ? gradientCss : 'var(--color-bg)'};
}

h1, h2, h3 {
  margin: 0 0 0.6em;
  font-weight: var(--heading-weight);
  line-height: 1.2;
  letter-spacing: -0.02em;
}

h1 {
  font-size: clamp(1.85rem, 3.6vw, 2.75rem);
}

h2 {
  font-size: clamp(1.35rem, 2.4vw, 1.8rem);
}

p {
  margin: 0 0 1em;
}

a {
  color: inherit;
  text-decoration: none;
}

img {
  display: block;
  max-width: 100%;
  height: auto;
}

.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip: rect(0 0 0 0);
  white-space: nowrap;
}

.container {
  width: min(100% - var(--space-margin) * 2, var(--container-max));
  margin-inline: auto;
}

.flex-grow {
  flex: 1;
}

.muted {
  color: var(--color-muted);
}

.lead {
  font-size: 1.08em;
  color: var(--color-muted);
  max-width: 62ch;
}

.eyebrow {
  display: inline-block;
  margin-bottom: 0.75rem;
  font-size: 0.78rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--color-primary);
}

.badge {
  display: inline-flex;
  align-items: center;
  width: fit-content;
  margin-bottom: 0.65rem;
  padding: 0.25rem 0.6rem;
  border-radius: 999px;
  font-size: 0.75rem;
  font-weight: 600;
  color: var(--color-primary);
  background: color-mix(in srgb, var(--color-primary) 12%, transparent);
}

/* Header & Navigation */
.site-header {
  position: sticky;
  top: 0;
  z-index: 20;
  background: color-mix(in srgb, var(--color-surface) 92%, transparent);
  backdrop-filter: blur(10px);
  border-bottom: 1px solid var(--color-border);
}

.nav-inner {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  padding: 0.9rem 0;
}

.brand {
  font-size: 1.15rem;
  font-weight: 800;
  letter-spacing: -0.02em;
}

.nav-links {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 1.1rem;
  list-style: none;
  margin: 0;
  padding: 0;
}

.nav-links a {
  font-size: 0.92rem;
  font-weight: 500;
  transition: color var(--transition);
}

.nav-links a:hover:not(.btn) {
  color: var(--color-primary);
}

/* Buttons */
.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.45rem;
  padding: 0.7rem 1.25rem;
  border-radius: calc(var(--radius) * 0.75);
  border: 1px solid transparent;
  font-family: inherit;
  font-size: 0.94rem;
  font-weight: 600;
  cursor: pointer;
  transition: transform var(--transition), box-shadow var(--transition), opacity var(--transition), border-color var(--transition);
}

.btn-sm {
  padding: 0.48rem 0.9rem;
  font-size: 0.85rem;
}

.btn-primary {
  background: ${useBtnGradient ? gradientCss : 'var(--color-primary)'};
  color: var(--color-btn-text);
}

.btn-primary:hover {
  opacity: 0.92;
  transform: translateY(-1px);
}

.btn-outline {
  border-color: var(--color-border);
  background: var(--color-surface);
  color: var(--color-text);
}

.btn-outline:hover {
  border-color: var(--color-primary);
  color: var(--color-primary);
}

/* Sections & Cards */
.section {
  padding: var(--space-section) 0;
}

.section-sm {
  padding: calc(var(--space-section) * 0.65) 0;
}

.section-head {
  margin-bottom: calc(var(--space-gap) * 1.15);
}

.section-head.center {
  text-align: center;
}

.section-head.center .lead {
  margin-inline: auto;
}

.card {
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius);
  padding: var(--space-card);
  box-shadow: var(--shadow);
  transition: transform var(--transition), box-shadow var(--transition), border-color var(--transition);
}

.card:hover {
  ${hoverRule}
}

/* Hero */
.hero {
  padding: calc(var(--space-section) * 1.45) 0;
  ${useHeroGradient ? `background: ${gradientCss};\n  color: #ffffff;` : `background: var(--color-surface);\n  border-bottom: 1px solid var(--color-border);`}
}

.hero-inner {
  text-align: center;
  max-width: 780px;
}

.hero-inner .lead {
  margin-inline: auto;
  ${useHeroGradient ? 'color: rgba(255, 255, 255, 0.9);' : ''}
}

${
  useHeroGradient
    ? `.eyebrow-hero {\n  color: rgba(255, 255, 255, 0.92);\n  background: rgba(255, 255, 255, 0.16);\n  padding: 0.25rem 0.7rem;\n  border-radius: 999px;\n}\n\n.btn-hero-outline {\n  background: rgba(255, 255, 255, 0.14);\n  border-color: rgba(255, 255, 255, 0.45);\n  color: #ffffff;\n}\n\n.btn-hero-outline:hover {\n  background: rgba(255, 255, 255, 0.24);\n  color: #ffffff;\n}`
    : ''
}

.action-row {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
  margin-top: 1.25rem;
}

.center-row {
  justify-content: center;
}

/* Grid Architectures */
.single-col {
  max-width: 760px;
}

.article-body {
  margin-top: 1.25rem;
}

.two-col {
  display: grid;
  grid-template-columns: minmax(0, 2fr) minmax(0, 1fr);
  gap: var(--space-gap);
  align-items: start;
}

.card-grid,
.gallery-grid {
  display: grid;
  gap: var(--space-gap);
}

.cols-2 {
  grid-template-columns: repeat(2, minmax(0, 1fr));
}

.cols-3 {
  grid-template-columns: repeat(3, minmax(0, 1fr));
}

.cols-4 {
  grid-template-columns: repeat(4, minmax(0, 1fr));
}

.sidebar-layout,
.dashboard-layout {
  display: grid;
  grid-template-columns: 240px minmax(0, 1fr);
  gap: var(--space-gap);
  align-items: start;
}

.sidebar-main,
.dashboard-main {
  display: grid;
  gap: var(--space-gap);
}

.sidebar-links {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  gap: 0.35rem;
}

.sidebar-links a {
  display: block;
  padding: 0.55rem 0.75rem;
  border-radius: calc(var(--radius) * 0.65);
  color: var(--color-muted);
  font-weight: 500;
  transition: background var(--transition), color var(--transition);
}

.sidebar-links a:hover,
.sidebar-links a.active {
  background: color-mix(in srgb, var(--color-primary) 12%, transparent);
  color: var(--color-primary);
}

.clean-list {
  margin: 0;
  padding-left: 1.2rem;
  display: grid;
  gap: 0.5rem;
}

.center-box {
  text-align: center;
  padding: calc(var(--space-card) * 1.4);
}

.center-box .lead {
  margin-inline: auto;
}

/* Gallery */
.gallery-item {
  padding: 0;
  overflow: hidden;
}

.gallery-item img {
  width: 100%;
  aspect-ratio: 16 / 10;
  object-fit: cover;
  transition: transform 320ms ease;
}

.gallery-item:hover img {
  transform: scale(1.04);
}

.gallery-item figcaption {
  padding: 0.9rem 1rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 0.5rem;
  font-size: 0.92rem;
}

/* Dashboard */
.dash-header {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 1rem;
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: var(--space-gap);
}

.stats-grid.cols-4 {
  grid-template-columns: repeat(4, minmax(0, 1fr));
}

.stat-card {
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
}

.stat-value {
  font-size: 1.7rem;
  font-weight: 800;
  letter-spacing: -0.02em;
}

.dash-panels {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: var(--space-gap);
}

.bar-chart {
  height: 170px;
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  gap: 0.65rem;
  align-items: end;
  padding-top: 1rem;
}

.bar-col {
  height: 100%;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  align-items: center;
  gap: 0.35rem;
}

.bar-col span {
  width: 100%;
  max-width: 34px;
  border-radius: 6px 6px 0 0;
  background: var(--color-primary);
}

.bar-col small {
  color: var(--color-muted);
  font-size: 0.72rem;
}

.table-wrap {
  overflow-x: auto;
}

table {
  width: 100%;
  border-collapse: collapse;
  font-size: 0.9rem;
}

th, td {
  text-align: left;
  padding: 0.6rem 0.5rem;
  border-bottom: 1px solid var(--color-border);
}

/* Blocks & Forms */
.cta-banner {
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius);
  padding: calc(var(--space-card) * 1.25);
  box-shadow: var(--shadow);
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 1.25rem;
}

.quote-card {
  text-align: center;
  padding: calc(var(--space-card) * 1.4);
}

.quote-text {
  font-size: 1.35rem;
  font-weight: 600;
  margin-bottom: 0.75rem;
}

.newsletter-form,
.form-row {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
  margin-top: 1rem;
}

.contact-form {
  display: grid;
  gap: 0.75rem;
}

input,
textarea {
  flex: 1;
  min-width: 180px;
  padding: 0.7rem 0.9rem;
  border-radius: calc(var(--radius) * 0.65);
  border: 1px solid var(--color-border);
  background: var(--color-bg);
  color: var(--color-text);
  font-family: inherit;
  font-size: 0.94rem;
}

input:focus,
textarea:focus {
  outline: 2px solid var(--color-primary);
  outline-offset: 1px;
}

.tag-list {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.tag {
  padding: 0.4rem 0.85rem;
  border-radius: 999px;
  border: 1px solid var(--color-border);
  background: var(--color-bg);
  font-size: 0.85rem;
  font-weight: 600;
}

/* Footer */
.site-footer {
  margin-top: auto;
  border-top: 1px solid var(--color-border);
  background: var(--color-surface);
  padding: 1.25rem 0;
  color: var(--color-muted);
  font-size: 0.88rem;
}

.footer-inner {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
}

.footer-links {
  display: flex;
  gap: 1rem;
}

/* Entrance Animation */
${entranceKeyframes}
${
  config.motion.entranceAnimation !== 'none'
    ? `.animate-in {\n  animation: enterAnim ${Math.max(duration, 280)}ms ease both;\n}`
    : ''
}

@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    transition-duration: 0.01ms !important;
  }
}

/* Responsive Breakpoints */
@media (max-width: 960px) {
  .cols-4,
  .stats-grid.cols-4 {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
  .cols-3,
  .dash-panels {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 720px) {
  .two-col,
  .sidebar-layout,
  .dashboard-layout,
  .cols-2,
  .cols-3,
  .cols-4,
  .stats-grid,
  .stats-grid.cols-4,
  .dash-panels {
    grid-template-columns: 1fr;
  }

  .nav-inner {
    flex-direction: column;
    align-items: flex-start;
  }

  .nav-links {
    gap: 0.75rem;
  }
}
`;
}

export function generateCombinedHtml(html: string, css: string): string {
  const withoutStylesheetLink = html.replace(
    /^\s*<link\s+rel="stylesheet"\s+href="styles\.css"\s*\/?>\s*$/m,
    `  <style>\n${css
      .split('\n')
      .map((line) => (line.length ? `    ${line}` : ''))
      .join('\n')}\n  </style>`
  );
  return withoutStylesheetLink;
}

export function generateCode(config: LayoutConfig): GeneratedCode {
  const html = generateHtml(config);
  const css = generateCss(config);
  const combined = generateCombinedHtml(html, css);
  return { html, css, combined };
}
