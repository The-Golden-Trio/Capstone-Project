import { renderWithProviders } from '../../test/renderWithProviders';
import {
  act,
  fireEvent,
  screen,
  waitFor,
  within,
} from '@testing-library/react';
import { assert, expect, it, vi } from 'vitest';
import { ArtefactForm } from './ArtefactForm';
import { Composer } from './Composer';
import { GlossaryText } from './stage/GlossaryText';
import { Notebook } from './Notebook';
import { Hud } from './Hud';
import { api } from '../../api';
import { signInDemo } from '../../test/renderWithProviders';
import type { SceneView } from '../../api/types';

const form = {
  id: 'patch',
  title: 'Bản vá',
  fields: [
    { id: 'why', label: 'Nguyên nhân', multiline: true },
    { id: 'how', label: 'Hướng xử lý', multiline: true },
  ],
  ticks: [],
  selects: [],
};

it('biểu mẫu trống báo một lỗi, focus đúng ô và vẫn cho gửi khi có một phần', () => {
  const onSubmit = vi.fn();
  renderWithProviders(
    <ArtefactForm
      form={form}
      submitLabel="Gửi bản vá"
      busy={false}
      onSubmit={onSubmit}
    />,
  );
  fireEvent.click(screen.getByRole('button', { name: /^Gửi bản vá$/ }));
  const input = screen.getByRole('textbox', { name: /^Nguyên nhân$/ });
  expect(screen.getAllByRole('alert')).toHaveLength(1);
  expect(document.activeElement).toBe(input);
  expect(input.getAttribute('aria-invalid')).toBe('true');
  expect(onSubmit).not.toHaveBeenCalled();
  fireEvent.change(input, { target: { value: '  Truy vấn N+1  ' } });
  fireEvent.click(screen.getByRole('button', { name: /^Gửi bản vá$/ }));
  expect(onSubmit).toHaveBeenCalledWith({ why: 'Truy vấn N+1', how: '' }, []);
  expect(screen.queryByRole('alert')).toBeNull();
});

it('không gửi lặp hoặc sửa bản nháp lúc biểu mẫu đang gửi', () => {
  const send = vi.fn();
  const { container } = renderWithProviders(
    <ArtefactForm form={form} submitLabel="Gửi" busy onSubmit={send} />,
  );
  expect(
    screen
      .getByRole('textbox', { name: /^Nguyên nhân$/ })
      .hasAttribute('readonly'),
  ).toBe(true);
  const element = container.querySelector('form');
  assert(element);
  fireEvent.submit(element);
  expect(send).not.toHaveBeenCalled();
});

it('sổ tay giữ thanh tab cố định, tìm lời thoại ở tab Dữ kiện và tìm thuật ngữ ở tab Wiki', async () => {
  await signInDemo();
  const run = await api.play.start('SWE_BACKEND.L3.m2', null);
  const scene = await api.play.scene(run.runId);
  const lines = [
    {
      seq: 1,
      kind: 'npc' as const,
      speaker: run.cast[0].slot,
      text: 'Cần kiểm tra nguyên nhân API chậm.',
      at: 0,
      context: 'node:test',
    },
  ];
  renderWithProviders(
    <Notebook run={run} scene={scene} lines={lines} onOpenDocument={vi.fn()} />,
  );
  fireEvent.click(screen.getByRole('tab', { name: /^Dữ kiện/ }));
  const search = screen.getByRole('textbox', { name: /Tìm trong lời thoại/ });
  fireEvent.change(search, { target: { value: 'z' } });
  expect(screen.getByText(/Nhập ít nhất 2 ký tự/).textContent).toContain(
    'ít nhất 2',
  );
  fireEvent.change(search, { target: { value: 'khong-co' } });
  expect(screen.getByText(/Không tìm thấy lời thoại/).textContent).toContain(
    'Không tìm thấy',
  );
  expect(screen.getByRole('tablist', { name: /Sổ tay/ })).toBeTruthy();
  fireEvent.change(search, { target: { value: 'nguyen nhan' } });
  expect(screen.getByText(/1 lời thoại khớp/).textContent).toContain(
    '1 lời thoại',
  );
  expect(screen.getByText(lines[0].text)).toBeTruthy();

  fireEvent.click(screen.getByRole('tab', { name: /^Wiki/ }));
  const wiki = screen.getByRole('textbox', { name: /Tìm trong wiki/ });
  fireEvent.change(wiki, { target: { value: 'csdl' } });
  expect(screen.getByText('CSDL')).toBeTruthy();
  expect(screen.queryByText('rollback')).toBeNull();
  expect(screen.getByRole('tablist', { name: /Sổ tay/ })).toBeTruthy();
});

