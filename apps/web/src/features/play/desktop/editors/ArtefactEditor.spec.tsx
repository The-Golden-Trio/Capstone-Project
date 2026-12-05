import { fireEvent, render, screen, within } from '@testing-library/react';
import type { shift } from '@datn/game-core';
import { expect, it, vi } from 'vitest';
import { DocumentPane } from '../Desktop';
import { ArtefactEditor } from './index';
import { DocumentViewer } from '../DocumentViewer';

const baseForm: shift.ArtefactForm = {
  id: 'document',
  title: 'Tài liệu',
  fields: [],
  ticks: [],
  selects: [],
};

const assessment = {
  id: 'h1',
  label: 'CSDL quá tải',
  options: [{ id: 'loai', label: 'Loại' }],
  reason: true,
};

it('lưu các thay đổi của bản vá ngay cả khi không có ghi chú', () => {
  const submit = vi.fn();
  render(
    <ArtefactEditor
      form={{
        ...baseForm,
        view: {
          type: 'patch',
          path: 'db/orders.sql',
          base: ['SELECT id', 'FROM orders;'],
        },
        fields: [
          { id: 'ghi_chu', label: 'Ghi chú cho người review', multiline: true },
        ],
        ticks: [
          { id: 'v1', label: 'Gom truy vấn' },
          { id: 'v2', label: 'Phân trang' },
          { id: 'v3', label: 'Giữ cách trả cũ' },
        ],
        prefill: { fields: {}, ticks: ['v1', 'v2'] },
      }}
      busy={false}
      submitLabel="Lưu bản vá"
      onSubmit={submit}
    />,
  );

  const source = screen.getByLabelText('Mã nguồn orders.sql');
  expect(within(source).getByText('2')).toBeTruthy();
  expect(source.textContent).toContain('FROM orders;');
  expect(
    screen.getByRole('group', { name: 'Thay đổi trong bản vá' }),
  ).toBeTruthy();
  fireEvent.click(screen.getByRole('checkbox', { name: 'Phân trang' }));
  fireEvent.click(screen.getByRole('checkbox', { name: 'Giữ cách trả cũ' }));
  fireEvent.click(screen.getByRole('button', { name: 'Lưu bản vá' }));

  expect(submit).toHaveBeenCalledWith({ ghi_chu: '' }, ['v1', 'v3']);
});

it('đọc lại lựa chọn, thay tick cũ và gửi lý do theo ID giả thuyết', () => {
  const submit = vi.fn();
  const options = [
    { id: 'loai', label: 'Loại' },
    { id: 'giu', label: 'Giữ' },
    { id: 'chua_ro', label: 'Chưa rõ' },
  ];
  render(
    <ArtefactEditor
      form={{
        ...baseForm,
        view: { type: 'note' },
        fields: [
          {
            id: 'hien_tuong',
            label: 'Hiện tượng',
            multiline: true,
            placeholder: 'Từ mấy giờ?',
          },
        ],
        selects: [
          { id: 'h1', label: 'CSDL quá tải', options, reason: true },
          { id: 'h2', label: 'Mạng chậm', options, reason: false },
        ],
        prefill: {
          fields: { hien_tuong: 'API chậm', h1__why: 'Bằng chứng cũ' },
          ticks: ['h1=giu', 'h2=chua_ro'],
        },
      }}
      busy={false}
      submitLabel="Gửi anh An"
      onSubmit={submit}
    />,
  );

  const load = screen.getByRole<HTMLSelectElement>('combobox', {
    name: /CSDL quá tải/,
  });
  const reason = screen.getByRole<HTMLTextAreaElement>('textbox', {
    name: /Vì sao.*CSDL quá tải/,
  });
  expect(load.value).toBe('giu');
  expect(reason.value).toBe('Bằng chứng cũ');
  expect(screen.queryByPlaceholderText('Từ mấy giờ?')).toBeNull();
  expect(
    screen.queryByRole('textbox', { name: /Vì sao.*Mạng chậm/ }),
  ).toBeNull();

  fireEvent.change(load, { target: { value: 'loai' } });
  fireEvent.change(reason, { target: { value: '  CPU 24%  ' } });
  fireEvent.change(screen.getByRole('combobox', { name: /Mạng chậm/ }), {
    target: { value: '' },
  });
  fireEvent.click(screen.getByRole('button', { name: 'Gửi anh An' }));

  expect(submit).toHaveBeenCalledWith(
    { hien_tuong: 'API chậm', h1__why: 'CPU 24%' },
    ['h1=loai'],
  );
});

