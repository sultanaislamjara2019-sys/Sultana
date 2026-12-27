import { useMemo, useState } from 'react';
import { Check, Copy, Download } from 'lucide-react';
import {
  getStandaloneFiles,
  triggerFileDownload,
  type ExportFileName,
} from '../lib/staticExport';
import type { Lang } from '../lib/firebase';
import { copy } from '../lib/i18n';

interface ExportCodePanelProps {
  lang: Lang;
  compact?: boolean;
}

const FILE_ORDER: ExportFileName[] = ['index.html', 'style.css', 'app.js'];

export function ExportCodePanel({ lang, compact = false }: ExportCodePanelProps) {
  const t = copy[lang].exporter;
  const files = useMemo(() => getStandaloneFiles(), []);
  const [selectedFile, setSelectedFile] = useState<ExportFileName>('index.html');
  const [copiedFile, setCopiedFile] = useState<ExportFileName | null>(null);
  const [downloadedNotice, setDownloadedNotice] = useState(false);

  const handleCopy = async (filename: ExportFileName) => {
    try {
      await navigator.clipboard.writeText(files[filename]);
      setCopiedFile(filename);
      setTimeout(() => setCopiedFile((prev) => (prev === filename ? null : prev)), 2000);
    } catch {
      // Clipboard API may be blocked in restricted iframes.
    }
  };

  const handleDownloadOne = (filename: ExportFileName) => {
    triggerFileDownload(filename, files[filename]);
    setDownloadedNotice(true);
    setTimeout(() => setDownloadedNotice(false), 3500);
  };

  const handleDownloadAll = () => {
    FILE_ORDER.forEach((filename, idx) => {
      setTimeout(() => {
        triggerFileDownload(filename, files[filename]);
      }, idx * 220);
    });
    setDownloadedNotice(true);
    setTimeout(() => setDownloadedNotice(false), 4500);
  };

  const activeContent = files[selectedFile];
  const lineCount = activeContent.split('\n').length;

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="max-w-2xl">
          <h2
            className={`${
              compact ? 'text-2xl' : 'text-3xl sm:text-4xl'
            } font-semibold tracking-tight text-slate-900 text-balance`}
          >
            {t.heading}
          </h2>
          <p className="mt-2.5 text-base text-slate-600 leading-relaxed">{t.subheading}</p>
        </div>
        <button
          type="button"
          onClick={handleDownloadAll}
          className="min-h-[42px] inline-flex items-center justify-center gap-2 rounded-lg bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0"
        >
          <Download className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>{t.downloadAllBtn}</span>
        </button>
      </div>

      {downloadedNotice && (
        <div
          role="status"
          className="inline-flex items-center gap-2 text-sm font-medium text-emerald-800 bg-emerald-50 border border-emerald-200 rounded-lg px-3.5 py-2"
        >
          <Check className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>{t.downloadedHint}</span>
        </div>
      )}

      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-200 px-4 py-3 bg-slate-50">
          <div className="flex items-center gap-1 overflow-x-auto" role="tablist">
            {FILE_ORDER.map((filename) => {
              const active = selectedFile === filename;
              return (
                <button
                  key={filename}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedFile(filename)}
                  className={`min-h-[38px] px-3.5 py-1.5 text-xs sm:text-sm font-mono font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-white text-slate-900 border border-slate-200'
                      : 'text-slate-600 hover:text-slate-900 border border-transparent'
                  }`}
                >
                  {t.files[filename].label}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => handleCopy(selectedFile)}
              className="min-h-[38px] inline-flex items-center gap-1.5 rounded-md border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-100 transition-colors whitespace-nowrap shrink-0"
            >
              {copiedFile === selectedFile ? (
                <Check className="w-3.5 h-3.5 text-emerald-700" aria-hidden="true" />
              ) : (
                <Copy className="w-3.5 h-3.5" aria-hidden="true" />
              )}
              <span>{copiedFile === selectedFile ? t.copiedBtn : t.copyBtn}</span>
            </button>
            <button
              type="button"
              onClick={() => handleDownloadOne(selectedFile)}
              className="min-h-[38px] inline-flex items-center gap-1.5 rounded-md bg-blue-800 px-3 py-1.5 text-xs font-medium text-white hover:bg-blue-900 transition-colors whitespace-nowrap shrink-0"
            >
              <Download className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{t.downloadBtn}</span>
            </button>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 border-b border-slate-100 text-xs text-slate-500">
          <span>{t.files[selectedFile].description}</span>
          <span className="font-mono tabular-nums whitespace-nowrap">{lineCount} lines</span>
        </div>

        <div className="bg-slate-950 text-slate-100 max-h-[420px] overflow-auto">
          <pre className="p-4 sm:p-5 text-xs leading-relaxed font-mono">
            <code>{activeContent}</code>
          </pre>
        </div>
      </div>
    </div>
  );
}
