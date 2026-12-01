import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { fireEvent, render, screen, within } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { ToastProvider } from '@datn/ui';
import { describe, expect, it } from 'vitest';
import UiLabPage from './UiLabPage';
import { buildOrderExportCsv } from '../play/desktop/OrderExport';

function renderUiLab() {
  const qc = new QueryClient({
    defaultOptions: { queries: { retry: false } },
  });
  return render(
    <QueryClientProvider client={qc}>
      <MemoryRouter initialEntries={['/ui-lab']}>
        <ToastProvider>
          <UiLabPage />
        </ToastProvider>
      </MemoryRouter>
    </QueryClientProvider>,
  );
}

describe('UiLabPage (/ui-lab)', () => {
  it('lists document format samples below the shift documents', () => {
    renderUiLab();

    fireEvent.click(screen.getByRole('tab', { name: 'Tài liệu' }));
    expect(
      screen.getByRole('button', { name: /Tài liệu kỹ thuật Giao Nhanh/ }),
    ).toBeTruthy();

    const samples = screen.getByRole('list', { name: 'Mẫu tài liệu' });
    expect(
      within(samples).getAllByRole('button', { name: /1 lượt/ }),
    ).toHaveLength(11);
    expect(
      within(samples).getByRole('button', {
        name: /Bảng kiểm lô sản phẩm\s*1 lượt/,
      }),
    ).toBeTruthy();

    const settings = screen.getByRole('complementary', {
      name: 'Bảng điều khiển UI Lab',
    });
    expect(within(settings).queryByText(/Thư viện mẫu tài liệu/)).toBeNull();
  });

  it('opens paper and PC samples on stage and returns to the document list', () => {
    renderUiLab();
    fireEvent.click(screen.getByRole('tab', { name: 'Tài liệu' }));
    const paper = screen.getByRole('button', {
      name: /Biên bản bàn giao lớp học\s*1 lượt/,
    });
    fireEvent.click(paper);
    const paperView = screen.getByRole('region', {
      name: 'Biên bản bàn giao lớp học',
    });
    expect(within(paperView).getByText(/Phòng đã được sắp xếp/)).toBeTruthy();
    expect(
      screen.queryByRole('dialog', { name: 'Thư viện mẫu tài liệu' }),
    ).toBeNull();
    const reader = within(paperView);
    fireEvent.click(reader.getByRole('button', { name: 'Phóng to tờ A4' }));
    expect(reader.getByText('125%')).toBeTruthy();
    const scrollArea = reader.getByLabelText('Vùng đọc tờ A4');
    expect(fireEvent.wheel(scrollArea, { deltaY: 120 })).toBe(true);
    expect(reader.getByText('125%')).toBeTruthy();
    expect(fireEvent.wheel(scrollArea, { ctrlKey: true, deltaY: 120 })).toBe(
      false,
    );
    expect(reader.getByText('100%')).toBeTruthy();
    fireEvent.click(reader.getByRole('button', { name: 'Thu nhỏ' }));
    expect(reader.getByText('75%')).toBeTruthy();
    fireEvent.click(reader.getByRole('button', { name: /bấm để về 100%/ }));
    expect(reader.getByText('100%')).toBeTruthy();
    const pagination = within(reader.getByRole('group', { name: 'Lật trang' }));
    fireEvent.click(reader.getByRole('button', { name: 'Trang sau' }));
    expect(pagination.getByText('Trang 2 / 2')).toBeTruthy();
    expect(
      reader.getByRole('heading', { name: 'Xác nhận bàn giao' }),
    ).toBeTruthy();
    fireEvent.click(reader.getByRole('button', { name: 'Trang trước' }));
    expect(pagination.getByText('Trang 1 / 2')).toBeTruthy();
    expect(reader.getByText(/Phòng đã được sắp xếp/)).toBeTruthy();
    fireEvent.keyDown(paperView, { key: 'Escape' });
    expect(
      screen.queryByRole('region', { name: 'Biên bản bàn giao lớp học' }),
    ).toBeNull();

    fireEvent.click(
      screen.getByRole('button', { name: /Bảng kiểm lô sản phẩm\s*1 lượt/ }),
    );
    const pcView = screen.getByRole('region', {
      name: 'Bảng kiểm lô sản phẩm',
    });
    fireEvent.click(
      within(pcView).getByRole('button', { name: 'Sắp xếp theo tên' }),
    );
    expect(
      within(pcView).getByRole('button', { name: 'Thứ tự ban đầu' }),
    ).toBeTruthy();
    fireEvent.click(
      within(pcView).getByRole('button', { name: /Đóng, về\s*Tài liệu/ }),
    );
    expect(
      screen.queryByRole('region', { name: 'Bảng kiểm lô sản phẩm' }),
    ).toBeNull();
  });

  it('filters the dashboard KPIs and events by shift', () => {
    renderUiLab();
    fireEvent.click(screen.getByRole('tab', { name: 'Tài liệu' }));
    fireEvent.click(
      screen.getByRole('button', { name: /Dashboard vận hành xưởng\s*1 lượt/ }),
    );

    const dashboard = within(
      screen.getByRole('region', { name: 'Dashboard vận hành' }),
    );
    expect(dashboard.getByText('260')).toBeTruthy();
    expect(dashboard.getByText('Chờ số liệu')).toBeTruthy();
    fireEvent.change(dashboard.getByRole('combobox', { name: 'Ca làm' }), {
      target: { value: 'Ca 2' },
    });
    expect(dashboard.getByText('120')).toBeTruthy();
    expect(dashboard.getByText('109%')).toBeTruthy();
    expect(dashboard.queryByText('Chờ số liệu')).toBeNull();
  });

  it.each(['Nhắn anh An', 'Nhắn chị Linh'])(
    'opens the conversation from the chat contact %s',
    (contact) => {
      renderUiLab();
      fireEvent.click(screen.getByRole('tab', { name: /Chat/ }));
      const chat = within(screen.getByRole('region', { name: 'Chat' }));
      fireEvent.click(chat.getByRole('button', { name: contact }));
      expect(chat.queryByRole('button', { name: contact })).toBeNull();
      expect(chat.getByRole('textbox')).toBeTruthy();
    },
  );

  it('tests the saved patch and opens the early deployment option after staging', async () => {
    renderUiLab();
    fireEvent.click(screen.getByRole('tab', { name: 'Việc' }));
    const work = within(screen.getByRole('list', { name: 'Việc làm được' }));
    const deploy = (terminal: ReturnType<typeof within>) =>
      terminal.getByRole('button', { name: /^Triển khai production/ });
    const openPatch = (name: RegExp) => {
      fireEvent.click(work.getByRole('button', { name }));
      return within(
        screen.getByRole('region', { name: 'Bản vá · API lịch sử đơn' }),
      );
    };
    const runStaging = async () => {
      fireEvent.click(work.getByRole('button', { name: 'Terminal' }));
      const terminal = within(screen.getByRole('region', { name: 'Terminal' }));
      fireEvent.click(
        terminal.getByRole('button', { name: /^Chạy (lại )?staging/ }),
      );
      await terminal.findByLabelText('Kết quả lệnh');
      return terminal;
    };

    expect(
      work.queryByRole('button', { name: /production/i, exact: true }),
    ).toBeNull();
    const firstPatch = openPatch(/^Viết bản vá/);
    fireEvent.click(firstPatch.getByRole('checkbox', { name: /^Phân trang/ }));
    fireEvent.click(
      firstPatch.getByRole('button', { name: /Lấy các món trong đơn/ }),
    );
    fireEvent.click(
      firstPatch.getByRole('checkbox', { name: /^Gom truy vấn/ }),
    );
    fireEvent.click(firstPatch.getByRole('button', { name: 'Lưu bản vá' }));

    const firstRun = await runStaging();
    expect(
      firstRun.getAllByText(/chỉ hiện 50 đơn gần nhất/).length,
    ).toBeGreaterThan(0);
    expect(deploy(firstRun).hasAttribute('disabled')).toBe(false);
    fireEvent.click(firstRun.getByRole('button', { name: /^Đóng/ }));

    const revision = openPatch(/^Sửa lại bản vá/);
    fireEvent.click(
      revision.getByRole('checkbox', { name: /^Giữ cách trả cũ/ }),
    );
    fireEvent.click(revision.getByRole('button', { name: 'Để sau' }));
    const draftRun = await runStaging();
    expect(
      draftRun.getAllByText(/chỉ hiện 50 đơn gần nhất/).length,
    ).toBeGreaterThan(0);
    fireEvent.click(draftRun.getByRole('button', { name: /^Đóng/ }));

    const savedRevision = openPatch(/^Sửa lại bản vá/);
    fireEvent.click(savedRevision.getByRole('button', { name: 'Lưu bản vá' }));
    const rerun = await runStaging();
    expect(rerun.getByText(/900 đơn trả về/)).toBeTruthy();
    expect(rerun.queryByText(/chỉ hiện 50 đơn gần nhất/)).toBeNull();

    fireEvent.click(deploy(rerun));
    expect(rerun.getByLabelText('Nhật ký triển khai đang chạy')).toBeTruthy();
    expect(rerun.getByText(/900 đơn trả về/)).toBeTruthy();
    expect(await rerun.findByText('Đã triển khai bản sửa')).toBeTruthy();
    expect(rerun.queryByText(/chưa có anh An duyệt/)).toBeNull();
  });

  it('opens the staging console before running and sends mail from the work list', async () => {
    renderUiLab();
    fireEvent.click(screen.getByRole('tab', { name: 'Việc' }));
    const work = within(screen.getByRole('list', { name: 'Việc làm được' }));
    expect(screen.queryByRole('heading', { name: 'Chốt ca' })).toBeNull();
    expect(
      within(screen.getByRole('banner')).getByText('Mục tiêu'),
    ).toBeTruthy();

    fireEvent.click(work.getByRole('button', { name: 'Terminal' }));
    const terminal = within(screen.getByRole('region', { name: 'Terminal' }));
    expect(terminal.queryByLabelText('Kết quả lệnh')).toBeNull();
    expect(
      terminal
        .getByRole('button', { name: /^Triển khai production/ })
        .hasAttribute('disabled'),
    ).toBe(true);
    fireEvent.click(
      terminal.getByRole('button', { name: /^Chạy (lại )?staging/ }),
    );
    expect(terminal.getByRole('status').textContent).toContain('Đang gửi');
    expect(terminal.getByLabelText('Nhật ký staging đang chạy')).toBeTruthy();
    expect(
      (await terminal.findByLabelText('Kết quả lệnh')).textContent,
    ).toContain('db_queries=');
    expect(
      terminal.getAllByText(/lần hỏi cơ sở dữ liệu/).length,
    ).toBeGreaterThan(0);
    expect(
      terminal
        .getByRole('button', { name: /^Chạy lại/ })
        .hasAttribute('disabled'),
    ).toBe(false);
    fireEvent.click(terminal.getByRole('button', { name: /Đóng/ }));

    fireEvent.click(work.getByRole('button', { name: /Soạn email/ }));
    const mail = within(screen.getByRole('region', { name: 'Soạn email' }));
    expect(mail.getByText('anh An', { exact: true })).toBeTruthy();
    fireEvent.change(mail.getByRole('textbox', { name: 'Tiêu đề' }), {
      target: { value: 'Xin duyệt cập nhật API' },
    });
    fireEvent.change(
      mail.getByRole('textbox', {
        name: '2. Bản sửa đề xuất và kết quả chạy thử',
      }),
      {
        target: { value: 'Chạy lại trên staging để đối chiếu số truy vấn.' },
      },
    );
    fireEvent.click(mail.getByRole('button', { name: 'Gửi email' }));
    const receipt = within(
      await screen.findByRole('region', { name: 'Email đã gửi' }),
    );
    expect(receipt.getByText('Đã gửi email')).toBeTruthy();
    expect(receipt.getByText('Xin duyệt cập nhật API')).toBeTruthy();
    expect(
      receipt.getByRole('heading', {
        name: '2. Bản sửa đề xuất và kết quả chạy thử',
      }),
    ).toBeTruthy();
    expect(
      receipt.getByText('Chạy lại trên staging để đối chiếu số truy vấn.'),
    ).toBeTruthy();
    fireEvent.click(receipt.getByRole('button', { name: 'Về danh sách việc' }));
    expect(screen.queryByRole('region', { name: 'Soạn email' })).toBeNull();
  });

  it('previews the order export and applies patch logic to the selected code section', () => {
    renderUiLab();
    fireEvent.click(screen.getByRole('tab', { name: 'Việc' }));
    const work = within(screen.getByRole('list', { name: 'Việc làm được' }));
    expect(
      work.queryByRole('button', { name: 'Tạm làm việc khác' }),
    ).toBeNull();
    fireEvent.click(work.getByRole('button', { name: /Xuất danh sách đơn/ }));
    const workbook = within(
      screen.getByRole('region', { name: 'Xuất danh sách đơn' }),
    );
    expect(workbook.getByText('MP-MH-0001')).toBeTruthy();
    fireEvent.click(workbook.getByRole('button', { name: 'Trang sau' }));
    expect(workbook.getByText('MP-MH-0011')).toBeTruthy();
    fireEvent.change(workbook.getByRole('searchbox', { name: 'Tìm mã đơn' }), {
      target: { value: '0900' },
    });
    expect(workbook.getByText('MP-MH-0900')).toBeTruthy();
    expect(workbook.queryByText('MP-MH-0011')).toBeNull();
    fireEvent.click(workbook.getByRole('button', { name: /^Xuất và gửi/ }));
    expect(
      workbook.getByRole('button', { name: 'Tải toàn bộ CSV' }),
    ).toBeTruthy();

    const exportedLines = buildOrderExportCsv().split('\r\n');
    expect(exportedLines).toHaveLength(901);
    expect(exportedLines[1]).toBe('1,MP-MH-0001,MP-0042');
    expect(exportedLines[900]).toBe('900,MP-MH-0900,MP-0042');
    fireEvent.click(workbook.getByRole('button', { name: /Đóng/ }));

    fireEvent.click(work.getByRole('button', { name: /Viết bản vá/ }));
    const preview = within(
      screen.getByRole('region', { name: 'Đoạn mã sau khi ghép' }),
    );
    expect(preview.queryByText(/LIMIT/)).toBeNull();
    fireEvent.click(
      screen.getByRole('checkbox', { name: /^Phân trang 50 đơn/ }),
    );
    expect(preview.getByText(/LIMIT/)).toBeTruthy();
    fireEvent.click(
      screen.getByRole('button', { name: /Lấy các món trong đơn/ }),
    );
    fireEvent.click(screen.getByRole('checkbox', { name: /^Gom truy vấn/ }));
    expect(preview.getByLabelText(/Mã nguồn/).textContent).toContain(
      'orderIds',
    );
  });

  it('creates a shift reminder, announces it from another tab, and keeps it in history', async () => {
    const storageKey = 'jobquest:shift-reminders:ui-lab-preview';
    localStorage.removeItem(storageKey);
    const lab = renderUiLab();

    fireEvent.click(screen.getByRole('tab', { name: /Sổ tay/ }));
    fireEvent.click(screen.getByRole('tab', { name: /Hẹn giờ/ }));
    fireEvent.click(screen.getByRole('button', { name: 'Thêm hẹn giờ' }));
    fireEvent.change(screen.getByLabelText('Giờ hẹn trong ca'), {
      target: { value: '10:30' },
    });
    fireEvent.change(screen.getByLabelText('Nội dung nhắc'), {
      target: { value: 'Kiểm tra staging' },
    });
    fireEvent.click(screen.getByRole('button', { name: 'Lưu hẹn giờ' }));
    const pending = within(
      screen.getByRole('list', { name: 'Lời hẹn đang theo dõi' }),
    );
    expect(pending.getByText('Kiểm tra staging')).toBeTruthy();

    fireEvent.click(screen.getByRole('tab', { name: 'Tài liệu' }));
    const sidebar = within(
      screen.getByRole('complementary', { name: 'Bảng điều khiển UI Lab' }),
    );
    fireEvent.click(sidebar.getByRole('button', { name: 'Mở bảng UI Lab' }));
    fireEvent.click(sidebar.getByRole('button', { name: /Giữa ca/ }));
    expect(await screen.findByText('Đến giờ hẹn · 10:30')).toBeTruthy();
    fireEvent.click(sidebar.getByRole('button', { name: 'Đóng bảng UI Lab' }));

    fireEvent.click(screen.getByRole('tab', { name: /Sổ tay/ }));
    fireEvent.click(screen.getByRole('tab', { name: /Hẹn giờ/ }));
    fireEvent.click(
      screen.getByRole('button', {
        name: 'Đánh dấu đã xong: Kiểm tra staging',
      }),
    );
    lab.unmount();

    renderUiLab();
    fireEvent.click(screen.getByRole('tab', { name: /Sổ tay/ }));
    fireEvent.click(screen.getByRole('tab', { name: /Hẹn giờ/ }));
    const history = within(
      screen.getByRole('list', { name: 'Lịch sử lời hẹn' }),
    );
    expect(history.getByText('Kiểm tra staging')).toBeTruthy();
    const remove = history.getByRole('button', {
      name: 'Xóa hẹn giờ: Kiểm tra staging',
    });
    expect(remove.textContent).toContain('Xóa');
    fireEvent.click(remove);
    expect(history.queryByText('Kiểm tra staging')).toBeNull();
    expect(localStorage.getItem(storageKey)).toBe('[]');
    localStorage.removeItem(storageKey);
  });
  it('hiển thị thanh điều khiển UI Lab, mở nhanh cửa sổ máy tính và thao tác Sổ tay không cần đăng nhập', async () => {
    renderUiLab();

    const labBar = screen.getByRole('complementary', {
      name: 'Bảng điều khiển UI Lab',
    });
    expect(within(labBar).getByText(/UI LAB · TỰ DO TƯƠNG TÁC/)).toBeTruthy();

    // Mặc định sidebar trượt ẩn để giữ nguyên 100% khung hình màn chơi thật
    expect(labBar.className).toContain('-translate-x-full');
    fireEvent.click(
      within(labBar).getByRole('button', { name: 'Mở bảng UI Lab' }),
    );
    expect(labBar.className).toContain('translate-x-0');

    // Tắt tự trượt ẩn để bấm liên tiếp nhiều cửa sổ trong lúc test
    fireEvent.click(within(labBar).getByLabelText('Tự trượt ẩn khi chọn'));

    // Mở nhanh cửa sổ Tài liệu kỹ thuật trên khung màn hình máy tính
    fireEvent.click(
      within(labBar).getByRole('button', { name: 'Tài liệu kỹ thuật' }),
    );
    expect(
      screen.getByRole('navigation', { name: 'Mục lục wiki' }),
    ).toBeTruthy();

    // Chuyển trực tiếp sang cửa sổ Bản vá (IDE) chỉ giữ 1 cửa sổ đang mở
    fireEvent.click(
      within(labBar).getByRole('button', { name: 'Bản vá (IDE)' }),
    );
    expect(
      screen.queryByRole('navigation', { name: 'Mục lục wiki' }),
    ).toBeNull();
    expect(screen.getByRole('button', { name: 'Lưu bản vá' })).toBeTruthy();

    // Đóng PC về lại sân khấu và mở Sổ tay tạo ghi chú cục bộ
    fireEvent.click(
      within(labBar).getByRole('button', { name: 'Sân khấu (Đóng PC)' }),
    );
    fireEvent.click(screen.getByRole('tab', { name: /Sổ tay/ }));
    expect(screen.getByText(/MP-0042 có 900 đơn/)).toBeTruthy();

    fireEvent.click(screen.getByRole('button', { name: 'Tạo ghi chú' }));
    const noteBox = screen.getByLabelText('Ghi chú riêng');
    fireEvent.change(noteBox, {
      target: { value: 'Thử ghi chú trực tiếp trong UI Lab' },
    });
    fireEvent.click(screen.getByRole('button', { name: 'Ghi' }));
    expect(
      await screen.findByText('Thử ghi chú trực tiếp trong UI Lab'),
    ).toBeTruthy();
  });
});