it('soạn email theo từng mục và giữ nhiều đoạn trong cùng một mục', () => {
  const submit = vi.fn();
  render(
    <ArtefactEditor
      form={{
        ...baseForm,
        id: 'email_an',
        view: { type: 'mail', to: 'anh An', subject_field: 'tieu_de' },
        fields: [
          {
            id: 'nguyen_nhan',
            label: 'Nguyên nhân',
            multiline: true,
            placeholder: 'Em thấy nguyên nhân là…',
          },
          {
            id: 'huong_xu_ly',
            label: 'Hướng xử lý',
            multiline: true,
            placeholder: 'Em đề xuất…',
          },
          { id: 'tieu_de', label: 'Tiêu đề', multiline: false },
        ],
      }}
      busy={false}
      submitLabel="Gửi"
      onSubmit={submit}
    />,
  );

  const subject = screen.getByRole('textbox', { name: 'Tiêu đề' });
  const cause = screen.getByRole('textbox', {
    name: '1. Hiện trạng và nguyên nhân',
  });
  const proposal = screen.getByRole('textbox', {
    name: '2. Bản sửa đề xuất và kết quả chạy thử',
  });
  expect(screen.getByText('Kính gửi anh An,')).toBeTruthy();
  expect(screen.getByText(/Kính mong anh phê duyệt/)).toBeTruthy();
  expect(screen.getByText('Trân trọng,')).toBeTruthy();
  expect(screen.getByText('Lan')).toBeTruthy();
  expect(subject.tagName).toBe('INPUT');
  expect(proposal.tagName).toBe('TEXTAREA');

  const send = screen.getByRole('button', { name: 'Gửi' });
  fireEvent.click(send);
  expect(document.activeElement).toBe(subject);
  expect(screen.getByRole('alert')).toBeTruthy();
  expect(submit).not.toHaveBeenCalled();

  fireEvent.change(subject, { target: { value: ' Sự cố API ' } });
  fireEvent.change(cause, { target: { value: '900 đơn\n\n901 lần hỏi' } });
  fireEvent.change(proposal, { target: { value: 'Gom lượt hỏi CSDL.' } });
  fireEvent.click(send);

  expect(submit).toHaveBeenCalledWith(
    {
      tieu_de: 'Sự cố API',
      nguyen_nhan: '900 đơn\n\n901 lần hỏi',
      huong_xu_ly: 'Gom lượt hỏi CSDL.',
    },
    [],
  );
});

it('khôi phục cả phần cuối của bản nháp email cũ', () => {
  render(
    <ArtefactEditor
      form={{
        ...baseForm,
        view: { type: 'mail', to: 'anh An', subject_field: 'tieu_de' },
        fields: [
          { id: 'tieu_de', label: 'Tiêu đề', multiline: false },
          { id: 'nguyen_nhan', label: 'Nguyên nhân', multiline: true },
          { id: 'huong_xu_ly', label: 'Hướng xử lý', multiline: true },
        ],
        prefill: {
          fields: {
            tieu_de: 'Sự cố API',
            __mail_body: '900 đơn\n\nGom lượt hỏi.\n\nKiểm log sau khi lên.',
          },
          ticks: [],
        },
      }}
      busy={false}
      submitLabel="Gửi"
      onSubmit={vi.fn()}
    />,
  );

  expect(screen.getByDisplayValue('900 đơn')).toBeTruthy();
  expect(
    screen.getByDisplayValue('Gom lượt hỏi. Kiểm log sau khi lên.'),
  ).toBeTruthy();
});

