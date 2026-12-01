import {
  EditorField,
  EditorTicks,
  type EditorLayoutProps,
  type EditorView,
} from './EditorForm';

export function IncidentNote({
  form,
  busy,
  draft,
  selects,
}: EditorLayoutProps<EditorView<'note'>>) {
  return (
    <div className="bg-toon-sand/70 px-3 py-4 text-toon-ink @sm:px-6">
      <div className="mx-auto max-w-4xl space-y-4 rounded-2xl border-2 border-toon-ink bg-toon-paper p-4 shadow-toon-sm @sm:p-6">
        <div className="flex flex-wrap items-center gap-2 border-b border-toon-ink/15 pb-3">
          <span className="rounded-full bg-toon-mustard/25 px-2.5 py-1 text-xs font-bold">
            Đang điều tra
          </span>
          <span className="text-sm font-bold">Cập nhật cho nhóm xử lý</span>
        </div>
        {form.fields.map((field) => (
          <EditorField
            key={field.id}
            field={{ ...field, placeholder: undefined }}
            draft={draft}
            busy={busy}
            controlClassName="work-paragraph"
          />
        ))}
        <EditorTicks ticks={form.ticks} draft={draft} busy={busy} />
        {selects && (
          <section
            aria-label="Đối chiếu giả thuyết"
            className="work-hypotheses"
          >
            <h3 className="font-toon font-bold">Nguyên nhân có thể</h3>
            {selects}
          </section>
        )}
      </div>
    </div>
  );
}
