import { restoreMailFields } from './mailBody';
import {
  useId,
  useState,
  type ChangeEvent,
  type FormEvent,
  type ReactNode,
} from 'react';
import { Send } from 'lucide-react';
import type { shift } from '@datn/game-core';
import type { SceneView, TranscriptLine } from '../../../../api/types';

export type ChannelFeed = {
  lines: TranscriptLine[];
  botNames: Map<string, string>;
  glossary: SceneView['glossary'];
  clock?: SceneView['clock'];
};

export type ArtefactEditorProps = {
  form: shift.ArtefactForm;
  busy: boolean;
  submitLabel: string;
  onSubmit: (fields: Record<string, string>, ticks: string[]) => void;
  onCancel?: () => void;
  onDraftChange?: (draft: ArtefactDraft) => void;
  channelFeed?: ChannelFeed;
};

export type ArtefactDraft = NonNullable<shift.ArtefactForm['prefill']>;

export type EditorView<Type extends shift.ArtefactView['type']> = Extract<
  shift.ArtefactView,
  { type: Type }
>;

type Draft = {
  fields: Record<string, string>;
  ticks: string[];
  setField: (id: string, value: string) => void;
  setTick: (id: string, checked: boolean) => void;
  setSelection: (id: string, value: string) => void;
  errorId?: string;
};

export type EditorLayoutProps<View> = {
  form: shift.ArtefactForm;
  view: View;
  busy: boolean;
  draft: Draft;
  selects: ReactNode;
  channelFeed?: ChannelFeed;
};

export const controlClass =
  'w-full min-w-0 rounded-md border border-slate-400/60 bg-transparent px-3 py-2 text-sm placeholder:text-current/60 max-lg:text-base focus:outline-none focus-visible:outline-none';

const darkControlClass =
  'w-full min-w-0 rounded-md border border-slate-600 bg-[#0f172a] px-3 py-2 text-sm text-slate-100 placeholder:text-slate-400 max-lg:text-base focus:border-sky-400 focus:outline-none focus-visible:outline-none';

const channelInputClass =
  'block h-10 min-h-10 w-full min-w-0 rounded-2xl border-2 border-toon-ink bg-toon-paper px-3 py-2 text-sm font-semibold leading-5 text-toon-ink placeholder:text-toon-ink-faint focus:outline-none focus-visible:outline-none read-only:opacity-60';

const optionTick = (selectId: string, optionId: string) =>
  `${selectId}=${optionId}`;

export const reasonFieldId = (selectId: string) => `${selectId}__why`;

export function selectedOption(select: shift.ArtefactSelect, ticks: string[]) {
  return (
    select.options.find(({ id }) => ticks.includes(optionTick(select.id, id)))
      ?.id ?? ''
  );
}

