import { useEffect, useId, useRef, useState, type ReactNode } from 'react';
import {
  Activity,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Code2,
  FileSpreadsheet,
  List,
} from 'lucide-react';
import type { SceneView } from '../../../api/types';
import { CodeEditor } from './CodeEditor';
import { TerminalOutput } from './Terminal';

type Document = SceneView['documents'][number];
type View = NonNullable<Document['view']>;

export function DocumentViewer({
  document: doc,
  animateTerminal,
}: {
  document: Document;
  animateTerminal?: boolean;
}) {
  const view = doc.kind === 'form' && doc.saved ? undefined : doc.view;
  if (view?.type === 'code') return <CodeEditor {...view} />;
  if (view?.type === 'wiki') return <Wiki view={view} />;
  if (view?.type === 'table') return <LogTable view={view} />;
  if (view?.type === 'dashboard') return <Dashboard view={view} />;
  if (view?.type === 'terminal') {
    return (
      <TerminalOutput
        command={view.command}
        lines={doc.lines}
        animate={animateTerminal}
      />
    );
  }
  if (view?.type === 'file') {
    const lines = doc.lines?.map((line) => {
      if (line === view.filename) return '';
      return line.startsWith(`${view.filename} · `)
        ? line.slice(view.filename.length + 3)
        : line;
    });
    return (
      <div className="tool-file">
        <article>
          <div className="file-icon">
            <FileSpreadsheet size={34} aria-hidden />
          </div>
          <div className="min-w-0">
            <p className="file-status">Đã xuất file</p>
            <h3>{view.filename}</h3>
            {lines?.filter(Boolean).map((line, i) => (
              <div
                key={i}
                className="mt-2 flex flex-wrap gap-x-3 gap-y-1 text-sm text-toon-ink-soft"
              >
                {line.split(' · ').map((part, index) => (
                  <span
                    key={index}
                    className="break-words rounded-md bg-toon-cream px-2 py-1"
                  >
                    {part}
                  </span>
                ))}
              </div>
            ))}
          </div>
        </article>
      </div>
    );
  }

  return (
    <div className="tool-paper">
      <div className="tool-paper-card">
        {(doc.body ?? []).map((line, i) => (
          <p key={i}>{line}</p>
        ))}
        {doc.lines && <pre>{doc.lines.join('\n')}</pre>}
        {doc.saved && (
          <>
            <p className="file-status" data-status={doc.saved.status}>
              {doc.saved.status === 'draft' ? 'Bản nháp' : 'Đã lưu'}
            </p>
            <SavedForm form={doc.form} saved={doc.saved} />
          </>
        )}
      </div>
    </div>
  );
}

const choiceLabels: Record<string, string> = {
  loai: 'Loại',
  giu: 'Giữ',
  chua_ro: 'Chưa rõ',
};

function SavedForm({
  form,
  saved,
}: {
  form?: Document['form'];
  saved: NonNullable<Document['saved']>;
}) {
  const choices = new Map<string, string>();
  const ticks: string[] = [];
  for (const tick of saved.ticks) {
    const [id, option] = tick.split('=', 2);
    if (option) choices.set(id, option);
    else ticks.push(tick);
  }
  const fields = Object.entries(saved.fields).filter(([, text]) =>
    Boolean(text),
  );
  const selectionIds = new Set(choices.keys());
  for (const [id] of fields) {
    if (id.endsWith('__why')) selectionIds.add(id.slice(0, -5));
  }

  return (
    <dl className="space-y-3">
      {fields
        .filter(([id]) => !id.endsWith('__why'))
        .map(([id, text]) => {
          const label = form?.fields.find((field) => field.id === id)?.label;
          return (
            <div key={id}>
              <dt className={label ? 'font-semibold' : 'sr-only'}>
                {label ?? id}
              </dt>
              <dd className="whitespace-pre-wrap">{text}</dd>
            </div>
          );
        })}
      {ticks.map((id) => (
        <div key={id}>
          <dt className="sr-only">Đã chọn</dt>
          <dd>✓ {form?.ticks.find((tick) => tick.id === id)?.label ?? id}</dd>
        </div>
      ))}
      {[...selectionIds].map((id) => {
        const select = form?.selects?.find((entry) => entry.id === id);
        const optionId = choices.get(id);
        const label =
          optionId &&
          (select?.options.find((option) => option.id === optionId)?.label ??
            choiceLabels[optionId] ??
            optionId);
        const reason = saved.fields[`${id}__why`];
        return (
          <div key={id}>
            <dt className="font-semibold">{select?.label ?? id}</dt>
            {label && <dd>{label}</dd>}
            {reason && (
              <dd className="whitespace-pre-wrap">Vì sao: {reason}</dd>
            )}
          </div>
        );
      })}
    </dl>
  );
}