it('mở hộp thoại Trợ giúp và chỉ dùng gợi ý khi người chơi chọn xem', () => {
  const onHint = vi.fn();
  renderWithProviders(
    <Hud
      title="Ca làm"
      scene={null}
      backTo="/galaxy"
      onHint={onHint}
      hintDisabled={false}
    />,
  );

  const helpButton = screen.getByRole('button', { name: 'Trợ giúp' });
  fireEvent.click(helpButton);
  const dialog = screen.getByRole('dialog', { name: 'Trợ giúp' });
  expect(
    within(dialog).getByText(
      'Câu trả lời có dùng gợi ý sẽ được đánh giá thấp hơn.',
    ),
  ).toBeTruthy();
  expect(onHint).not.toHaveBeenCalled();

  fireEvent.click(within(dialog).getByRole('button', { name: 'Đóng' }));
  expect(screen.queryByRole('dialog')).toBeNull();
  expect(onHint).not.toHaveBeenCalled();

  fireEvent.click(helpButton);
  fireEvent.click(
    within(screen.getByRole('dialog')).getByRole('button', {
      name: 'Xem gợi ý',
    }),
  );
  expect(onHint).toHaveBeenCalledOnce();
  expect(screen.queryByRole('dialog')).toBeNull();
});

it('mục tiêu và nhãn AI đều đọc được trên thanh trạng thái', () => {
  const goal = 'Tìm ra vì sao API chậm và báo anh An hướng xử lý trước 12:00.';
  renderWithProviders(
    <Hud
      title="Ca mẫu"
      goal={goal}
      scene={null}
      backTo="/galaxy"
      onHint={vi.fn()}
      hintDisabled={false}
      aiLabel="Lời nhân vật do AI dẫn dắt"
    />,
  );
  const header = within(screen.getByRole('banner'));
  expect(header.getByText(goal)).toBeTruthy();
  expect(header.getByTitle('Lời nhân vật do AI dẫn dắt')).toBeTruthy();
});

it('hết giờ gửi lỗi không tự spam và có thể gửi lại lượt timeout', async () => {
  vi.useFakeTimers();
  const send = vi.fn().mockResolvedValueOnce(false).mockResolvedValue(true);
  const scene = {
    mode: 'node',
    await: { kind: 'node_choice' },
    node: {
      id: 'timer',
      prompt: 'Chọn cách trả lời',
      timeLimitSeconds: 1,
      options: [{ key: 'a', text: 'Phương án A' }],
    },
  } as SceneView;
  renderWithProviders(
    <Composer
      scene={scene}
      busy={false}
      locked={false}
      onSend={send}
      onOpenNode={vi.fn()}
    />,
  );
  await act(async () => {
    await vi.advanceTimersByTimeAsync(5000);
  });
  expect(send).toHaveBeenCalledTimes(1);
  expect(send).toHaveBeenCalledWith({ kind: 'timeout' });
  expect(screen.getByRole('alert').textContent).toContain('Chưa ghi nhận');
  expect(
    screen
      .getByRole('button', { name: /Phương án A/ })
      .hasAttribute('disabled'),
  ).toBe(true);
  await act(async () =>
    fireEvent.click(
      screen.getByRole('button', { name: /Gửi lại lượt hết giờ/ }),
    ),
  );
  expect(send).toHaveBeenCalledTimes(2);
  expect(screen.queryByRole('alert')).toBeNull();
});

it('xác nhận gửi báo kết ca và cho huỷ để làm tiếp', async () => {
  await signInDemo();
  const run = await api.play.start('SWE_BACKEND.L3.m2', null);
  const original = await api.play.scene(run.runId);
  const send = vi.fn().mockResolvedValue(true);
  renderWithProviders(
    <Composer
      scene={{
        ...original,
        mode: 'confirm_end',
      }}
      busy={false}
      locked={false}
      onSend={send}
      onOpenNode={vi.fn()}
    />,
  );
  expect(screen.getByText(/Gửi xong thì ca này kết thúc/)).toBeTruthy();
  fireEvent.click(screen.getByRole('button', { name: /^Làm thêm$/ }));
  expect(send).toHaveBeenCalledWith({ kind: 'cancel_end' });
  fireEvent.click(screen.getByRole('button', { name: /^Gửi$/ }));
  expect(send).toHaveBeenCalledWith({ kind: 'confirm_end' });
});

