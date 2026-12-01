import type { shift } from '@datn/game-core';

export function restoreMailFields(
  form: shift.ArtefactForm,
  fields: Record<string, string>,
) {
  if (form.view?.type !== 'mail' || fields.__mail_body === undefined)
    return fields;

  const { __mail_body: body, ...rest } = fields;
  const subject = form.view.subject_field;
  const bodyFields = form.fields.filter(({ id }) => id !== subject);
  const paragraphs = body.trim().split(/\r?\n[ \t]*\r?\n/);
  bodyFields.forEach(({ id }, index) => {
    rest[id] ??=
      index === bodyFields.length - 1
        ? paragraphs.slice(index).join('\n\n')
        : (paragraphs[index] ?? '');
  });
  return rest;
}