function LogTable({ view }: { view: Extract<View, { type: 'table' }> }) {
  const [raw, setRaw] = useState(false);

  return (
    <div className="tool-table">
      <div className="tool-table-body">
        {view.caption && <p className="tool-table-caption">{view.caption}</p>}
        <div className="tool-table-card" data-raw={raw ? 'true' : undefined}>
          <header className="tool-table-card-header">
            <span className="tool-count-badge">
              <List size={14} aria-hidden /> {view.rows.length} dòng
            </span>
            {!!view.raw?.length && (
              <button
                type="button"
                className="tool-raw-toggle"
                onClick={() => setRaw((value) => !value)}
              >
                <Code2 size={14} aria-hidden />{' '}
                {raw ? 'Xem bảng' : 'Xem dạng gốc'}
              </button>
            )}
          </header>
          {raw ? (
            <pre className="table-raw" tabIndex={0} aria-label="Log dạng gốc">
              {view.raw?.join('\n')}
            </pre>
          ) : (
            <DataTable columns={view.columns} rows={view.rows} />
          )}
        </div>
      </div>
    </div>
  );
}

const CODE_CELL =
  /^(?:[A-Z]{1,4}-\d{2,}|\d{1,2}:\d{2}(?::\d{2})?|[123]0\d|4\d{2}|50\d)$/;
const NUM_CELL =
  /^[~<>±+-]?\d+(?:[.,]\d+)?(?:\s*[–-]\s*\d+(?:[.,]\d+)?)?(?:\s*(?:%|giây|s|ms|phút|giờ|lần|đơn|dòng|KB|MB|GB|req\/s))?$/i;

function detectColumnKind(
  rows: string[][],
  colIndex: number,
): 'code' | 'num' | undefined {
  const values = rows.map((row) => row[colIndex]?.trim() ?? '').filter(Boolean);
  if (!values.length) return undefined;
  if (values.every((value) => CODE_CELL.test(value))) return 'code';
  if (values.every((value) => NUM_CELL.test(value))) return 'num';
  return undefined;
}