export function EditorForm<View>({
  form,
  view,
  busy,
  submitLabel,
  onSubmit,
  onCancel,
  onDraftChange,
  channelFeed,
  tone = 'desktop',
  inlinePlaceholder,
  Layout,
}: ArtefactEditorProps & {
  view: View;
  tone?: 'desktop' | 'channel' | 'dark' | 'mail';
  inlinePlaceholder?: string;
  Layout: (props: EditorLayoutProps<View>) => ReactNode;
}) {
  const [{ fields, ticks }, setDraft] = useState<ArtefactDraft>(() => ({
    fields: restoreMailFields(form, form.prefill?.fields ?? {}),
    ticks: form.prefill?.ticks ?? [],
  }));
  const updateDraft = (next: ArtefactDraft) => {
    setDraft(next);
    onDraftChange?.(next);
  };
  const [showError, setShowError] = useState(false);
  const errorId = useId();
  const selects = form.selects ?? [];
  const fieldIds = [
    ...form.fields.map(({ id }) => id),
    ...selects
      .filter(({ reason }) => reason)
      .map(({ id }) => reasonFieldId(id)),
  ];
  const validTicks = form.ticks
    .map(({ id }) => id)
    .filter((id) => ticks.includes(id));
  for (const select of selects) {
    const option = selectedOption(select, ticks);
    if (option) validTicks.push(optionTick(select.id, option));
  }
  const empty =
    fieldIds.length > 0 &&
    validTicks.length === 0 &&
    fieldIds.every((id) => !fields[id]?.trim());
  const invalid = showError && empty;

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy) return;
    if (empty) {
      setShowError(true);
      event.currentTarget
        .querySelector<HTMLElement>('textarea, input[type="text"]')
        ?.focus();
      return;
    }

    setShowError(false);
    onSubmit(
      Object.fromEntries(fieldIds.map((id) => [id, (fields[id] ?? '').trim()])),
      validTicks,
    );
  }

  const draft: Draft = {
    fields,
    ticks,
    setField: (id, value) =>
      updateDraft({ fields: { ...fields, [id]: value }, ticks }),
    setTick: (id, checked) => {
      const otherTicks = ticks.filter((tick) => tick !== id);
      updateDraft({
        fields,
        ticks: checked ? [...otherTicks, id] : otherTicks,
      });
    },
    setSelection: (id, value) => {
      const otherTicks = ticks.filter((tick) => !tick.startsWith(`${id}=`));
      updateDraft({
        fields,
        ticks: value ? [...otherTicks, optionTick(id, value)] : otherTicks,
      });
    },
    errorId: invalid ? errorId : undefined,
  };

  const singleChannelField =
    tone === 'channel' && form.fields.length === 1 ? form.fields[0] : null;

  return (
    <form
      className={
        tone === 'channel'
          ? 'desktop-editor-form @container flex h-full min-h-0 flex-col'
          : 'desktop-editor-form @container'
      }
      onSubmit={submit}
      aria-label={form.title}
      aria-busy={busy || undefined}
    >
      <Layout
        form={form}
        view={view}
        busy={busy}
        draft={draft}
        channelFeed={channelFeed}
        selects={
          selects.length > 0 && (
            <EditorSelects
              selects={selects}
              draft={draft}
              busy={busy}
              dark={tone === 'dark'}
              stacked={
                view != null &&
                typeof view === 'object' &&
                'type' in view &&
                view.type === 'note'
              }
            />
          )
        }
      />
      {tone === 'channel' ? (
        <div className="desktop-editor-footer" data-tone="channel">
          {invalid && (
            <p id={errorId} role="alert" className="px-1 text-xs font-bold">
              Viết ít nhất một phần rồi gửi nhé.
            </p>
          )}
          {singleChannelField ? (
            <div className="flex items-center gap-2">
              <label className="min-w-0 flex-1">
                <span className="sr-only">{singleChannelField.label}</span>
                {singleChannelField.multiline === false ? (
                  <input
                    type="text"
                    id="composer"
                    name={singleChannelField.id}
                    value={draft.fields[singleChannelField.id] ?? ''}
                    readOnly={busy}
                    placeholder={
                      singleChannelField.placeholder ?? inlinePlaceholder
                    }
                    maxLength={4000}
                    aria-invalid={draft.errorId ? true : undefined}
                    aria-describedby={draft.errorId}
                    onChange={(event) =>
                      draft.setField(singleChannelField.id, event.target.value)
                    }
                    className={channelInputClass}
                  />
                ) : (
                  <textarea
                    id="composer"
                    name={singleChannelField.id}
                    rows={1}
                    value={draft.fields[singleChannelField.id] ?? ''}
                    readOnly={busy}
                    placeholder={
                      singleChannelField.placeholder ?? inlinePlaceholder
                    }
                    maxLength={4000}
                    aria-invalid={draft.errorId ? true : undefined}
                    aria-describedby={draft.errorId}
                    onChange={(event) =>
                      draft.setField(singleChannelField.id, event.target.value)
                    }
                    onKeyDown={(event) => {
                      if (
                        event.key === 'Enter' &&
                        !event.shiftKey &&
                        !event.nativeEvent.isComposing
                      ) {
                        event.preventDefault();
                        event.currentTarget.form?.requestSubmit();
                      }
                    }}
                    className={`${channelInputClass} resize-none`}
                  />
                )}
              </label>
              <button
                type="submit"
                disabled={busy}
                aria-label={submitLabel}
                className="grid size-10 shrink-0 place-items-center rounded-full border-2 border-toon-ink bg-toon-mustard text-toon-ink shadow-toon-sm transition-[translate,box-shadow] duration-150 hover:shadow-toon active:translate-y-0.5 focus-visible:outline-none focus-visible:shadow-toon-focus disabled:cursor-not-allowed disabled:opacity-50 disabled:shadow-none"
              >
                <Send size={16} strokeWidth={2.6} aria-hidden />
                <span className="sr-only">{submitLabel}</span>
              </button>
            </div>
          ) : (
            <div className="flex items-center justify-end gap-2">
              {onCancel && (
                <button
                  type="button"
                  onClick={onCancel}
                  disabled={busy}
                  className="rounded-md px-2 py-1 text-xs font-bold text-toon-ink-soft transition hover:bg-toon-ink/5 hover:text-toon-ink focus-visible:outline-none focus-visible:shadow-toon-focus disabled:opacity-60"
                >
                  Để sau
                </button>
              )}
              <button
                type="submit"
                disabled={busy}
                className="inline-flex min-h-10 shrink-0 items-center justify-center gap-1.5 rounded-2xl border-2 border-toon-ink bg-toon-mustard px-3.5 py-2 font-toon text-xs font-extrabold text-toon-ink shadow-toon-sm transition hover:shadow-toon active:translate-y-px focus-visible:outline-none focus-visible:shadow-toon-focus disabled:opacity-60"
              >
                <span>{submitLabel}</span>
                <Send size={15} strokeWidth={2.6} aria-hidden />
              </button>
            </div>
          )}
        </div>
      ) : (
        <div
          className={
            tone === 'dark'
              ? 'desktop-editor-footer border-slate-700 bg-[#131c31] text-slate-100'
              : 'desktop-editor-footer'
          }
          data-tone={tone}
        >
          {invalid && (
            <p
              id={errorId}
              role="alert"
              className={tone === 'dark' ? 'text-sm text-rose-300' : 'text-sm'}
            >
              Viết ít nhất một phần rồi gửi nhé.
            </p>
          )}
          {onCancel && (
            <button
              type="button"
              onClick={onCancel}
              disabled={busy}
              className={
                tone === 'dark'
                  ? 'rounded-md border border-slate-600 px-3 py-2 text-sm font-medium text-slate-200 transition hover:border-slate-500 hover:bg-slate-800 hover:text-white max-lg:min-h-11 disabled:opacity-60'
                  : 'rounded-md px-3 py-2 text-sm font-medium hover:bg-slate-400/15 max-lg:min-h-11 disabled:opacity-60'
              }
            >
              Để sau
            </button>
          )}
          <button
            type="submit"
            disabled={busy}
            className={
              tone === 'dark'
                ? 'rounded-md bg-emerald-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-emerald-500 max-lg:min-h-11 disabled:opacity-60'
                : tone === 'mail'
                  ? 'inline-flex min-h-11 items-center gap-2 rounded-xl border-2 border-toon-ink bg-toon-mustard px-4 py-2 text-sm font-extrabold shadow-toon-sm hover:bg-toon-mustard-deep focus-visible:outline-none focus-visible:shadow-toon-focus disabled:opacity-60'
                  : 'rounded-md bg-blue-700 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-800 max-lg:min-h-11 disabled:opacity-60'
            }
          >
            {tone === 'mail' && (
              <Send size={15} strokeWidth={2.5} aria-hidden />
            )}
            {submitLabel}
          </button>
        </div>
      )}
    </form>
  );
}

