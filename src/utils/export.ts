import JSZip from 'jszip';
import type { LayoutConfig } from '../types/layout';
import { slugify } from './color';

export async function copyToClipboard(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    try {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      const ok = document.execCommand('copy');
      document.body.removeChild(textarea);
      return ok;
    } catch {
      return false;
    }
  }
}

export function downloadTextFile(filename: string, content: string, mimeType = 'text/plain;charset=utf-8'): void {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export async function exportProjectZip(config: LayoutConfig, html: string, css: string): Promise<void> {
  const zip = new JSZip();
  const projectSlug = slugify(config.content.brandName || config.templateId);
  zip.file('index.html', html);
  zip.file('styles.css', css);
  zip.file(
    'README.txt',
    [
      `${config.content.brandName || 'LayoutForge'} — Exported Layout`,
      `Template: ${config.templateId}`,
      `Generated with LayoutForge (HTML5 & CSS3 Layout Generator)`,
      '',
      'How to use:',
      '1. Extract this ZIP archive.',
      '2. Open index.html in any modern web browser.',
      '3. Customize text, links, and styles.css CSS variables as needed.',
      '4. Host for free using GitHub Pages, Netlify, or Vercel.',
    ].join('\n')
  );

  const blob = await zip.generateAsync({ type: 'blob' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `${projectSlug}.zip`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
