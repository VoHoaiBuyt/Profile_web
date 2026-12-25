'use client';

import { useState, type ComponentType } from 'react';
import { Cpu, Database, FileText, Sparkles } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { profileData } from '@/data/profile';

interface PipelineStage {
  id: 'ingest' | 'embed' | 'store' | 'generate';
  step: string;
  shortLabel: { vi: string; en: string };
  title: { vi: string; en: string };
  description: { vi: string; en: string };
  tech: string[];
  icon: ComponentType<{ className?: string }>;
  accent: 'violet' | 'cyan' | 'emerald';
}

const PIPELINE_STAGES: PipelineStage[] = [
  {
    id: 'ingest',
    step: '01',
    shortLabel: { vi: 'Tài liệu', en: 'Ingest' },
    title: { vi: 'Đọc & Chia đoạn (Chunking)', en: 'Document Chunking' },
    description: {
      vi: 'Tự động bóc tách tài liệu nội bộ PDF/Markdown thành các đoạn ngữ cảnh tối ưu.',
      en: 'Parses internal PDF/Markdown docs into clean, retrieval-ready context chunks.',
    },
    tech: ['Python', 'LangChain', 'PDF / Markdown'],
    icon: FileText,
    accent: 'violet',
  },
  {
    id: 'embed',
    step: '02',
    shortLabel: { vi: 'Vector', en: 'Embed' },
    title: { vi: 'Mã hóa Vector Embeddings', en: 'Vector Embeddings' },
    description: {
      vi: 'Biểu diễn ngữ nghĩa văn bản thành vector và tính toán độ tương đồng khoảng cách.',
      en: 'Encodes semantic meaning into vectors scored with distance similarity metrics.',
    },
    tech: ['Vector Embeddings', 'Distance Metrics'],
    icon: Sparkles,
    accent: 'cyan',
  },
  {
    id: 'store',
    step: '03',
    shortLabel: { vi: 'Truy vấn', en: 'Retrieve' },
    title: { vi: 'Lưu trữ Vector Database', en: 'Vector DB Retrieval' },
    description: {
      vi: 'Truy xuất ngữ nghĩa độ trễ thấp với trích dẫn nguồn rõ ràng.',
      en: 'Low-latency semantic lookup paired with verifiable source citations.',
    },
    tech: ['ChromaDB', 'MongoDB Atlas'],
    icon: Database,
    accent: 'emerald',
  },
  {
    id: 'generate',
    step: '04',
    shortLabel: { vi: 'Local LLM', en: 'Generate' },
    title: { vi: 'Suy luận cục bộ qua Ollama', en: 'Local LLM Inference' },
    description: {
      vi: 'Tối ưu prompt và chạy mô hình Qwen/Llama cục bộ giúp giảm ảo giác.',
      en: 'Grounded prompting on local Qwen/Llama models to curb hallucinations.',
    },
    tech: ['Ollama', 'Qwen / Llama'],
    icon: Cpu,
    accent: 'violet',
  },
];

const ACCENT_STYLES: Record<
  PipelineStage['accent'],
  {
    activeBtn: string;
    activeIcon: string;
    activeStep: string;
    badge: string;
  }
> = {
  violet: {
    activeBtn:
      'border-violet-500/50 bg-violet-600/10 text-violet-900 shadow-xs dark:border-violet-400/50 dark:bg-violet-500/15 dark:text-violet-100',
    activeIcon: 'text-violet-700 dark:text-violet-300',
    activeStep: 'text-violet-600 dark:text-violet-300',
    badge:
      'border-violet-600/20 bg-violet-600/[0.07] text-violet-700 dark:border-violet-400/25 dark:bg-violet-500/15 dark:text-violet-200',
  },
  cyan: {
    activeBtn:
      'border-cyan-600/50 bg-cyan-600/10 text-cyan-950 shadow-xs dark:border-cyan-400/50 dark:bg-cyan-500/15 dark:text-cyan-100',
    activeIcon: 'text-cyan-700 dark:text-cyan-300',
    activeStep: 'text-cyan-700 dark:text-cyan-300',
    badge:
      'border-cyan-700/20 bg-cyan-600/[0.07] text-cyan-800 dark:border-cyan-400/25 dark:bg-cyan-500/15 dark:text-cyan-200',
  },
  emerald: {
    activeBtn:
      'border-emerald-600/50 bg-emerald-600/10 text-emerald-950 shadow-xs dark:border-emerald-400/50 dark:bg-emerald-500/15 dark:text-emerald-100',
    activeIcon: 'text-emerald-700 dark:text-emerald-300',
    activeStep: 'text-emerald-700 dark:text-emerald-300',
    badge:
      'border-emerald-700/20 bg-emerald-600/[0.07] text-emerald-800 dark:border-emerald-400/25 dark:bg-emerald-500/15 dark:text-emerald-200',
  },
};

