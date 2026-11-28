import {
  renderWithProviders,
  signInDemo,
} from '../../../test/renderWithProviders';
import { fireEvent, screen, within } from '@testing-library/react';
import { expect, it, vi } from 'vitest';
import { api } from '../../../api';
import type { SceneView, TranscriptLine } from '../../../api/types';
import { PhonePanel } from './PhonePanel';

async function setup(
  channel?: 'chat' | 'call' | 'group',
  busy = false,
  peopleCount = 1,
) {
  await signInDemo();
  const run = await api.play.start('SWE_BACKEND.L3.m2', null);
  const original = await api.play.scene(run.runId);
  const person = run.cast[0];
  const people = run.cast
    .slice(0, Math.max(1, peopleCount))
    .map((member) => ({ slot: member.slot, name: member.name }));
  const line: TranscriptLine = {
    seq: 1,
    kind: 'npc',
    speaker: person.slot,
    text: 'Chào em',
    at: 0,
    context: 'conv:1',
    channel: channel ?? 'chat',
  };
  const scene: SceneView = channel
    ? {
        ...original,
        mode: 'conversation',
        conversation: {
          id: 'conv:1',
          channel,
          people,
          turns: 0,
          turnsLeftInPoint: 3,
        },
      }
    : { ...original, mode: 'phase', conversation: null, node: null };
  const end = vi.fn();
  const switchChannel = vi.fn();
  renderWithProviders(
    <PhonePanel
      run={run}
      scene={scene}
      lines={channel ? [line] : []}
      current={channel ? line : null}
      queued={0}
      waiting={null}
      busy={busy}
      blocked={null}
      clockHeld={false}
      liveReplySeconds={channel === 'call' ? 30 : undefined}
      footer={<textarea id="composer" aria-label="Trả lời" />}
      onAdvance={vi.fn()}
      onEnd={end}
      onPick={vi.fn()}
      onSwitchChannel={switchChannel}
    />,
  );
  return { person, people, scene, end, switchChannel };
}

it('shows the directory with the actual people and actions', async () => {
  const { person } = await setup();
  expect(screen.getByText(person.name)).toBeTruthy();
  expect(screen.queryByLabelText('Trả lời')).toBeNull();
  expect(screen.queryByText('JobChat')).toBeNull();
  expect(screen.queryByText(/Tin nhắn & Danh bạ/)).toBeNull();
});

it.each(['chat', 'group'] as const)(
  'shows %s messages and ends the conversation',
  async (channel) => {
    const { end } = await setup(channel);
    const phone = screen.getByRole('region', { name: 'Chat' });
    expect(within(phone).getByText('Chào em')).toBeTruthy();
    expect(within(phone).getByLabelText('Trả lời').id).toBe('composer');
    fireEvent.click(
      within(phone).getByRole('button', { name: 'Kết thúc trò chuyện' }),
    );
    expect(end).toHaveBeenCalledOnce();
  },
);

it('distinguishes group chat with member count and member names from 1-1 chat', async () => {
  const { people } = await setup('group', false, 2);
  const phone = screen.getByRole('region', { name: 'Chat' });
  expect(
    within(phone).getByText(`Nhóm chat · ${people.length} người`),
  ).toBeTruthy();
  expect(
    within(phone).getByText(people.map((p) => p.name).join(', ')),
  ).toBeTruthy();
});

it('shows the call with polite live caption and locks ending it while busy', async () => {
  const { end } = await setup('call', true);
  expect(screen.getByText('Đang gọi')).toBeTruthy();
  const caption = screen.getByText('Chào em');
  expect(caption.closest('[aria-live="polite"]')).toBeTruthy();
  const button = screen.getByRole('button', { name: 'Kết thúc trò chuyện' });
  expect(button.hasAttribute('disabled')).toBe(true);
  fireEvent.click(button);
  expect(end).not.toHaveBeenCalled();
});

it('shows the call button in 1-1 chat header and switches to call', async () => {
  const { switchChannel } = await setup('chat');
  const phone = screen.getByRole('region', { name: 'Chat' });
  const callBtn = within(phone).getByRole('button', { name: 'Gọi điện' });
  fireEvent.click(callBtn);
  expect(switchChannel).toHaveBeenCalledWith('call');
});

it('does not show the call button in group chat', async () => {
  await setup('group', false, 2);
  const phone = screen.getByRole('region', { name: 'Chat' });
  expect(within(phone).queryByRole('button', { name: 'Gọi điện' })).toBeNull();
});

