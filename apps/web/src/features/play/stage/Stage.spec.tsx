import { cleanup, fireEvent, screen } from '@testing-library/react';
import { expect, it, vi } from 'vitest';
import type { ShiftRun, TranscriptLine } from '../../../api/types';
import { renderWithProviders } from '../../../test/renderWithProviders';
import { Stage } from '../Stage';
import { partnerThreadLines, threadLines } from './form';

const line = (
  seq: number,
  kind: TranscriptLine['kind'],
  speaker: string,
  extra: Partial<TranscriptLine> = {},
): TranscriptLine => ({
  seq,
  kind,
  speaker,
  text: `Nhịp ${seq}`,
  at: 0,
  context: 'conv:c1',
  ...extra,
});

const bots = new Set(['bot_deploy']);

it('khung tin nhắn gồm lời hai bên và tin bot, dừng ở lời dẫn cảnh', () => {
  const shown = [
    line(1, 'npc', 'a', { channel: 'chat' }),
    line(2, 'scene', ''),
    line(3, 'npc', 'a', { channel: 'chat' }),
    line(4, 'player', 'player', { channel: 'chat' }),
    line(5, 'system', 'bot_deploy'),
    line(6, 'system', 'system'),
    line(7, 'npc', 'a', { channel: 'chat' }),
  ];
  const seqs = (lines: TranscriptLine[]) => lines.map((l) => l.seq);
  expect(seqs(threadLines(shown, bots, null))).toEqual([3, 4, 5, 7]);
  expect(seqs(threadLines(shown, bots, shown[4]))).toEqual([3, 4, 7]);
});

it('hai cuộc chat liền nhau với người khác nhau không gộp một khung', () => {
  const shown = [
    line(1, 'npc', 'an', { channel: 'chat', context: 'conv:c1' }),
    line(2, 'player', 'player', { channel: 'chat', context: 'conv:c1' }),
    line(3, 'npc', 'an', { channel: 'chat', context: 'node:review' }),
    line(4, 'npc', 'linh', { channel: 'chat', context: 'conv:c2' }),
    line(5, 'player', 'player', { channel: 'chat', context: 'conv:c2' }),
    line(6, 'system', 'bot_deploy', { context: 'conv:c2' }),
    line(7, 'npc', 'linh', { channel: 'chat', context: 'conv:c2' }),
  ];
  const seqs = (lines: TranscriptLine[]) => lines.map((l) => l.seq);
  expect(seqs(threadLines(shown, bots, null))).toEqual([4, 5, 6, 7]);
  expect(seqs(threadLines(shown.slice(0, 3), bots, null))).toEqual([3]);
  expect(seqs(threadLines(shown.slice(0, 2), bots, null))).toEqual([1, 2]);
});

it('nhóm chat giữ đủ thành viên và lời người chơi', () => {
  const shown = [
    line(1, 'npc', 'an', { channel: 'group', context: 'conv:g1' }),
    line(2, 'npc', 'linh', { channel: 'group', context: 'conv:g1' }),
    line(3, 'player', 'player', { channel: 'group', context: 'conv:g1' }),
    line(4, 'npc', 'binh', { channel: 'group', context: 'conv:g1' }),
  ];
  expect(threadLines(shown, bots, null).map((l) => l.seq)).toEqual([
    1, 2, 3, 4,
  ]);
});

it('một nút trong kênh chat giữ lời dẫn, câu trả lời và phản ứng', () => {
  const shown = [
    line(1, 'npc', 'an', { channel: 'chat', context: 'conv:c1' }),
    line(2, 'npc', 'linh', { channel: 'chat', context: 'node:n1' }),
    line(3, 'player', 'player', { channel: 'chat', context: 'node:n1' }),
    line(4, 'npc', 'linh', { channel: 'chat', context: 'node:n1' }),
  ];
  expect(threadLines(shown, bots, null).map((l) => l.seq)).toEqual([2, 3, 4]);
});

it('partnerThreadLines giữ trọn lịch sử chat 1-1 qua nhiều cuộc trò chuyện và loại trừ người khác / nhóm', () => {
  const shown = [
    line(1, 'npc', 'an', { channel: 'chat', context: 'node:n0' }),
    line(2, 'npc', 'an', { channel: 'chat', context: 'conv:c1' }),
    line(3, 'player', 'player', { channel: 'chat', context: 'conv:c1' }),
    line(4, 'scene', '', { context: 'action:open_log' }),
    line(5, 'npc', 'linh', { channel: 'chat', context: 'conv:linh1' }),
    line(6, 'player', 'player', { channel: 'chat', context: 'conv:linh1' }),
    line(7, 'npc', 'an', { channel: 'group', context: 'conv:g1' }),
    line(8, 'player', 'player', { channel: 'group', context: 'conv:g1' }),
    line(9, 'npc', 'an', { channel: 'chat', context: 'conv:c2' }),
    line(10, 'player', 'player', { channel: 'chat', context: 'conv:c2' }),
    line(11, 'player', 'player', { channel: 'chat', context: 'conv:c3' }),
  ];
  expect(partnerThreadLines(shown, 'an', 'conv:c3').map((l) => l.seq)).toEqual([
    1, 2, 3, 9, 10, 11,
  ]);
});

const run: ShiftRun = {
  runId: 'run-1',
  taskId: 'SWE_BACKEND.L3.m2',
  title: 'Chín trăm đơn của Minh Phát',
  goal: '',
  role: '',
  scene: null,
  cast: [{ slot: 'support', name: 'chị Linh', relation: 'CS' }],
  glossary: [],
  paused: false,
  ended: false,
  occupationCode: null,
  levelNo: null,
  enrolmentId: null,
};