it('giữ nguyên tin nhắn để gửi lại sau khi yêu cầu thất bại', () => {
  const submit = vi.fn();
  const props = {
    form: {
      ...baseForm,
      view: { type: 'channel', channel: '#su-co' },
      fields: [{ id: 'noi_dung', label: 'Tin nhắn', multiline: true }],
    } satisfies shift.ArtefactForm,
    submitLabel: 'Gửi',
    onSubmit: submit,
  };
  const { rerender } = render(<ArtefactEditor {...props} busy={false} />);
  const message = screen.getByRole<HTMLTextAreaElement>('textbox', {
    name: 'Tin nhắn',
  });
  const button = screen.getByRole<HTMLButtonElement>('button', { name: 'Gửi' });

  expect(screen.getByText('Bắt đầu tin nhắn trong #su-co')).toBeTruthy();
  fireEvent.change(message, {
    target: { value: ' Đã chạy thử trên staging. ' },
  });
  fireEvent.click(button);
  rerender(<ArtefactEditor {...props} busy />);
  expect(button.disabled).toBe(true);
  expect(message.readOnly).toBe(true);
  fireEvent.submit(screen.getByRole('form'));
  expect(submit).toHaveBeenCalledTimes(1);

  rerender(<ArtefactEditor {...props} form={{ ...props.form }} busy={false} />);
  expect(message.value).toBe(' Đã chạy thử trên staging. ');
  fireEvent.click(button);
  expect(submit.mock.calls).toEqual([
    [{ noi_dung: 'Đã chạy thử trên staging.' }, []],
    [{ noi_dung: 'Đã chạy thử trên staging.' }, []],
  ]);
});

it('dùng biểu mẫu cũ khi tài liệu chưa có kiểu hiển thị', () => {
  const submit = vi.fn();
  render(
    <ArtefactEditor
      form={{
        ...baseForm,
        fields: [{ id: 'tom_tat', label: 'Tóm tắt', multiline: true }],
        prefill: { fields: { tom_tat: 'Đã kiểm tra.' }, ticks: [] },
      }}
      busy={false}
      submitLabel="Lưu"
      onSubmit={submit}
    />,
  );

  fireEvent.click(screen.getByRole('button', { name: 'Lưu' }));
  expect(submit).toHaveBeenCalledWith({ tom_tat: 'Đã kiểm tra.' }, []);
});

it.each([undefined, { type: 'channel', channel: '#su-co' }] as const)(
  'gửi giả thuyết từ trình soạn %j',
  (view) => {
    const submit = vi.fn();
    render(
      <ArtefactEditor
        form={{ ...baseForm, view, selects: [assessment] }}
        busy={false}
        submitLabel="Gửi"
        onSubmit={submit}
      />,
    );
    fireEvent.change(screen.getByRole('combobox', { name: /CSDL quá tải/ }), {
      target: { value: 'loai' },
    });
    fireEvent.change(
      screen.getByRole('textbox', { name: /Vì sao.*CSDL quá tải/ }),
      { target: { value: 'CPU 24%' } },
    );
    fireEvent.click(screen.getByRole('button', { name: 'Gửi' }));
    expect(submit).toHaveBeenCalledWith({ h1__why: 'CPU 24%' }, ['h1=loai']);
  },
);