export function RagPipelineDiagram() {
  const { locale } = useLanguage();
  const [activeIndex, setActiveIndex] = useState(0);
  const current = PIPELINE_STAGES[activeIndex] ?? PIPELINE_STAGES[0];
  const style = ACCENT_STYLES[current.accent];
  const label =
    profileData.ui.pipelineLabel?.[locale] ?? 'Local RAG Architecture';
  const hint =
    profileData.ui.pipelineHint?.[locale] ?? 'Select a stage to inspect stack';

  return (
    <div className="mt-5 rounded-xl border border-slate-900/[0.08] bg-[var(--bg-surface-inset)]/80 p-3.5 dark:border-white/10">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-violet-700 dark:text-violet-300">
          <span
            aria-hidden="true"
            className="h-1.5 w-1.5 rounded-full bg-cyan-600 dark:bg-cyan-400"
          />
          {label}
        </span>
        <span className="font-mono text-[10px] text-slate-500 dark:text-slate-400">
          {hint}
        </span>
      </div>

      {/* Stage buttons with animated flow connector on sm+ */}
      <div className="relative">
        <svg
          aria-hidden="true"
          viewBox="0 0 320 4"
          preserveAspectRatio="none"
          className="pointer-events-none absolute top-1/2 left-4 right-4 hidden h-1 w-[calc(100%-2rem)] -translate-y-1/2 sm:block"
        >
          <line
            x1="0"
            y1="2"
            x2="320"
            y2="2"
            stroke="currentColor"
            strokeWidth="1.5"
            className="pipeline-flow text-violet-500/45 dark:text-cyan-400/40"
          />
        </svg>

        <div
          role="group"
          aria-label={label}
          className="relative z-10 grid grid-cols-2 gap-2 sm:grid-cols-4"
        >
          {PIPELINE_STAGES.map((stage, idx) => {
            const Icon = stage.icon;
            const isActive = idx === activeIndex;
            const stageStyle = ACCENT_STYLES[stage.accent];

            return (
              <button
                key={stage.id}
                type="button"
                aria-pressed={isActive}
                onClick={() => setActiveIndex(idx)}
                onMouseEnter={() => setActiveIndex(idx)}
                onFocus={() => setActiveIndex(idx)}
                className={`flex cursor-pointer flex-col items-center justify-center gap-1 rounded-xl border px-2 py-2.5 text-center transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 ${
                  isActive
                    ? stageStyle.activeBtn
                    : 'border-slate-900/[0.08] bg-white/85 text-slate-600 hover:border-violet-500/35 hover:text-slate-900 dark:border-white/10 dark:bg-[#0B1020]/90 dark:text-slate-400 dark:hover:border-violet-400/35 dark:hover:text-slate-100'
                }`}
              >
                <span
                  className={`font-mono text-[9px] font-semibold tracking-wider ${
                    isActive
                      ? stageStyle.activeStep
                      : 'text-slate-400 dark:text-slate-500'
                  }`}
                >
                  {stage.step}
                </span>
                <Icon
                  className={`h-4 w-4 transition-transform duration-200 ${
                    isActive ? `${stageStyle.activeIcon} scale-110` : ''
                  }`}
                  aria-hidden="true"
                />
                <span className="text-[11px] font-semibold leading-none whitespace-nowrap">
                  {stage.shortLabel[locale]}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Telemetry readout */}
      <div
        aria-live="polite"
        className="mt-3 rounded-lg border border-slate-900/[0.07] bg-white/90 p-3 dark:border-white/[0.08] dark:bg-[#0B1020]/90"
      >
        <div className="flex items-start justify-between gap-2">
          <p className="text-xs font-semibold text-slate-900 dark:text-slate-100">
            {current.title[locale]}
          </p>
          <span
            className={`shrink-0 rounded-md border px-1.5 py-0.5 font-mono text-[10px] font-semibold ${style.badge}`}
          >
            {current.step}/04
          </span>
        </div>
        <p className="mt-1 text-[11px] leading-relaxed text-slate-600 dark:text-slate-400">
          {current.description[locale]}
        </p>
        <div className="mt-2 flex flex-wrap gap-1.5">
          {current.tech.map((item) => (
            <span
              key={item}
              className={`rounded-md border px-2 py-0.5 font-mono text-[10px] font-medium ${style.badge}`}
            >
              {item}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
