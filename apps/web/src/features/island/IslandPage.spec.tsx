import { fireEvent, screen, within } from '@testing-library/react';
import { Route, Routes } from 'react-router-dom';
import { beforeEach, expect, it, vi } from 'vitest';
import type { QuestCard } from '../../api/types';
import { renderWithProviders } from '../../test/renderWithProviders';
import IslandPage from './IslandPage';

const state = vi.hoisted(() => ({
  quests: [] as QuestCard[],
  mutate: vi.fn(),
}));

vi.mock('../../api/hooks', () => ({
  useIsland: () => ({
    data: {
      company: { name: 'Sao Bắc Commerce', blurb: 'Đội Back-end' },
      occupationCode: 'SWE_BACKEND',
      level: {
        levelNo: 3,
        title: 'Junior Backend Engineer',
        outputKeywords: [],
      },
      onboard: { seen: true, slides: [] },
      mainQuests: state.quests,
      sideQuests: [],
      progress: { done: 0, total: state.quests.length },
    },
  }),
  useStartRun: () => ({ mutate: state.mutate }),
}));

const quest: QuestCard = {
  taskId: 'incident',
  title: 'Xử lý sự cố đơn hàng',
  situation: 'Khách gặp lỗi khi mở lịch sử đơn.',
  goal: 'Tìm nguyên nhân trước 12:00.',
  minutes: 140,
  status: 'NEW',
  runId: null,
  bestScore: null,
};

function open(quests: QuestCard[]) {
  state.quests = quests;
  renderWithProviders(
    <Routes>
      <Route path="/islands/:enrolmentId" element={<IslandPage />} />
    </Routes>,
    '/islands/placement',
  );
}

beforeEach(() => state.mutate.mockClear());

it('starts the only quest directly from the lobby', () => {
  open([quest]);
  expect(screen.queryByRole('navigation', { name: 'Chọn ca làm' })).toBeNull();
  fireEvent.click(screen.getByRole('button', { name: 'Vào màn chơi' }));
  expect(state.mutate).toHaveBeenCalledWith(
    { taskId: quest.taskId, enrolmentId: 'placement' },
    expect.objectContaining({ onSuccess: expect.any(Function) }),
  );
});

it('prioritizes an ongoing quest and updates the brief and actions when switching', () => {
  open([
    quest,
    {
      ...quest,
      taskId: 'follow-up',
      title: 'Báo lại cho khách',
      goal: 'Cập nhật tình hình xử lý.',
      status: 'IN_PROGRESS',
      runId: 'ongoing',
    },
  ]);
  expect(
    screen.getByRole('heading', { level: 1, name: 'Báo lại cho khách' }),
  ).toBeTruthy();
  expect(
    screen.getByRole('link', { name: 'Chơi tiếp' }).getAttribute('href'),
  ).toBe('/play/ongoing');

  const selector = screen.getByRole('navigation', { name: 'Chọn ca làm' });
  fireEvent.click(
    within(selector).getByRole('button', { name: /Xử lý sự cố/ }),
  );
  expect(screen.getByText(quest.goal)).toBeTruthy();
  expect(screen.getByRole('button', { name: 'Vào màn chơi' })).toBeTruthy();
});

it('keeps access to the dossier and route back when there are no published quests', () => {
  open([]);
  expect(screen.getByText('Cấp này chưa có ca làm để bắt đầu.')).toBeTruthy();
  expect(screen.getByRole('button', { name: 'Hồ sơ công việc' })).toBeTruthy();
  expect(screen.getByRole('link', { name: 'Về lộ trình' })).toBeTruthy();
  expect(screen.queryByRole('button', { name: 'Vào màn chơi' })).toBeNull();
});
