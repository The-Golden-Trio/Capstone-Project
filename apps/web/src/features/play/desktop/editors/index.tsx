import { ArtefactForm } from '../../ArtefactForm';
import { ChannelComposer } from './ChannelComposer';
import {
  EditorField,
  EditorForm,
  EditorTicks,
  type ArtefactEditorProps,
  type ChannelFeed,
  type EditorLayoutProps,
} from './EditorForm';
import { IncidentNote } from './IncidentNote';
import { MailComposer } from './MailComposer';
import { OrderHistoryPatch } from './OrderHistoryPatch';
import { PatchEditor } from './PatchEditor';

export type { ChannelFeed };

export function ArtefactEditor(props: ArtefactEditorProps) {
  const { form, channelFeed, ...rest } = props;
  const view = form.view;

  switch (view?.type) {
    case 'patch':
      return (
        <EditorForm
          key={form.id}
          form={form}
          {...rest}
          view={view}
          tone="dark"
          Layout={
            form.id === 'ban_va' && view.path === 'src/orders/order-history.js'
              ? OrderHistoryPatch
              : PatchEditor
          }
        />
      );
    case 'mail':
      return (
        <EditorForm
          key={form.id}
          form={form}
          {...rest}
          view={view}
          tone="mail"
          Layout={MailComposer}
        />
      );
    case 'note':
      return (
        <EditorForm
          key={form.id}
          form={form}
          {...rest}
          view={view}
          Layout={IncidentNote}
        />
      );
    case 'channel': {
      const channelName = view.channel.startsWith('#')
        ? view.channel
        : `#${view.channel}`;
      return (
        <EditorForm
          key={form.id}
          form={form}
          {...rest}
          channelFeed={channelFeed}
          view={view}
          tone="channel"
          inlinePlaceholder={`Nhắn vào ${channelName}`}
          Layout={ChannelComposer}
        />
      );
    }
    default:
      if (form.selects?.length)
        return (
          <EditorForm
            key={form.id}
            form={form}
            {...rest}
            view={view}
            Layout={GenericEditor}
          />
        );
      return <ArtefactForm key={form.id} form={form} {...rest} />;
  }
}

function GenericEditor({
  form,
  draft,
  busy,
  selects,
}: EditorLayoutProps<unknown>) {
  return (
    <div className="space-y-4 bg-white p-4 text-slate-900">
      {form.fields.map((field) => (
        <EditorField key={field.id} field={field} draft={draft} busy={busy} />
      ))}
      <EditorTicks ticks={form.ticks} draft={draft} busy={busy} />
      {selects}
    </div>
  );
}