it('cho gửi lời nhắn cuối ca hoặc bỏ qua từ khung trả lời', async () => {
  const send = vi.fn().mockResolvedValue(true);
  const prompt = 'Nhắn chị Linh trước khi kết ca?';
  const scene = {
    mode: 'node',
    await: { kind: 'last_word', to: 'support', prompt },
    node: null,
  } as SceneView;
  renderWithProviders(
    <Composer
      scene={scene}
      busy={false}
      locked={false}
      onSend={send}
      onOpenNode={vi.fn()}
    />,
  );
  const text = 'Chị ơi, anh An duyệt rồi ạ.';
  fireEvent.change(screen.getByRole('textbox', { name: prompt }), {
    target: { value: text },
  });
  await act(async () =>
    fireEvent.click(screen.getByRole('button', { name: 'Gửi' })),
  );
  expect(send).toHaveBeenNthCalledWith(1, { kind: 'say', text });
  fireEvent.click(screen.getByRole('button', { name: 'Bỏ qua' }));
  expect(send).toHaveBeenNthCalledWith(2, { kind: 'end_conversation' });
});

it('không hủy xác nhận kết ca bằng Escape hoặc nút đóng khi đang gửi', () => {
  const send = vi.fn().mockResolvedValue(true);
  renderWithProviders(
    <Composer
      scene={
        {
          mode: 'confirm_end',
          await: { kind: 'confirm_end', node: 'n3' },
          node: null,
        } as SceneView
      }
      busy
      locked={false}
      onSend={send}
      onOpenNode={vi.fn()}
    />,
  );
  fireEvent(
    screen.getByRole('dialog'),
    new Event('cancel', { cancelable: true }),
  );
  fireEvent.click(screen.getByRole('button', { name: 'Đóng' }));
  expect(send).not.toHaveBeenCalled();
});

it('thanh trạng thái demo không hiện nhãn AI', () => {
  renderWithProviders(
    <Hud
      title="Ca mẫu"
      scene={null}
      backTo="/galaxy"
      onHint={vi.fn()}
      hintDisabled={false}
    />,
  );
  expect(screen.queryByText(/AI giả|Lời nhân vật do AI dẫn dắt/)).toBeNull();
});

it('keeps the phone reply visible and read-only while waiting', () => {
  const send = vi.fn();
  const scene = {
    mode: 'conversation',
    await: { kind: 'conversation', conversation: 'c1' },
    conversation: {
      id: 'c1',
      channel: 'chat',
      people: [{ slot: 'support', name: 'chị Linh' }],
      turns: 0,
      turnsLeftInPoint: 3,
    },
    node: null,
  } as SceneView;
  renderWithProviders(
    <Composer
      scene={scene}
      phone
      busy={false}
      locked
      onSend={send}
      onOpenNode={vi.fn()}
    />,
  );
  expect(screen.getByRole('textbox').hasAttribute('readonly')).toBe(true);
  expect(
    screen.getByRole('button', { name: 'Gửi' }).hasAttribute('disabled'),
  ).toBe(true);
  expect(send).not.toHaveBeenCalled();
});

it('sổ tay có mục Hẹn giờ riêng bên cạnh Ghi chú, Dữ kiện và Wiki', async () => {
  await signInDemo();
  const run = await api.play.start('SWE_BACKEND.L3.m2', null);
  const scene = await api.play.scene(run.runId);
  renderWithProviders(<Notebook run={run} scene={scene} lines={[]} />);
  const tabs = screen
    .getAllByRole('tab')
    .map((t) => t.querySelector('span')?.textContent?.trim());
  expect(tabs).toEqual(['Ghi chú', 'Dữ kiện', 'Hẹn giờ', 'Wiki']);
  fireEvent.click(screen.getByRole('tab', { name: /^Hẹn giờ/ }));
  expect(
    screen.getByRole('heading', { name: 'Hẹn giờ trong ca' }),
  ).toBeTruthy();
  expect(screen.queryByRole('tab', { name: /Tài liệu|Tra cứu/ })).toBeNull();
  fireEvent.click(screen.getByRole('tab', { name: /^Wiki/ }));
  expect(screen.queryByText('Lời hứa')).toBeNull();
  expect(screen.getByText('Thuật ngữ')).toBeTruthy();
  expect(screen.getByText('Người trong ca')).toBeTruthy();
});

it('GlossaryText hiển thị văn bản thuần không gắn tooltip thuật ngữ', () => {
  renderWithProviders(
    <p>
      <GlossaryText
        text="Kiểm tra truy vấn N+1 trên database"
        glossary={[{ term: 'N+1', plain: 'Lặp nhiều câu query' }]}
      />
    </p>,
  );
  expect(screen.getByText('Kiểm tra truy vấn N+1 trên database')).toBeTruthy();
  expect(screen.queryByRole('button')).toBeNull();
});