it('xem bản đã lưu bằng nhãn của tick, lựa chọn và lý do', () => {
  render(
    <DocumentViewer
      document={{
        id: 'document',
        title: 'Ghi chú',
        kind: 'form',
        view: { type: 'note' },
        form: {
          ...baseForm,
          ticks: [
            { id: 'v1', label: 'Gom truy vấn' },
            { id: 'v2', label: 'Phân trang' },
          ],
          selects: [assessment],
        },
        saved: {
          status: 'saved',
          ticks: ['v1', 'h1=loai'],
          fields: { h1__why: 'CPU 24%' },
        },
      }}
    />,
  );
  expect(screen.getByText('✓ Gom truy vấn')).toBeTruthy();
  expect(screen.queryByText('Phân trang')).toBeNull();
  expect(screen.getByText('CSDL quá tải')).toBeTruthy();
  expect(screen.getByText('Loại')).toBeTruthy();
  expect(screen.getByText('Vì sao: CPU 24%')).toBeTruthy();
});

it('hiển thị kênh #su-co với #composer và gửi tin nhắn trong khung điện thoại', () => {
  const submit = vi.fn();
  const close = vi.fn();
  const { container } = render(
    <DocumentPane
      entry={{ id: 'ch1', title: 'Báo cáo sự cố', type: 'channel' }}
      variant="phone"
      expanded={false}
      onToggleExpand={vi.fn()}
      onClose={close}
      backLabel="Người"
    >
      <ArtefactEditor
        form={{
          ...baseForm,
          title: 'Cập nhật tình trạng sự cố',
          view: { type: 'channel', channel: 'su-co' },
          fields: [{ id: 'noi_dung', label: 'Tin nhắn', multiline: true }],
        }}
        busy={false}
        submitLabel="Gửi"
        onSubmit={submit}
        onCancel={close}
      />
    </DocumentPane>,
  );

  const windowEl = container.querySelector<HTMLElement>(
    '.desktop-window[data-active-window][data-variant="phone"]',
  );
  expect(windowEl).toBeTruthy();
  expect(container.querySelector('.desktop-close')).toBeTruthy();
  expect(container.querySelector('.desktop-maximize')).toBeNull();
  expect(screen.getByRole('region', { name: 'Báo cáo sự cố' })).toBeTruthy();
  expect(screen.getAllByRole('heading')).toHaveLength(1);
  expect(screen.getByRole('heading', { name: 'Báo cáo sự cố' })).toBeTruthy();
  expect(screen.getByText('Kênh nội bộ')).toBeTruthy();
  expect(screen.getByText('Bắt đầu tin nhắn trong #su-co')).toBeTruthy();

  const composer = container.querySelector<HTMLTextAreaElement>('#composer');
  expect(composer).toBeTruthy();
  if (!composer) throw new Error('Expected #composer');
  expect(composer.placeholder).toBe('Nhắn vào #su-co');
  expect(composer.rows).toBe(1);

  fireEvent.click(screen.getByRole('button', { name: 'Gửi' }));
  expect(screen.getByRole('alert')).toBeTruthy();
  expect(submit).not.toHaveBeenCalled();

  fireEvent.change(composer, {
    target: { value: '  Đã xác định nguyên nhân N+1  ' },
  });
  fireEvent.click(screen.getByRole('button', { name: 'Gửi' }));
  expect(submit).toHaveBeenCalledWith(
    { noi_dung: 'Đã xác định nguyên nhân N+1' },
    [],
  );

  expect(screen.queryByRole('button', { name: 'Để sau' })).toBeNull();
  expect(screen.queryByText(/Enter để gửi/)).toBeNull();

  const closeButton = container.querySelector<HTMLElement>('.desktop-close');
  if (!closeButton) throw new Error('Expected .desktop-close');
  fireEvent.click(closeButton);
  expect(close).toHaveBeenCalledTimes(1);
});