function DataTable({
  columns,
  rows,
  markdown = false,
}: {
  columns: string[];
  rows: string[][];
  markdown?: boolean;
}) {
  const kinds = columns.map((_, i) => detectColumnKind(rows, i));
  const cell = (text: string) =>
    markdown ? <InlineMarkdown text={text} /> : text;
  return (
    <div
      className="tool-table-scroll"
      tabIndex={0}
      role="region"
      aria-label="Bảng dữ liệu"
    >
      <table>
        <thead>
          <tr>
            {columns.map((label, i) => (
              <th key={i} scope="col" data-kind={kinds[i]}>
                {cell(label)}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={i}>
              {row.map((value, j) => (
                <td key={j} data-label={columns[j]} data-kind={kinds[j]}>
                  {cell(value)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

const FIGURE_MAX = 14;
const FIGURE_WITH_NOTE = new RegExp(`^(.{1,${FIGURE_MAX}}?)\\s*\\((.+)\\)$`);
const DESCRIPTIVE_FIGURE =
  /(\d[\d.,]*\s*[–-]\s*\d[\d.,]*(?:\s*%|(?:\s*\/\s*\d+))?|\d[\d.,]*\s*(?:%|giây|ms|lần))/;

/** A short value is a KPI figure; a descriptive value extracts a headline numeral when present. */
function splitMetricValue(value: string): { figure?: string; detail?: string } {
  const text = value.trim();
  const withNote = text.match(FIGURE_WITH_NOTE);
  if (withNote) return { figure: withNote[1], detail: withNote[2] };
  if (text.length <= FIGURE_MAX) return { figure: text };
  const match = text.match(DESCRIPTIVE_FIGURE);
  if (match) return { figure: match[1], detail: text };
  return { detail: text };
}

function Dashboard({ view }: { view: Extract<View, { type: 'dashboard' }> }) {
  const tones = { ok: 'Bình thường', warn: 'Cần theo dõi', bad: 'Cảnh báo' };
  const hasAlert = view.metrics.some(
    (metric) => metric.tone === 'bad' || metric.tone === 'warn',
  );
  return (
    <div className="tool-dashboard">
      {view.caption && (
        <header>
          <span
            className="dashboard-live-dot"
            data-alert={hasAlert ? 'true' : 'false'}
            aria-hidden
          />
          <Activity size={15} aria-hidden />
          <span>{view.caption}</span>
        </header>
      )}
      <dl>
        {view.metrics.map((metric, i) => (
          <div key={i} className="dashboard-metric" data-tone={metric.tone}>
            <div className="metric-header">
              <dt>{metric.label}</dt>
              {metric.tone && (
                <dd className="metric-tone">{tones[metric.tone]}</dd>
              )}
            </div>
            {(() => {
              const { figure, detail } = splitMetricValue(metric.value);
              return (
                <>
                  {figure && <dd className="metric-value">{figure}</dd>}
                  {detail && <dd className="metric-detail">{detail}</dd>}
                </>
              );
            })()}
            {metric.note && <dd className="metric-note">{metric.note}</dd>}
          </div>
        ))}
      </dl>
    </div>
  );
}

function Wiki({ view }: { view: Extract<View, { type: 'wiki' }> }) {
  const id = useId();
  const [sectionId, setSectionId] = useState(view.sections[0]?.id);
  const currentIndex = Math.max(
    0,
    view.sections.findIndex((item) => item.id === sectionId),
  );
  const section = view.sections[currentIndex] ?? view.sections[0];
  const prevSection = currentIndex > 0 ? view.sections[currentIndex - 1] : null;
  const nextSection =
    currentIndex < view.sections.length - 1
      ? view.sections[currentIndex + 1]
      : null;
  const nav = useRef<HTMLElement>(null);
  const articleRef = useRef<HTMLElement>(null);

  useEffect(() => {
    nav.current
      ?.querySelector('[aria-current="page"]')
      ?.scrollIntoView?.({ block: 'nearest', inline: 'nearest' });
    articleRef.current?.scrollTo?.({ top: 0 });
  }, [section?.id]);

  return (
    <div className="tool-wiki">
      <nav ref={nav} aria-label="Mục lục wiki">
        <div className="wiki-nav-header">
          <p>Mục lục</p>
          <span>{view.sections.length} mục</span>
        </div>
        {view.sections.map((item) => (
          <button
            key={item.id}
            type="button"
            aria-current={item.id === section?.id ? 'page' : undefined}
            aria-controls={id}
            onClick={() => setSectionId(item.id)}
          >
            <span className="wiki-nav-code">{item.id.toUpperCase()}</span>
            <span className="wiki-nav-title">{item.title}</span>
          </button>
        ))}
      </nav>
      <article ref={articleRef} id={id}>
        {section && (
          <div className="wiki-article-inner">
            <header className="wiki-article-header">
              <div className="wiki-article-meta">
                <span className="wiki-breadcrumb">
                  <BookOpen size={13} strokeWidth={2.4} aria-hidden />
                  Mục {section.id.toUpperCase()}
                </span>
                {view.sections.length > 1 && (
                  <span className="wiki-section-counter">
                    {currentIndex + 1} / {view.sections.length}
                  </span>
                )}
              </div>
              <h3>{section.title}</h3>
            </header>
            <div className="wiki-article-body">
              <Markdown key={section.id} lines={section.body} />
            </div>
            {(prevSection || nextSection) && (
              <footer className="wiki-pager">
                {prevSection ? (
                  <button
                    type="button"
                    className="wiki-pager-btn"
                    onClick={() => setSectionId(prevSection.id)}
                  >
                    <span className="wiki-pager-hint">
                      <ArrowLeft size={13} strokeWidth={2.5} aria-hidden /> Mục
                      trước
                    </span>
                    <span className="wiki-pager-label">
                      {prevSection.id.toUpperCase()} · {prevSection.title}
                    </span>
                  </button>
                ) : (
                  <span />
                )}
                {nextSection ? (
                  <button
                    type="button"
                    className="wiki-pager-btn"
                    data-align="end"
                    onClick={() => setSectionId(nextSection.id)}
                  >
                    <span className="wiki-pager-hint">
                      Mục tiếp theo{' '}
                      <ArrowRight size={13} strokeWidth={2.5} aria-hidden />
                    </span>
                    <span className="wiki-pager-label">
                      {nextSection.id.toUpperCase()} · {nextSection.title}
                    </span>
                  </button>
                ) : (
                  <span />
                )}
              </footer>
            )}
          </div>
        )}
      </article>
    </div>
  );
}

const BULLET = /^\s*-\s+/;
const ORDERED = /^\s*\d+\.\s+/;
const TABLE = /^\s*\|/;
const DIVIDER = /^:?-{3,}:?$/;
const CALLOUT_LEAD =
  /^(?:Lùi lại|Lưu ý|Chú ý|Quan trọng|Mẹo|Cảnh báo|Quy tắc)\s*:/i;

function splitCells(row: string) {
  return row
    .trim()
    .replace(/^\||\|$/g, '')
    .split('|')
    .map((cell) => cell.trim());
}

function Markdown({ lines }: { lines: string[] }) {
  const blocks: ReactNode[] = [];
  for (let i = 0; i < lines.length;) {
    const line = lines[i];
    const start = i++;
    if (!line.trim()) continue;
    if (TABLE.test(line)) {
      const columns = splitCells(line);
      const rows: string[][] = [];
      if (
        lines[i] &&
        TABLE.test(lines[i]) &&
        splitCells(lines[i]).every((cell) => DIVIDER.test(cell))
      )
        i++;
      while (i < lines.length && TABLE.test(lines[i]))
        rows.push(splitCells(lines[i++]));
      blocks.push(
        <DataTable key={start} columns={columns} rows={rows} markdown />,
      );
      continue;
    }
    const marker = BULLET.test(line)
      ? BULLET
      : ORDERED.test(line)
        ? ORDERED
        : null;
    if (marker) {
      const items = [line.replace(marker, '')];
      while (i < lines.length && marker.test(lines[i]))
        items.push(lines[i++].replace(marker, ''));
      const ListTag = marker === BULLET ? 'ul' : 'ol';
      blocks.push(
        <ListTag key={start}>
          {items.map((item, j) => (
            <li key={j}>
              <span className="min-w-0">
                <InlineMarkdown text={item} />
              </span>
            </li>
          ))}
        </ListTag>,
      );
      continue;
    }
    blocks.push(
      <p
        key={start}
        data-callout={CALLOUT_LEAD.test(line) ? 'true' : undefined}
      >
        <InlineMarkdown text={line} />
      </p>,
    );
  }
  return blocks;
}

export function InlineMarkdown({ text }: { text: string }) {
  return text.split(/(`[^`]+`|\*\*[^*]+\*\*|\*[^*]+\*)/).map((part, i) => {
    if (!(i % 2)) return part;
    if (part.startsWith('`')) return <code key={i}>{part.slice(1, -1)}</code>;
    if (part.startsWith('**'))
      return <strong key={i}>{part.slice(2, -2)}</strong>;
    return <em key={i}>{part.slice(1, -1)}</em>;
  });
}
