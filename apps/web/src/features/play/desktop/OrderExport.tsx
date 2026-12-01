import { useState } from 'react';
import {
  ArrowDownUp,
  ChevronLeft,
  ChevronRight,
  Download,
  FileSpreadsheet,
  Search,
  Send,
  Zap,
} from 'lucide-react';
import { ToonButton } from '@datn/ui';

export const exportWindow = {
  id: 'export:orders',
  title: 'Xuất danh sách đơn',
  type: 'file',
  kind: 'order-export',
} as const;
export const exportTarget = 'xuat_file';
const pageSize = 10;
const customer = 'MP-0042';
const preview = Array.from({ length: 900 }, (_, index) => ({
  number: index + 1,
  id: 'MP-MH-' + String(index + 1).padStart(4, '0'),
}));

export function buildOrderExportCsv() {
  const rows = [
    ['STT', 'Mã đơn mô phỏng', 'Mã khách'],
    ...preview.map(({ number, id }) => [number, id, customer]),
  ];
  return '\uFEFF' + rows.map((row) => row.join(',')).join('\r\n');
}

export function OrderExport({
  sent,
  busy,
  reason,
  error,
  points,
  onExport,
}: {
  sent: boolean;
  busy?: boolean;
  reason?: string;
  error?: string | null;
  points: number;
  onExport: () => void;
}) {
  const [query, setQuery] = useState('');
  const [descending, setDescending] = useState(false);
  const [page, setPage] = useState(0);
  const matches = preview.filter(({ id }) =>
    id.toLowerCase().includes(query.trim().toLowerCase()),
  );
  if (descending) matches.reverse();
  const pageCount = Math.max(1, Math.ceil(matches.length / pageSize));
  const firstRow = page * pageSize;

  function download() {
    const blob = new Blob([buildOrderExportCsv()], {
      type: 'text/csv;charset=utf-8',
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'MP-0042_lich_su_don_mo-phong.csv';
    link.click();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  return (
    <div className="order-export">
      <div className="order-export-meta">
        <div>
          <p className="flex items-center gap-2 text-sm font-extrabold">
            <FileSpreadsheet size={17} aria-hidden /> Lịch sử đơn · Minh Phát
          </p>
          <p className="mt-0.5 text-xs text-toon-ink-soft">
            Mã khách {customer} · Người nhận: chị Linh
          </p>
        </div>
        {sent && (
          <span
            role="status"
            className="rounded-full bg-toon-mint px-2.5 py-1 text-xs font-bold"
          >
            Đã gửi trong ca
          </span>
        )}
      </div>
      <div className="order-export-toolbar">
        <label className="flex min-w-0 flex-1 items-center gap-2">
          <Search size={16} aria-hidden />
          <span className="sr-only">Tìm mã đơn</span>
          <input
            type="search"
            placeholder="Tìm mã đơn"
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              setPage(0);
            }}
          />
        </label>
        <p
          className="text-xs font-semibold text-toon-ink-soft"
          aria-live="polite"
        >
          {matches.length} / {preview.length} đơn
        </p>
      </div>
      <div
        className="overflow-auto"
        tabIndex={0}
        aria-label="Vùng xem bảng đơn hàng"
      >
        <table className="order-export-table">
          <caption className="sr-only">Danh sách đơn hàng mô phỏng</caption>
          <thead>
            <tr>
              <th
                scope="col"
                aria-sort={descending ? 'descending' : 'ascending'}
              >
                <button
                  type="button"
                  className="flex items-center gap-1.5"
                  aria-label="Đổi thứ tự theo số thứ tự"
                  onClick={() => {
                    setDescending(!descending);
                    setPage(0);
                  }}
                >
                  STT <ArrowDownUp size={13} aria-hidden />
                </button>
              </th>
              <th scope="col">Mã đơn mô phỏng</th>
              <th scope="col">Mã khách</th>
            </tr>
          </thead>
          <tbody>
            {matches
              .slice(firstRow, firstRow + pageSize)
              .map(({ number, id }) => (
                <tr key={id}>
                  <td>{number}</td>
                  <td>{id}</td>
                  <td>{customer}</td>
                </tr>
              ))}
            {matches.length === 0 && (
              <tr>
                <td colSpan={3}>Không tìm thấy mã đơn.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
      <div className="order-export-toolbar justify-between">
        <span className="text-xs text-toon-ink-soft">
          Trang {page + 1}/{pageCount}
        </span>
        <div className="flex gap-1">
          <button
            type="button"
            className="order-export-page"
            aria-label="Trang trước"
            disabled={page === 0}
            onClick={() => setPage(page - 1)}
          >
            <ChevronLeft size={17} aria-hidden />
          </button>
          <button
            type="button"
            className="order-export-page"
            aria-label="Trang sau"
            disabled={page + 1 >= pageCount}
            onClick={() => setPage(page + 1)}
          >
            <ChevronRight size={17} aria-hidden />
          </button>
        </div>
      </div>
      <div className="order-export-footer">
        <p className="text-xs leading-snug text-toon-ink-soft">
          Dữ liệu mô phỏng · Xuất toàn bộ 900 đơn.
        </p>
        {!sent && (error || reason) && (
          <p role="status" className="text-xs font-semibold text-toon-maroon">
            {error ?? reason}
          </p>
        )}
        {sent ? (
          <ToonButton
            size="sm"
            onClick={download}
            leftIcon={<Download size={15} aria-hidden />}
          >
            Tải toàn bộ CSV
          </ToonButton>
        ) : (
          <ToonButton
            size="sm"
            data-autoplay="export-orders"
            disabled={busy || Boolean(reason)}
            onClick={onExport}
            leftIcon={<Send size={15} aria-hidden />}
          >
            {busy ? 'Đang xuất…' : 'Xuất và gửi danh sách'}
            {points > 0 && (
              <span className="ml-1 inline-flex items-center gap-1">
                <Zap size={13} aria-hidden />
                {points} lượt
              </span>
            )}
          </ToonButton>
        )}
      </div>
    </div>
  );
}
