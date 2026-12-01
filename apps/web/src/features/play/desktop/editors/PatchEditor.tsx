import { useState } from 'react';
import { Check, Code2, ListChecks } from 'lucide-react';
import { CodeEditor } from '../CodeEditor';
import {
  EditorField,
  EditorTicks,
  type EditorLayoutProps,
  type EditorView,
} from './EditorForm';

function languageOf(path: string) {
  if (/\.sql$/i.test(path)) return 'sql';
  if (/\.[cm]?tsx?$/i.test(path)) return 'ts';
  if (/\.[cm]?jsx?$/i.test(path)) return 'js';
  return 'text';
}

export function PatchEditor({
  form,
  view,
  busy,
  draft,
  selects,
}: EditorLayoutProps<EditorView<'patch'>>) {
  const [pane, setPane] = useState<'code' | 'changes'>('changes');
  const selectedChanges = form.ticks.filter(({ id }) =>
    draft.ticks.includes(id),
  );
  return (
    <div className="grid min-w-0 bg-[#0f172a] text-slate-100 @3xl:grid-cols-[minmax(0,1.35fr)_minmax(17rem,1fr)]">
      <div
        className="flex gap-2 border-b border-slate-700 bg-[#131c31] p-2 @3xl:hidden"
        role="group"
        aria-label="Góc nhìn bản vá"
      >
        <button
          type="button"
          className="patch-view-button"
          aria-pressed={pane === 'code'}
          onClick={() => setPane('code')}
        >
          <Code2 size={15} aria-hidden /> Mã nguồn
        </button>
        <button
          type="button"
          className="patch-view-button"
          aria-pressed={pane === 'changes'}
          onClick={() => setPane('changes')}
        >
          <ListChecks size={15} aria-hidden /> Thay đổi
        </button>
      </div>
      <div
        className={
          pane === 'code' ? 'flex min-w-0' : 'hidden min-w-0 @3xl:flex'
        }
      >
        <CodeEditor
          path={view.path}
          language={languageOf(view.path)}
          code={view.base}
        />
      </div>

      <div
        className={
          'min-w-0 flex-col gap-4 border-slate-700/80 bg-[#131c31] px-4 py-5 text-slate-100 @3xl:flex @3xl:border-l ' +
          (pane === 'changes' ? 'flex' : 'hidden')
        }
      >
        <div className="rounded-lg border border-slate-600 bg-slate-900/70 p-3">
          <p role="status" className="text-sm font-bold text-emerald-200">
            {selectedChanges.length
              ? selectedChanges.length + ' thay đổi trong bản nháp'
              : 'Chưa chọn thay đổi'}
          </p>
          {selectedChanges.length > 0 && (
            <ul className="mt-2 space-y-1 text-xs text-slate-200">
              {selectedChanges.map(({ id, label }) => (
                <li key={id} className="flex items-start gap-1.5">
                  <Check
                    size={13}
                    aria-hidden
                    className="mt-0.5 shrink-0 text-emerald-300"
                  />
                  {label}
                </li>
              ))}
            </ul>
          )}
        </div>
        <EditorTicks
          ticks={form.ticks}
          draft={draft}
          busy={busy}
          legend="Thay đổi trong bản vá"
          dark
        />
        {form.fields.map((field) => (
          <EditorField
            key={field.id}
            field={field}
            draft={draft}
            busy={busy}
            dark
          />
        ))}
        {selects}
      </div>
    </div>
  );
}