export function EditorField({
  field,
  draft,
  busy,
  rows = 3,
  hideLabel = false,
  id,
  dark = false,
  controlClassName,
}: {
  field: shift.ArtefactField;
  draft: Draft;
  busy: boolean;
  rows?: number;
  hideLabel?: boolean;
  id?: string;
  dark?: boolean;
  controlClassName?: string;
}) {
  const inputClass =
    controlClassName ?? (dark ? darkControlClass : controlClass);
  const props = {
    id,
    name: field.id,
    value: draft.fields[field.id] ?? '',
    readOnly: busy,
    placeholder: field.placeholder,
    maxLength: 4000,
    'aria-invalid': draft.errorId ? true : undefined,
    'aria-describedby': draft.errorId,
    onChange: (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      draft.setField(field.id, event.target.value),
  };

  return (
    <label className="block min-w-0">
      <span
        className={
          hideLabel
            ? 'sr-only'
            : dark
              ? 'mb-1.5 block text-sm font-semibold text-slate-200'
              : 'mb-1.5 block text-sm font-semibold'
        }
      >
        {field.label}
      </span>
      {field.multiline === false ? (
        <input type="text" className={inputClass} {...props} />
      ) : (
        <textarea rows={rows} className={`${inputClass} resize-y`} {...props} />
      )}
    </label>
  );
}

export function EditorTicks({
  ticks,
  draft,
  busy,
  legend = 'Đánh dấu',
  dark = false,
  showTick,
}: {
  ticks: shift.ArtefactForm['ticks'];
  draft: Draft;
  busy: boolean;
  legend?: string;
  dark?: boolean;
  showTick?: (id: string) => boolean;
}) {
  if (ticks.length === 0) return null;

  return (
    <fieldset className="space-y-2">
      <legend
        className={
          dark
            ? 'mb-2 text-sm font-semibold text-slate-200'
            : 'mb-2 text-sm font-semibold'
        }
      >
        {legend}
      </legend>
      {ticks.map(({ id, label }) => (
        <label
          key={id}
          hidden={showTick && !showTick(id)}
          className="items-start gap-2 text-sm [&:not([hidden])]:flex"
        >
          <input
            type="checkbox"
            data-tick-id={id}
            className={
              dark
                ? 'mt-0.5 size-4 shrink-0 accent-sky-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400'
                : 'mt-0.5 size-4 shrink-0 accent-blue-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500'
            }
            checked={draft.ticks.includes(id)}
            disabled={busy}
            onChange={(event) => draft.setTick(id, event.target.checked)}
          />
          {label}
        </label>
      ))}
    </fieldset>
  );
}

const incidentAssessments: Record<string, string> = {
  loai: 'Dữ kiện bác bỏ',
  giu: 'Dữ kiện ủng hộ',
  chua_ro: 'Chưa đủ dữ kiện',
};

function EditorSelects({
  selects,
  draft,
  busy,
  dark = false,
  stacked = false,
}: {
  selects: shift.ArtefactSelect[];
  draft: Draft;
  busy: boolean;
  dark?: boolean;
  stacked?: boolean;
}) {
  if (stacked) {
    return (
      <ul className="mt-3 divide-y divide-toon-ink/15 rounded-xl border border-toon-ink/20">
        {selects.map((select) => {
          const choice = selectedOption(select, draft.ticks);
          return (
            <li key={select.id} className="space-y-2 p-3">
              <label className="flex flex-wrap items-center justify-between gap-2 text-sm font-bold">
                {select.label}
                <select
                  aria-label={'Đánh giá: ' + select.label}
                  data-select-id={select.id}
                  className="min-h-10 max-w-full rounded-md border border-toon-ink/30 bg-toon-cream px-2 focus-visible:outline-2"
                  disabled={busy}
                  value={choice}
                  onChange={(event) =>
                    draft.setSelection(select.id, event.target.value)
                  }
                >
                  <option value="">Chọn đánh giá…</option>
                  {select.options.map(({ id, label }) => (
                    <option key={id} value={id}>
                      {incidentAssessments[id] ?? label}
                    </option>
                  ))}
                </select>
              </label>
              {select.reason && choice && (
                <EditorField
                  field={{
                    id: reasonFieldId(select.id),
                    label: 'Vì sao: ' + select.label,
                    multiline: true,
                  }}
                  draft={draft}
                  busy={busy}
                  rows={2}
                  controlClassName="work-paragraph"
                />
              )}
            </li>
          );
        })}
      </ul>
    );
  }
  const hasReason = selects.some(({ reason }) => reason);
  const inputClass = dark ? darkControlClass : controlClass;
  return (
    <div className="overflow-x-auto">
      <table className="w-full border-collapse text-left text-sm @max-lg:block">
        <caption className="sr-only">Bảng giả thuyết</caption>
        <thead className="bg-slate-500/10 @max-lg:sr-only">
          <tr>
            <th scope="col" className="px-3 py-2">
              Giả thuyết
            </th>
            <th scope="col" className="px-3 py-2">
              Đánh giá
            </th>
            {hasReason && (
              <th scope="col" className="px-3 py-2">
                Vì sao
              </th>
            )}
          </tr>
        </thead>
        <tbody className="@max-lg:block">
          {selects.map((select) => (
            <tr
              key={select.id}
              className={
                dark
                  ? 'border-b border-slate-700 align-top @max-lg:block @max-lg:space-y-2 @max-lg:py-3'
                  : 'border-b border-slate-200 align-top @max-lg:block @max-lg:space-y-2 @max-lg:py-3'
              }
            >
              <th
                scope="row"
                className="min-w-32 px-3 py-3 font-medium @max-lg:block @max-lg:min-w-0 @max-lg:py-0"
              >
                {select.label}
              </th>
              <td className="min-w-32 px-3 py-2 @max-lg:block @max-lg:min-w-0 @max-lg:py-0">
                <select
                  aria-label={`Đánh giá: ${select.label}`}
                  data-select-id={select.id}
                  className={inputClass}
                  disabled={busy}
                  value={selectedOption(select, draft.ticks)}
                  onChange={(event) =>
                    draft.setSelection(select.id, event.target.value)
                  }
                >
                  <option value="">Chọn…</option>
                  {select.options.map(({ id, label }) => (
                    <option key={id} value={id}>
                      {label}
                    </option>
                  ))}
                </select>
              </td>
              {hasReason && (
                <td className="min-w-40 px-3 py-2 @max-lg:block @max-lg:min-w-0 @max-lg:py-0">
                  {select.reason && (
                    <EditorField
                      field={{
                        id: reasonFieldId(select.id),
                        label: `Vì sao: ${select.label}`,
                        multiline: true,
                      }}
                      draft={draft}
                      busy={busy}
                      rows={2}
                      hideLabel
                      dark={dark}
                    />
                  )}
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
