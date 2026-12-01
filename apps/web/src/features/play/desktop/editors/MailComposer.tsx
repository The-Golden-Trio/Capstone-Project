import type { ReactNode } from 'react';
import type { shift } from '@datn/game-core';
import { Check, Mail } from 'lucide-react';
import { ToonButton } from '@datn/ui';
import {
  EditorField,
  EditorTicks,
  type EditorLayoutProps,
  type EditorView,
} from './EditorForm';

export function MailComposer({
  form,
  view,
  busy,
  draft,
  selects,
}: EditorLayoutProps<EditorView<'mail'>>) {
  const subject = form.fields.find(({ id }) => id === view.subject_field);
  const template = mailTemplates[form.id];
  const sections = mailSections(form.fields, view.subject_field, template);

  return (
    <div className="work-mail">
      <MailRecipient to={view.to} />
      {subject && (
        <div className="work-mail-subject-row">
          <span aria-hidden>Chủ đề</span>
          <EditorField
            field={{
              ...subject,
              multiline: false,
              placeholder: 'Nhập chủ đề email…',
            }}
            draft={draft}
            busy={busy}
            hideLabel
            controlClassName="work-mail-subject"
          />
        </div>
      )}
      <MailBody to={view.to} frame={template}>
        <div className="work-mail-sections">
          {sections.map((field) => (
            <EditorField
              key={field.id}
              field={field}
              draft={draft}
              busy={busy}
              rows={3}
              controlClassName="work-mail-section-input"
            />
          ))}
        </div>
      </MailBody>
      {(form.ticks.length > 0 || selects) && (
        <div className="work-mail-actions">
          <EditorTicks ticks={form.ticks} draft={draft} busy={busy} />
          {selects}
        </div>
      )}
    </div>
  );
}

type MailFrame = {
  introduction: string;
  closing: string;
  signature: string;
};

type MailTemplate = MailFrame & {
  sections: Record<string, string | undefined>;
};

const mailTemplates: Record<string, MailTemplate | undefined> = {
  email_an: {
    introduction:
      'Em xin báo cáo sự cố ảnh hưởng đến chức năng lịch sử đơn và đề xuất phương án khắc phục.',
    closing:
      'Kính mong anh phê duyệt phương án trên để em tiến hành triển khai.',
    signature: 'Lan',
    sections: {
      nguyen_nhan: 'Hiện trạng và nguyên nhân',
      huong_xu_ly: 'Bản sửa đề xuất và kết quả chạy thử',
      rui_ro: 'Theo dõi sau triển khai và phương án hoàn tác',
    },
  },
};

function mailSections(
  fields: shift.ArtefactField[],
  subjectId?: string,
  template?: MailTemplate,
) {
  return fields
    .filter(({ id }) => id !== subjectId)
    .map((field, index) => {
      const section = template?.sections[field.id];
      return {
        ...field,
        label: `${index + 1}. ${section ?? field.label}`,
        multiline: true,
        placeholder: undefined,
      };
    });
}

function MailBody({
  to,
  frame,
  children,
}: {
  to: string;
  frame?: MailFrame;
  children: ReactNode;
}) {
  return (
    <div className="work-mail-body">
      <p>
        {frame ? 'Kính gửi' : 'Chào'} {to},
      </p>
      {frame && <p>{frame.introduction}</p>}
      {children}
      {frame ? (
        <>
          <p>{frame.closing}</p>
          <div>
            <p>Trân trọng,</p>
            <p>{frame.signature}</p>
          </div>
        </>
      ) : (
        <p>Cảm ơn {to}.</p>
      )}
    </div>
  );
}

function MailRecipient({ to }: { to: string }) {
  return (
    <dl className="work-mail-recipient">
      <dt>Đến</dt>
      <dd>
        <Mail size={13} aria-hidden /> {to}
      </dd>
    </dl>
  );
}

export type SentMail = {
  to: string;
  subject?: string;
  frame?: MailFrame;
  sections: { id: string; heading: string; content: string }[];
};

export function toSentMail(
  form: EditorLayoutProps<EditorView<'mail'>>['form'],
  fields: Record<string, string>,
): SentMail | undefined {
  if (form.view?.type !== 'mail') return undefined;
  const { to, subject_field: subjectId } = form.view;
  const template = mailTemplates[form.id];
  return {
    to,
    subject: subjectId ? fields[subjectId] : undefined,
    frame: template,
    sections: mailSections(form.fields, subjectId, template)
      .filter(({ id }) => fields[id]?.trim())
      .map(({ id, label }) => ({ id, heading: label, content: fields[id] })),
  };
}

export function MailReceipt({
  mail,
  onClose,
}: {
  mail: SentMail;
  onClose: () => void;
}) {
  return (
    <div className="work-mail" data-mail-receipt>
      <p role="status" className="work-mail-sent">
        <Check size={16} aria-hidden /> Đã gửi email
      </p>
      <MailRecipient to={mail.to} />
      {mail.subject && (
        <p className="work-mail-subject-row">
          <span>Chủ đề</span>
          <strong>{mail.subject}</strong>
        </p>
      )}
      <MailBody to={mail.to} frame={mail.frame}>
        <div className="work-mail-sections">
          {mail.sections.map(({ id, heading, content }) => (
            <section key={id}>
              <h3 className="work-mail-section-heading">{heading}</h3>
              <p className="whitespace-pre-wrap">{content}</p>
            </section>
          ))}
        </div>
      </MailBody>
      <div className="work-mail-actions">
        <ToonButton size="sm" onClick={onClose}>
          Về danh sách việc
        </ToonButton>
      </div>
    </div>
  );
}