it('puts the hang-up button after the reply box and removes the switch to chat', async () => {
  const { end } = await setup('call');
  const phone = screen.getByRole('region', { name: 'Chat' });
  const call = within(phone);
  const timer = call.getByRole('timer', {
    name: 'Thời gian còn lại để trả lời',
  });
  const caption = call.getByText('Chào em');
  const reply = call.getByRole('textbox', { name: 'Trả lời' });
  expect(timer.textContent).toBe('00:30');
  expect(
    timer.compareDocumentPosition(caption) & Node.DOCUMENT_POSITION_FOLLOWING,
  ).toBeTruthy();
  expect(
    caption.compareDocumentPosition(reply) & Node.DOCUMENT_POSITION_FOLLOWING,
  ).toBeTruthy();
  const hangUp = call.getByRole('button', { name: 'Kết thúc trò chuyện' });
  expect(
    reply.compareDocumentPosition(hangUp) & Node.DOCUMENT_POSITION_FOLLOWING,
  ).toBeTruthy();
  expect(hangUp.textContent).toContain('Cúp máy');
  expect(call.queryByRole('button', { name: 'Nhắn tin' })).toBeNull();
  expect(phone.querySelector('#stage-dialog')).toBeNull();
  fireEvent.click(hangUp);
  expect(end).toHaveBeenCalledOnce();
});

it('preserves 1-1 chat history across previous conversations with the same person and displays HH:MM timestamps', async () => {
  await signInDemo();
  const run = await api.play.start('SWE_BACKEND.L3.m2', null);
  const original = await api.play.scene(run.runId);
  const an = run.cast[0];
  const other = run.cast[1];
  const clock: SceneView['clock'] = {
    time: '10:15',
    start: '09:00',
    deadline: '12:00',
    pointsUsed: 15,
    budget: 36,
    remaining: 21,
    minutesPerPoint: 5,
  };
  const lines: TranscriptLine[] = [
    {
      seq: 1,
      kind: 'npc',
      speaker: an.slot,
      text: 'Em xem tình hình lúc sáng chưa?',
      at: 8,
      context: 'conv:c1',
      channel: 'chat',
    },
    {
      seq: 2,
      kind: 'player',
      speaker: 'player',
      text: 'Em đang mở dashboard rồi ạ.',
      at: 8,
      context: 'conv:c1',
      channel: 'chat',
    },
    {
      seq: 3,
      kind: 'scene',
      speaker: '',
      text: 'Bạn mở nhật ký lỗi.',
      at: 10,
      context: 'action:open_log',
    },
    {
      seq: 4,
      kind: 'npc',
      speaker: other.slot,
      text: 'Bên chị khách đang hỏi.',
      at: 11,
      context: 'conv:other',
      channel: 'chat',
    },
    {
      seq: 5,
      kind: 'npc',
      speaker: an.slot,
      text: 'Có kết quả mới chưa em?',
      at: 15,
      context: 'conv:c2',
      channel: 'chat',
    },
  ];
  const scene: SceneView = {
    ...original,
    clock,
    mode: 'conversation',
    conversation: {
      id: 'c2',
      channel: 'chat',
      people: [{ slot: an.slot, name: an.name }],
      turns: 0,
      turnsLeftInPoint: 3,
    },
  };
  renderWithProviders(
    <PhonePanel
      run={run}
      scene={scene}
      lines={lines}
      current={lines[4]}
      queued={0}
      waiting={null}
      busy={false}
      blocked={null}
      clockHeld={false}
      footer={<textarea id="composer" aria-label="Trả lời" />}
      onAdvance={vi.fn()}
      onEnd={vi.fn()}
      onPick={vi.fn()}
    />,
  );
  const thread = screen.getByRole('list', { name: 'Tin nhắn' });
  expect(
    within(thread).getByText('Em xem tình hình lúc sáng chưa?'),
  ).toBeTruthy();
  expect(within(thread).getByText('Em đang mở dashboard rồi ạ.')).toBeTruthy();
  expect(within(thread).getByText('Có kết quả mới chưa em?')).toBeTruthy();
  expect(within(thread).queryByText('Bên chị khách đang hỏi.')).toBeNull();
  const times = Array.from(thread.querySelectorAll('time')).map(
    (el) => el.textContent,
  );
  expect(times).toContain('09:40');
  expect(times).toContain('10:15');
});