it('hiển thị cảnh báo bot và tin nhắn người chơi trong luồng kênh #su-co', () => {
  render(
    <DocumentPane
      entry={{ id: 'ch2', title: '#su-co', type: 'channel' }}
      variant="phone"
      subtitle="Anh An, Chị Linh, Bot giám sát"
      expanded={false}
      onToggleExpand={vi.fn()}
      onClose={vi.fn()}
      backLabel="Người"
    >
      <ArtefactEditor
        form={{
          ...baseForm,
          title: 'Cập nhật tình trạng sự cố',
          view: { type: 'channel', channel: '#su-co' },
          fields: [{ id: 'noi_dung', label: 'Tin nhắn', multiline: true }],
        }}
        busy={false}
        submitLabel="Gửi"
        onSubmit={vi.fn()}
        channelFeed={{
          lines: [
            {
              seq: 1,
              kind: 'system',
              speaker: 'monitor_bot',
              text: 'Cảnh báo: GET /api/orders p95 vượt 2.5s.',
              at: 0,
              context: 'timeline',
            },
            {
              seq: 2,
              kind: 'player',
              speaker: 'player',
              channel: 'group',
              text: 'Em đang kiểm tra truy vấn đơn hàng và sẽ cập nhật sau 10 phút.',
              at: 1,
              context: 'action:message_su_co',
            },
          ],
          botNames: new Map([['monitor_bot', 'Bot giám sát']]),
          glossary: [],
        }}
      />
    </DocumentPane>,
  );

  expect(screen.getByText('Anh An, Chị Linh, Bot giám sát')).toBeTruthy();
  const feed = screen.getByRole('list', { name: 'Tin nhắn #su-co' });
  expect(within(feed).getByText('Bot giám sát')).toBeTruthy();
  expect(
    within(feed).getByText('Cảnh báo: GET /api/orders p95 vượt 2.5s.'),
  ).toBeTruthy();
  expect(
    within(feed).getByText(
      'Em đang kiểm tra truy vấn đơn hàng và sẽ cập nhật sau 10 phút.',
    ),
  ).toBeTruthy();
  expect(within(feed).getByText('Bạn')).toBeTruthy();
});

it('hiển thị mốc giờ HH:MM cho cảnh báo bot và tin người chơi trong #su-co khi có clock', () => {
  render(
    <ArtefactEditor
      form={{
        ...baseForm,
        title: 'Cập nhật tình trạng sự cố',
        view: { type: 'channel', channel: '#su-co' },
        fields: [{ id: 'noi_dung', label: 'Tin nhắn', multiline: true }],
      }}
      busy={false}
      submitLabel="Gửi"
      onSubmit={vi.fn()}
      channelFeed={{
        lines: [
          {
            seq: 1,
            kind: 'system',
            speaker: 'monitor_bot',
            text: 'Cảnh báo: GET /api/orders p95 vượt 2.5s.',
            at: 0,
            context: 'timeline',
          },
          {
            seq: 2,
            kind: 'player',
            speaker: 'player',
            channel: 'group',
            text: 'Em đang kiểm tra truy vấn đơn hàng.',
            at: 2,
            context: 'action:message_su_co',
          },
        ],
        botNames: new Map([['monitor_bot', 'Bot giám sát']]),
        glossary: [],
        clock: {
          time: '09:10',
          start: '09:00',
          deadline: '12:00',
          pointsUsed: 2,
          budget: 36,
          remaining: 34,
          minutesPerPoint: 5,
        },
      }}
    />,
  );

  const feed = screen.getByRole('list', { name: 'Tin nhắn #su-co' });
  const times = Array.from(feed.querySelectorAll('time')).map(
    (el) => el.textContent,
  );
  expect(times).toEqual(['09:00', '09:10']);
});

it('hiển thị Wiki không có thanh tiêu đề trùng và breadcrumb ngắn gọn', () => {
  const { container } = render(
    <DocumentViewer
      document={{
        id: 'wiki-1',
        title: 'Giao Nhanh',
        kind: 'doc',
        view: {
          type: 'wiki',
          space: 'Giao Nhanh',
          sections: [
            {
              id: 's3',
              title: 'Các lỗi hay gặp',
              body: [
                '| Kiểu | Mô tả |',
                '| --- | --- |',
                '| Hỏi kho | Lặp N+1 |',
              ],
            },
          ],
        },
      }}
    />,
  );

  expect(container.querySelector('.wiki-header')).toBeNull();
  expect(container.querySelector('.wiki-breadcrumb')?.textContent).toBe(
    'Mục S3',
  );
  expect(screen.getByRole('heading', { name: 'Các lỗi hay gặp' })).toBeTruthy();
});