function renderStage(
  build: (slot: string) => Partial<React.ComponentProps<typeof Stage>>,
) {
  const slot = run.cast[0].slot;
  renderWithProviders(
    <Stage
      run={run}
      lines={[]}
      current={null}
      queued={0}
      waitingLabel={null}
      bots={[{ id: 'bot_deploy', name: 'Bot deploy' }]}
      onAdvance={vi.fn()}
      {...build(slot)}
    />,
  );
}

it('lời dẫn cảnh có badge Hệ thống và ba dấu sao ở mỗi đầu', () => {
  const scene = line(1, 'scene', '', { text: 'Bạn mở Bảng theo dõi CSDL.' });
  renderStage(() => ({ lines: [scene], current: scene }));
  expect(
    screen.getAllByText('Bạn mở Bảng theo dõi CSDL.').length,
  ).toBeGreaterThan(0);
  const dialogue = screen.getByRole('button', {
    name: /Hiện trọn câu|Nghe nhịp tiếp theo/,
  });
  fireEvent.click(dialogue);
  expect(screen.getByText('Hệ thống')).toBeTruthy();
  expect(
    dialogue.parentElement?.querySelector('.stage-dialogue-text')?.textContent,
  ).toBe('***Bạn mở Bảng theo dõi CSDL.***');
});

it.each(['chat', 'call', 'group'] as const)(
  'không hiện %s trên sân khấu',
  (channel) => {
    renderStage((slot) => {
      const remote = line(1, 'npc', slot, { channel, text: 'Chào em.' });
      return { lines: [remote], current: remote, phone: true };
    });
    expect(screen.queryByText('Đang trò chuyện ở Chat.')).toBeNull();
    expect(screen.queryByRole('list', { name: 'Tin nhắn' })).toBeNull();
  },
);

it('không giữ khung chat trên sân khấu khi cuộc trò chuyện đã kết thúc', () => {
  renderStage((slot) => {
    const remote = line(1, 'npc', slot, { channel: 'chat', text: 'Chào em.' });
    return { lines: [remote], current: remote };
  });
  expect(screen.queryByRole('list', { name: 'Tin nhắn' })).toBeNull();
});

it('tin bot thành thẻ thông báo, hộp thoại giữ nhịp trò chuyện trước nó', () => {
  renderStage((slot) => {
    const npc = line(1, 'npc', slot, {
      channel: 'meet',
      text: 'Em xem giúp chị.',
    });
    const bot = line(2, 'system', 'bot_deploy', { text: 'Build #482 xong' });
    return { lines: [npc, bot], current: bot, queued: 1 };
  });
  const notice = screen.getByText('Build #482 xong').closest('[role="status"]');
  expect(notice?.textContent).toContain('Bot deploy');
  expect(screen.getByText('Em xem giúp chị.')).toBeTruthy();
});

it('nhân vật chỉ đứng trên sân khấu khi lời gần nhất là gặp trực tiếp', () => {
  const stand = (channel?: TranscriptLine['channel']) => {
    const npc = line(1, 'npc', 'support', { text: 'Chào em.', channel });
    renderStage(() => ({ lines: [npc], current: npc }));
    const standing = screen.queryByRole('figure', { name: 'chị Linh' });
    cleanup();
    return !!standing;
  };
  expect(stand('meet')).toBe(true);
  expect(stand(undefined)).toBe(true);
  expect(stand('call')).toBe(false);
  expect(stand('chat')).toBe(false);
  expect(stand('group')).toBe(false);
});

it('ẩn nhân vật khi chuyển sang lời dẫn hệ thống', () => {
  const npc = line(1, 'npc', 'support', { channel: 'meet' });
  const scene = line(2, 'scene', '', { text: 'Có một thay đổi mới.' });
  renderStage(() => ({ lines: [npc, scene], current: scene }));
  expect(screen.queryByRole('figure', { name: 'chị Linh' })).toBeNull();
});

it('hiện ngày, thứ, buổi và đồng hồ kim ở sân khấu', () => {
  const past = line(1, 'npc', 'support', { text: 'Nhịp cũ.' });
  const current = line(2, 'scene', '', { text: 'Nhịp hiện tại.' });
  const { container } = renderWithProviders(
    <Stage
      run={run}
      clock={{
        time: '09:40',
        start: '09:00',
        deadline: '12:00',
        pointsUsed: 8,
        budget: 36,
        remaining: 28,
        minutesPerPoint: 5,
      }}
      lines={[past, current]}
      current={current}
      queued={0}
      waitingLabel={null}
      bots={[{ id: 'bot_deploy', name: 'Bot deploy' }]}
      onAdvance={vi.fn()}
    />,
  );
  expect(container.querySelector('[data-clock-hand="hour"]')).toBeTruthy();
  expect(container.querySelector('[data-clock-hand="minute"]')).toBeTruthy();
  expect(screen.queryByText('DEADLINE')).toBeNull();
  expect(screen.queryByText('12:00')).toBeNull();
  expect(
    container.querySelector('time[datetime="2026-11-30"]')?.textContent,
  ).toBe('30/11');
  expect(screen.getByText(/thứ hai/i)).toBeTruthy();
  expect(screen.getByRole('img', { name: 'Sáng' })).toBeTruthy();
  expect(screen.getByText('09:40')).toBeTruthy();
  expect(screen.queryByText(/Xem lại hội thoại/)).toBeNull();
});