it('ghi chú mở thanh công cụ trước, tạo theo màu + đếm 500 ký tự, sửa trực tiếp và chọn xoá', async () => {
  await signInDemo();
  const run = await api.play.start('SWE_BACKEND.L3.m2', null);
  const scene = await api.play.scene(run.runId);
  renderWithProviders(<Notebook run={run} scene={scene} lines={[]} />);

  // Ban đầu hiện thanh công cụ dưới cùng, không có nút chọn tất cả ở thanh dưới và chưa hiện ô nhập.
  expect(screen.queryByLabelText('Ghi chú riêng')).toBeNull();
  expect(screen.getByRole('button', { name: 'Bật chế độ chọn' })).toBeTruthy();
  expect(
    screen.queryByRole('button', { name: 'Chọn tất cả theo bộ lọc' }),
  ).toBeNull();
  expect(
    screen.getByRole('button', { name: 'Xoá ghi chú đã chọn' }),
  ).toBeTruthy();
  expect(
    screen.getByRole('button', { name: 'Tạo ghi chú' }).textContent?.trim(),
  ).toBe('Tạo ghi chú');

  // Nhấn Tạo ghi chú -> hiện ô nhập 1 dòng theo màu đang chọn, có Huỷ kế Ghi và đếm ký tự.
  fireEvent.click(screen.getByRole('button', { name: 'Tạo ghi chú' }));
  const input = screen.getByLabelText('Ghi chú riêng') as HTMLTextAreaElement;
  expect(input.getAttribute('rows')).toBe('1');
  expect(input.maxLength).toBe(500);
  expect(screen.getByLabelText('Số ký tự đang nhập').textContent).toBe('0/500');

  fireEvent.click(screen.getByRole('button', { name: 'Ghi bằng màu hồng' }));
  expect(input.style.backgroundColor).toBe('rgb(248, 198, 207)');

  fireEvent.change(input, { target: { value: 'a'.repeat(520) } });
  expect(input.value).toHaveLength(500);
  expect(screen.getByLabelText('Số ký tự đang nhập').textContent).toBe(
    '500/500',
  );

  // Huỷ đóng khung tạo về lại thanh công cụ.
  fireEvent.click(screen.getByRole('button', { name: 'Huỷ' }));
  expect(screen.queryByLabelText('Ghi chú riêng')).toBeNull();

  // Tạo 2 ghi chú hai màu khác nhau.
  fireEvent.click(screen.getByRole('button', { name: 'Tạo ghi chú' }));
  fireEvent.click(screen.getByRole('button', { name: 'Ghi bằng màu hồng' }));
  fireEvent.change(screen.getByLabelText('Ghi chú riêng'), {
    target: { value: 'Note hồng cần xoá' },
  });
  fireEvent.click(screen.getByRole('button', { name: 'Ghi' }));
  await screen.findByRole('button', { name: 'Note hồng cần xoá' });

  fireEvent.click(screen.getByRole('button', { name: 'Tạo ghi chú' }));
  fireEvent.click(
    screen.getByRole('button', { name: 'Ghi bằng màu xanh dương' }),
  );
  fireEvent.change(screen.getByLabelText('Ghi chú riêng'), {
    target: { value: 'Note xanh giữ lại' },
  });
  fireEvent.click(screen.getByRole('button', { name: 'Ghi' }));
  const blueCard = await screen.findByRole('button', {
    name: 'Note xanh giữ lại',
  });

  // Sửa trực tiếp trên card đã ghi.
  fireEvent.click(blueCard);
  const editBox = screen.getByLabelText('Sửa ghi chú');
  fireEvent.change(editBox, {
    target: { value: 'Note xanh đã chỉnh sửa' },
  });
  fireEvent.click(screen.getByRole('button', { name: 'Lưu' }));
  await screen.findByRole('button', { name: 'Note xanh đã chỉnh sửa' });

  // Bật chế độ chọn -> bấm chọn note hồng (chỉ viền ngoài, thùng rác không hiện số) -> xoá.
  fireEvent.click(screen.getByRole('button', { name: 'Bật chế độ chọn' }));
  const pinkCard = screen.getByRole('button', { name: 'Note hồng cần xoá' });
  fireEvent.click(pinkCard);
  expect(pinkCard.getAttribute('aria-pressed')).toBe('true');
  const trashBtn = screen.getByRole('button', { name: 'Xoá ghi chú đã chọn' });
  expect(trashBtn.textContent?.trim()).toBe('');
  fireEvent.click(trashBtn);
  await waitFor(() =>
    expect(screen.queryByText('Note hồng cần xoá')).toBeNull(),
  );

  expect(
    screen.getByRole('button', { name: 'Note xanh đã chỉnh sửa' }),
  ).toBeTruthy();
});
