import { useEffect, useState } from 'react';
import {
  Maximize2,
  Minimize2,
  Monitor,
  RefreshCw,
  ShieldCheck,
  Smartphone,
  Tablet,
} from 'lucide-react';
import type { DeviceMode } from '../types/layout';

interface PreviewPanelProps {
  srcDoc: string;
  device: DeviceMode;
  onDeviceChange: (mode: DeviceMode) => void;
  templateName: string;
  isEditedCode: boolean;
}

const DEVICE_CONFIG: Record<DeviceMode, { label: string; width: string; badge: string }> = {
  desktop: { label: 'Desktop', width: '100%', badge: 'Fluid 100%' },
  tablet: { label: 'Tablet', width: '768px', badge: '768px' },
  mobile: { label: 'Mobile', width: '375px', badge: '375px' },
};

export function PreviewPanel({
  srcDoc,
  device,
  onDeviceChange,
  templateName,
  isEditedCode,
}: PreviewPanelProps) {
  const [fullscreen, setFullscreen] = useState(false);
  const [frameKey, setFrameKey] = useState(0);

  useEffect(() => {
    if (!fullscreen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setFullscreen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [fullscreen]);

  const frameContent = (
    <section className={`preview-panel ${fullscreen ? 'is-fullscreen' : ''}`} aria-label="Interactive live preview">
      <div className="panel-header preview-header">
        <div className="preview-title-row">
          <span className="status-dot" aria-hidden="true" />
          <span className="panel-title">Live Preview</span>
          <span className="subtle-chip">{templateName}</span>
          {isEditedCode && <span className="edited-chip">Custom Code</span>}
        </div>

        <div className="device-switcher" role="group" aria-label="Responsive preview size">
          <button
            type="button"
            className={`seg-btn ${device === 'desktop' ? 'active' : ''}`}
            onClick={() => onDeviceChange('desktop')}
            title="Desktop view"
            aria-label="Desktop view"
          >
            <Monitor size={14} />
          </button>
          <button
            type="button"
            className={`seg-btn ${device === 'tablet' ? 'active' : ''}`}
            onClick={() => onDeviceChange('tablet')}
            title="Tablet view (768px)"
            aria-label="Tablet view"
          >
            <Tablet size={14} />
          </button>
          <button
            type="button"
            className={`seg-btn ${device === 'mobile' ? 'active' : ''}`}
            onClick={() => onDeviceChange('mobile')}
            title="Mobile view (375px)"
            aria-label="Mobile view"
          >
            <Smartphone size={14} />
          </button>
        </div>

        <div className="preview-tools">
          <span className="dim-badge hide-sm">{DEVICE_CONFIG[device].badge}</span>
          <button
            type="button"
            className="icon-btn-sm"
            onClick={() => setFrameKey((k) => k + 1)}
            title="Reload preview"
            aria-label="Reload preview"
          >
            <RefreshCw size={14} />
          </button>
          <button
            type="button"
            className="icon-btn-sm"
            onClick={() => setFullscreen((f) => !f)}
            title={fullscreen ? 'Exit fullscreen (Esc)' : 'Fullscreen preview'}
            aria-label={fullscreen ? 'Exit fullscreen preview' : 'Open fullscreen preview'}
          >
            {fullscreen ? <Minimize2 size={14} /> : <Maximize2 size={14} />}
          </button>
        </div>
      </div>

      <div className="preview-stage">
        <div
          className={`preview-frame-wrap device-${device}`}
          style={{ width: DEVICE_CONFIG[device].width }}
        >
          <div className="browser-chrome">
            <span className="chrome-dots" aria-hidden="true">
              <i />
              <i />
              <i />
            </span>
            <span className="chrome-url">
              <ShieldCheck size={12} />
              <span>sandboxed://layoutforge/preview.html</span>
            </span>
          </div>
          <iframe
            key={frameKey}
            title="LayoutForge Live Preview"
            className="preview-iframe"
            sandbox=""
            srcDoc={srcDoc}
          />
        </div>
      </div>
    </section>
  );

  return frameContent;
}