it('trích số liệu KPI từ mô tả dài và đặt nhãn trạng thái trên cùng hàng tiêu đề Dashboard', () => {
  const { container } = render(
    <DocumentViewer
      document={{
        id: 'dash-1',
        title: 'Giám sát CSDL',
        kind: 'doc',
        view: {
          type: 'dashboard',
          caption: 'Cập nhật 09:00',
          metrics: [
            { label: 'CPU', value: '18–26%', tone: 'ok' },
            {
              label: 'Truy vấn / giây',
              value: 'Thường 120–160; từ 08:00 có những đợt vọt lên khoảng 350',
              tone: 'warn',
              note: 'Tăng theo đợt',
            },
          ],
        },
      }}
    />,
  );

  const cards = container.querySelectorAll('.dashboard-metric');
  expect(cards).toHaveLength(2);
  expect(
    cards[0].querySelector('.metric-header .metric-tone')?.textContent,
  ).toBe('Bình thường');
  expect(
    cards[1].querySelector('.metric-header .metric-tone')?.textContent,
  ).toBe('Cần theo dõi');
  expect(cards[1].querySelector('.metric-value')?.textContent).toBe('120–160');
  expect(cards[1].querySelector('.metric-detail')?.textContent).toContain(
    'vọt lên khoảng 350',
  );
});

it('gắn thanh đếm dòng/chuyển dạng gốc vào thẻ bảng và tự căn cột mã/số', () => {
  const { container } = render(
    <DocumentViewer
      document={{
        id: 'log-1',
        title: 'Log API',
        kind: 'doc',
        view: {
          type: 'table',
          columns: ['Mã đơn', 'Giờ', 'Trạng thái', 'Số truy vấn', 'Thời gian'],
          rows: [
            ['MP-0042', '09:12:04', '504', '901', '4,4 giây'],
            ['C-0510', '09:13:01', '200', '240', '0,2 giây'],
          ],
          raw: ['09:12:04 MP-0042 504 901 4.4s'],
        },
      }}
    />,
  );

  expect(container.querySelector('.tool-toolbar')).toBeNull();
  expect(container.querySelector('.tool-table-card-header')).toBeTruthy();
  const headers = Array.from(container.querySelectorAll('thead th'));
  expect(headers.map((th) => th.getAttribute('data-kind'))).toEqual([
    'code',
    'code',
    'code',
    'num',
    'num',
  ]);

  fireEvent.click(screen.getByRole('button', { name: 'Xem dạng gốc' }));
  expect(
    container.querySelector('.tool-table-card')?.getAttribute('data-raw'),
  ).toBe('true');
  expect(screen.getByLabelText('Log dạng gốc').textContent).toContain(
    'MP-0042',
  );
});

it('hiển thị toàn bộ code và comment chỉ đọc, không gắn hộp chú thích hay nút tooltip ẩn', () => {
  render(
    <DocumentViewer
      document={{
        id: 'code-1',
        title: 'Code API lịch sử đơn',
        kind: 'document',
        view: {
          type: 'code',
          path: 'src/orders/order-history.js',
          language: 'js',
          code: [
            '// Bước 1: vào CSDL hỏi 1 lần',
            'const orders = await db.query(sql);',
          ],
          hovers: [
            {
              token: 'await db.query(...)',
              text: 'Gửi 1 câu hỏi vào cơ sở dữ liệu.',
            },
          ],
        },
      }}
    />,
  );

  expect(screen.queryByLabelText('Chú thích đọc hiểu nhanh')).toBeNull();
  expect(screen.getByText(/Bước 1: vào CSDL hỏi 1 lần/)).toBeTruthy();
  expect(screen.queryByRole('button')).toBeNull();
});
