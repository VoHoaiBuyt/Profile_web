'use client';

import { useRef, useState, type KeyboardEvent } from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { profileData } from '@/data/profile';

interface PipelineStage {
  id: 'ingest' | 'embed' | 'store' | 'generate';
  step: string;
  shortLabel: { vi: string; en: string };
  title: { vi: string; en: string };
  description: { vi: string; en: string };
  tech: string[];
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
  },
];

export function RagPipelineDiagram() {
  const { locale } = useLanguage();
  const [activeIndex, setActiveIndex] = useState(0);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const current = PIPELINE_STAGES[activeIndex] ?? PIPELINE_STAGES[0];
  const label = profileData.ui.pipelineLabel[locale];
  const hint = profileData.ui.pipelineHint[locale];

  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>, idx: number) => {
    const count = PIPELINE_STAGES.length;
    let nextIdx: number | null = null;

    if (event.key === 'ArrowRight') {
      nextIdx = (idx + 1) % count;
    } else if (event.key === 'ArrowLeft') {
      nextIdx = (idx - 1 + count) % count;
    } else if (event.key === 'Home') {
      nextIdx = 0;
    } else if (event.key === 'End') {
      nextIdx = count - 1;
    }

    if (nextIdx !== null) {
      event.preventDefault();
      setActiveIndex(nextIdx);
      tabRefs.current[nextIdx]?.focus();
    }
  };

  return (
    <div className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface-muted)] p-4 sm:p-5">
      <div className="mb-3 flex flex-wrap items-baseline justify-between gap-2">
        <span className="font-mono text-xs font-semibold text-[var(--ink-primary)]">
          {label}
        </span>
        <span className="text-xs text-[var(--ink-muted)]">{hint}</span>
      </div>

      <div
        role="tablist"
        aria-label={label}
        className="grid grid-cols-2 gap-2 sm:grid-cols-4"
      >
        {PIPELINE_STAGES.map((stage, idx) => {
          const isSelected = idx === activeIndex;
          return (
            <button
              key={stage.id}
              ref={(el) => {
                tabRefs.current[idx] = el;
              }}
              type="button"
              role="tab"
              id={`rag-tab-${stage.id}`}
              aria-selected={isSelected}
              aria-controls={`rag-panel-${stage.id}`}
              tabIndex={isSelected ? 0 : -1}
              onClick={() => setActiveIndex(idx)}
              onKeyDown={(e) => handleKeyDown(e, idx)}
              className={`flex min-h-[48px] flex-col items-start justify-center rounded-md border px-3 py-2 text-left transition-colors ${
                isSelected
                  ? 'border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent-deep)] font-semibold'
                  : 'border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--ink-secondary)] hover:border-[var(--ink-primary)] hover:text-[var(--ink-primary)]'
              }`}
            >
              <span
                className={`font-mono text-[10px] font-semibold tabular-nums ${
                  isSelected ? 'text-[var(--accent-deep)]' : 'text-[var(--ink-muted)]'
                }`}
              >
                {stage.step}
              </span>
              <span className="mt-0.5 text-xs leading-tight whitespace-nowrap">
                {stage.shortLabel[locale]}
              </span>
            </button>
          );
        })}
      </div>

      <div
        role="tabpanel"
        id={`rag-panel-${current.id}`}
        aria-labelledby={`rag-tab-${current.id}`}
        tabIndex={0}
        className="mt-3 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-4"
      >
        <div className="flex items-start justify-between gap-3">
          <h4 className="text-sm font-bold text-[var(--ink-primary)]">
            {current.title[locale]}
          </h4>
          <span className="shrink-0 font-mono text-xs font-semibold tabular-nums text-[var(--accent)]">
            {current.step}/04
          </span>
        </div>

        <p className="mt-2 text-sm leading-relaxed text-[var(--ink-secondary)]">
          {current.description[locale]}
        </p>

        <div className="mt-3 flex flex-wrap gap-2">
          {current.tech.map((tech) => (
            <span
              key={tech}
              className="rounded-sm border border-[var(--border-hairline)] bg-[var(--bg-surface-muted)] px-2 py-0.5 font-mono text-xs text-[var(--ink-secondary)]"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
