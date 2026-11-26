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
  return (
    <div className="grid min-w-0 bg-[#0f172a] text-slate-100 lg:grid-cols-[minmax(0,1.35fr)_minmax(17rem,1fr)]">
      <div className="flex min-w-0 bg-[#0f172a]">
        <CodeEditor
          path={view.path}
          language={languageOf(view.path)}
          code={view.base}
        />
      </div>
      <div className="flex min-w-0 flex-col gap-4 border-t border-slate-700/80 bg-[#131c31] p-4 text-slate-100 lg:border-t-0 lg:border-l">
        <EditorTicks
          ticks={form.ticks}
          draft={draft}
          busy={busy}
          legend="Thay đổi"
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
