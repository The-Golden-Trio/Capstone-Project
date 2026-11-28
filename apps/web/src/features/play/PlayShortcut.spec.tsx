import { fireEvent, screen, waitFor } from '@testing-library/react';
import { Route, Routes } from 'react-router-dom';
import { expect, it, vi } from 'vitest';
import {
  renderWithProviders,
  signInDemo,
} from '../../test/renderWithProviders';
import * as apiModule from '../../api';
import PlayPage from './PlayPage';

async function openPlay(query = '') {
  await signInDemo();
  const run = await apiModule.api.play.start('SWE_BACKEND.L3.m2', null);
  renderWithProviders(
    <Routes>
      <Route path="/play/:runId" element={<PlayPage />} />
    </Routes>,
    `/play/${run.runId}${query}`,
  );
  await screen.findByRole('heading', {
    name: 'Chín trăm đơn của Minh Phát',
    level: 2,
  });
}

it('starts the demo shortcut from an input and prevents the default', async () => {
  await openPlay();
  expect(
    screen.queryByRole('button', { name: 'Xem lượt chơi mẫu' }),
  ).toBeNull();
  const input = document.createElement('input');
  document.body.appendChild(input);
  const event = new KeyboardEvent('keydown', {
    code: 'KeyA',
    ctrlKey: true,
    altKey: true,
    bubbles: true,
    cancelable: true,
  });
  fireEvent(input, event);
  expect(event.defaultPrevented).toBe(true);
  await waitFor(() =>
    expect(screen.getByLabelText('Đường dẫn').textContent).toContain(
      '?autoplay=lan',
    ),
  );
  input.remove();
});

it('does not start the shortcut for live play', async () => {
  vi.spyOn(apiModule, 'sourceOf').mockReturnValue('live');
  await openPlay();
  fireEvent.keyDown(window, { code: 'KeyA', ctrlKey: true, altKey: true });
  expect(screen.getByLabelText('Đường dẫn').textContent).not.toContain(
    'autoplay',
  );
});

it('does not restart a running script on the shortcut', async () => {
  await openPlay('?autoplay=lan');
  const event = new KeyboardEvent('keydown', {
    code: 'KeyA',
    ctrlKey: true,
    altKey: true,
    cancelable: true,
  });
  fireEvent(window, event);
  expect(event.defaultPrevented).toBe(false);
  expect(screen.getByLabelText('Đường dẫn').textContent).toContain(
    '?autoplay=lan',
  );
});
