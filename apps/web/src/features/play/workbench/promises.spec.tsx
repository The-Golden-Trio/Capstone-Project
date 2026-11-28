import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, expect, it } from 'vitest';
import type { SceneView } from '../../../api/types';
import { PromiseSchedule } from './promises';

afterEach(cleanup);

function scene(
  time: string,
  promises: SceneView['notebook']['promises'],
): SceneView {
  return {
    clock: {
      time,
      start: '09:40',
      deadline: '12:00',
      pointsUsed: 0,
      budget: 28,
      remaining: 28,
      minutesPerPoint: 5,
    },
    hintsUsed: 0,
    notebook: { facts: [], promises },
  } as unknown as SceneView;
}

function renderSchedule(view: SceneView) {
  render(<PromiseSchedule scene={view} />);
}

const promise = (id: string, label: string, status: string) => ({
  id,
  label,
  status,
});

it('hiện giờ và việc trong lịch nhắc', () => {
  renderSchedule(
    scene('10:05', [promise('p1', 'Gọi chị Linh lúc 11:30', 'open')]),
  );
  const chip = screen.getByText('Gọi chị Linh').closest('li');
  expect(chip?.getAttribute('data-promise-state')).toBe('open');
  expect(chip?.querySelector('time')?.textContent).toBe('11:30');
  expect(screen.getByText('Đang chờ')).toBeTruthy();
  expect(screen.getByText('Còn 85 phút trong ca')).toBeTruthy();
});

it('báo sắp tới giờ trong cửa sổ giữ lời, và trễ hẹn bằng chữ chứ không chỉ màu', () => {
  renderSchedule(
    scene('11:25', [
      promise('p1', 'Gọi chị Linh lúc 11:30', 'open'),
      promise('p2', 'Nhắn anh An lúc 10:00', 'late'),
    ]),
  );
  expect(screen.getByText('Sắp tới giờ')).toBeTruthy();
  expect(screen.getByText('Trễ hẹn')).toBeTruthy();
});

it('tách lời hẹn theo sự kiện và lịch sử đã giữ', () => {
  renderSchedule(
    scene('10:05', [
      promise('p1', 'Báo chị Linh khi anh An duyệt bản sửa', 'open'),
      promise('p2', 'Gọi chị Linh lúc 10:00', 'kept'),
    ]),
  );
  expect(
    screen.getByText('Báo chị Linh khi anh An duyệt bản sửa'),
  ).toBeTruthy();
  expect(screen.getByText('Theo sự kiện')).toBeTruthy();
  expect(screen.getByText('Đã xong')).toBeTruthy();
  expect(screen.getByRole('list', { name: 'Lịch sử lời hẹn' })).toBeTruthy();
});
