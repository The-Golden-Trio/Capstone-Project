import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from 'react';
import { ChevronLeft, ChevronRight, Minus, Plus, X } from 'lucide-react';
import DocumentFormatLab from './DocumentFormatLab';
import { formats } from './documentFormats';
import './documentSamples.css';

const sheets = {
  0: {
    office: 'Trung tâm học liệu An Phú',
    unit: 'Bộ phận vận hành lớp học',
    code: 'BB-001',
    annex: 'Xác nhận bàn giao',
    fields: [
      [
        'Hiện trạng tiếp nhận',
        'Người nhận đã đối chiếu số lượng thẻ bài và kiểm tra lối đi chính tại phòng 02.',
      ],
      [
        'Hạng mục bàn giao có điều kiện',
        'Hộp bút màu chưa có tại thời điểm lập biên bản. Bộ phận học liệu giao bổ sung tại phòng 02 trước 08:30. Người nhận xác nhận số lượng khi tiếp nhận.',
      ],
      [
        'Lưu biên bản',
        'Biên bản gồm hai trang. Bộ phận vận hành lưu một bản tại hồ sơ phòng, người nhận giữ một bản để theo dõi hạng mục bàn giao có điều kiện.',
      ],
    ],
    signatures: ['Người bàn giao', 'Người nhận bàn giao'],
  },
  2: {
    office: 'Xưởng thực hành An Phú',
    unit: 'Tổ quản lý thiết bị',
    code: 'KT-TB-004',
    annex: 'Theo dõi hạng mục cần xác minh',
    fields: [
      [
        'K02 · Dây kết nối',
        'Ghi nhận vết gấp gần đầu nối. Tạm giữ thiết bị tại bàn kiểm và chuyển người phụ trách thiết bị xác minh trước khi cấp phát.',
      ],
      [
        'K03 · Sổ bàn giao',
        'Chưa có sổ tại thời điểm kiểm tra. Đối chiếu sổ khi nhận từ ca trước và ghi bổ sung thời điểm hoàn tất.',
      ],
      [
        'Kết quả kiểm tra lại',
        'Ngày, giờ: ____________________    Mã phiếu liên quan: ____________________',
      ],
    ],
    signatures: ['Người kiểm tra lại', 'Người phụ trách thiết bị'],
  },
  3: {
    office: 'Trung tâm học liệu An Phú',
    unit: 'Bộ phận cơ sở vật chất',
    code: 'SD-P02-01',
    annex: 'Chỉ dẫn bố trí phòng 02',
    fields: [
      [
        'A · Bàn giáo viên',
        'Đặt bàn cạnh cửa ra vào. Giữ nguyên khoảng trống tại vị trí mở cánh cửa.',
      ],
      [
        'B · Lối đi chính',
        'Giữ thông suốt đoạn từ cửa đến khu bàn học. Không đặt thùng học cụ hoặc ghế dự phòng tại đoạn này.',
      ],
      [
        'C · Kệ học liệu',
        'Đặt kệ cạnh cửa sổ và giữ trống khoảng trước kệ để học viên lấy vật dụng.',
      ],
    ],
    signatures: ['Người lập sơ đồ', 'Người kiểm tra hiện trạng'],
  },
  4: {
    office: 'Trung tâm dịch vụ An Bình',
    unit: 'Bộ phận tiếp nhận hồ sơ',
    code: 'HS-012',
    annex: 'Phiếu theo dõi bổ sung hồ sơ',
    fields: [
      [
        'Nội dung cần bổ sung',
        'Đề nghị đơn vị gửi bản đối chiếu có ghi mã HS-012 và ngày lập. Ghi mã hồ sơ trên tiêu đề thư khi gửi.',
      ],
      [
        'Cách ghi nhận',
        'Khi nhận tài liệu, ghi giờ tiếp nhận, số trang và điều kiện đọc được của bản gửi. Cập nhật trạng thái hồ sơ sau khi đối chiếu mã.',
      ],
      [
        'Bàn giao xử lý',
        'Chuyển phiếu kèm hồ sơ cho cán bộ xử lý. Ghi rõ tài liệu còn thiếu nếu hồ sơ được chuyển trước khi hoàn tất bổ sung.',
      ],
    ],
    signatures: ['Người tiếp nhận', 'Người nhận hồ sơ xử lý'],
  },
  6: {
    office: 'Xưởng thực hành An Phú',
    unit: 'Tổ trực vận hành khu A',
    code: 'SGC-KA-01',
    annex: 'Nội dung chuyển ca tiếp theo',
    fields: [
      [
        'Việc đang theo dõi',
        'TB-004 đang chờ xác minh dây nối theo mục K02 của phiếu KT-TB-004. Ca tiếp theo theo dõi tình trạng và cập nhật vào sổ.',
      ],
      [
        'Tài liệu kèm theo',
        'Sổ giao ca đã bổ sung lúc 09:05. Đối chiếu các dòng có thời điểm phát sinh chưa rõ trước khi tổng hợp cuối ngày.',
      ],
      [
        'Xác nhận nhận ca',
        'Thời điểm nhận ca: ____________________    Ghi chú: ____________________',
      ],
    ],
    signatures: ['Người bàn giao ca', 'Người nhận ca'],
  },
  9: {
    office: 'Trung tâm học liệu An Phú',
    unit: 'Bộ phận vận hành lớp học',
    code: 'DC-P02-01',
    annex: 'Điều kiện triển khai và ý kiến duyệt',
    fields: [
      [
        'Phương án A',
        'Bố trí bàn theo nhóm bốn người. Trước khi áp dụng, kiểm tra lối đi chính và vị trí cất ghế dự phòng.',
      ],
      [
        'Phương án B',
        'Bố trí bàn theo hai dãy. Kiểm tra tầm nhìn về phía bảng và giữ hai lối đi bên thông suốt.',
      ],
      [
        'Ý kiến của người duyệt',
        'Phương án được chọn: ____________________    Ngày áp dụng: ____________________',
      ],
    ],
    signatures: ['Người lập bảng đối chiếu', 'Người duyệt phương án'],
  },
} as const;

export default function PaperDocument({
  format,
  onClose,
}: {
  format: number;
  onClose: () => void;
}) {
  const viewer = useRef<HTMLElement>(null);
  const viewport = useRef<HTMLDivElement>(null);
  const [page, setPage] = useState(1);
  const stack = useRef<HTMLDivElement>(null);
  const zoomAnchor = useRef<{
    x: number;
    y: number;
    dx: number;
    dy: number;
  } | null>(null);
  const [zoom, setZoom] = useState(100);
  const title = formats[format][2];
  const sheet = sheets[format as keyof typeof sheets];

  const changeZoom = useCallback(
    (change: number | 'reset', pointer?: { x: number; y: number }) => {
      const area = viewport.current;
      const pages = stack.current;
      if (area && pages) {
        const frame = area.getBoundingClientRect();
        const content = pages.getBoundingClientRect();
        const dx = pointer?.x ?? area.clientWidth / 2;
        const dy = pointer?.y ?? area.clientHeight / 2;
        zoomAnchor.current = {
          x: (frame.left + dx - content.left) / Math.max(1, content.width),
          y: (frame.top + dy - content.top) / Math.max(1, content.height),
          dx,
          dy,
        };
      }
      setZoom((current) =>
        change === 'reset'
          ? 100
          : Math.max(25, Math.min(300, current + change)),
      );
    },
    [],
  );

  useEffect(() => {
    viewer.current?.focus();
    const area = viewport.current;
    if (!area) return;
    let lastZoom = -Infinity;
    const onWheel = (event: WheelEvent) => {
      if (!event.ctrlKey || !event.deltaY) return;
      event.preventDefault();
      if (event.timeStamp - lastZoom < 85) return;
      lastZoom = event.timeStamp;
      const frame = area.getBoundingClientRect();
      changeZoom(event.deltaY < 0 ? 25 : -25, {
        x: event.clientX - frame.left,
        y: event.clientY - frame.top,
      });
    };
    area.addEventListener('wheel', onWheel, { passive: false });
    return () => area.removeEventListener('wheel', onWheel);
  }, [changeZoom]);

  useLayoutEffect(() => {
    const area = viewport.current;
    const pages = stack.current;
    const anchor = zoomAnchor.current;
    if (!area || !pages || !anchor) return;
    zoomAnchor.current = null;
    const frame = area.getBoundingClientRect();
    const content = pages.getBoundingClientRect();
    area.scrollLeft +=
      content.left - frame.left + content.width * anchor.x - anchor.dx;
    area.scrollTop +=
      content.top - frame.top + content.height * anchor.y - anchor.dy;
  }, [zoom]);

  if (!sheet) return null;

  const turnPage = (next: number) => {
    const area = viewport.current;
    const target = stack.current?.children[next - 1];
    if (area && target) {
      area.scrollTop +=
        target.getBoundingClientRect().top -
        area.getBoundingClientRect().top -
        12;
    }
    setPage(next);
  };

  const updatePage = () => {
    const area = viewport.current;
    const second = stack.current?.children[1];
    if (!area || !second) return;
    setPage(
      second.getBoundingClientRect().top <=
        area.getBoundingClientRect().top + area.clientHeight / 2
        ? 2
        : 1,
    );
  };

  return (
    <section
      ref={viewer}
      tabIndex={-1}
      aria-label={title}
      className="lab-paper-viewer"
      onKeyDown={(event) => {
        if (event.key === 'Escape' && !event.defaultPrevented) {
          event.preventDefault();
          event.stopPropagation();
          onClose();
        }
      }}
    >
      <header className="lab-paper-heading">
        <h2>{title}</h2>
        <button type="button" className="lab-reader-button" onClick={onClose}>
          <X aria-hidden size={17} />
          <span className="sr-only">Đóng, về Tài liệu</span>
        </button>
      </header>
      <div
        className="lab-paper-toolbar"
        role="group"
        aria-label="Điều khiển tờ A4"
      >
        <div role="group" aria-label="Lật trang">
          <button
            type="button"
            className="lab-reader-button"
            aria-label="Trang trước"
            disabled={page === 1}
            onClick={() => turnPage(1)}
          >
            <ChevronLeft aria-hidden size={18} />
          </button>
          <output aria-live="polite">Trang {page} / 2</output>
          <button
            type="button"
            className="lab-reader-button"
            aria-label="Trang sau"
            disabled={page === 2}
            onClick={() => turnPage(2)}
          >
            <ChevronRight aria-hidden size={18} />
          </button>
        </div>
        <div className="lab-zoom-controls" role="group" aria-label="Thu phóng">
          <button
            type="button"
            className="lab-reader-button"
            aria-label="Thu nhỏ"
            disabled={zoom === 25}
            onClick={() => changeZoom(-25)}
          >
            <Minus aria-hidden size={16} />
          </button>
          <button
            type="button"
            className="lab-reader-button lab-zoom-value"
            onClick={() => changeZoom('reset')}
            aria-label={'Mức thu phóng ' + zoom + '%, bấm để về 100%'}
            title="Về mức thu phóng 100%"
          >
            {zoom}%
          </button>
          <button
            type="button"
            className="lab-reader-button"
            aria-label="Phóng to tờ A4"
            disabled={zoom === 300}
            onClick={() => changeZoom(25)}
          >
            <Plus aria-hidden size={16} />
          </button>
        </div>
      </div>
      <div
        ref={viewport}
        className="lab-paper-viewport"
        onScroll={updatePage}
        title="Giữ Ctrl và lăn chuột để thu phóng."
        tabIndex={0}
        aria-label="Vùng đọc tờ A4"
      >
        <div ref={stack} className="lab-paper-stack">
          {[1, 2].map((sheetPage) => (
            <div
              className="lab-paper-sheet"
              key={sheetPage}
              style={{ zoom: zoom / 100 }}
              data-page={sheetPage}
            >
              <header className="lab-print-heading">
                <div>
                  <strong>{sheet.office}</strong>
                  <br />
                  {sheet.unit}
                </div>
                <div>
                  <strong>{sheet.code}</strong>
                  <br />
                  Bản lưu nghiệp vụ
                </div>
              </header>
              <div className="lab-print-title">
                {sheetPage === 2 && <p>Phụ lục · {sheet.code}</p>}
                <h3>{sheetPage === 1 ? title : sheet.annex}</h3>
                <p>Ngày 25 tháng 11 năm 2026</p>
              </div>
              {sheetPage === 1 && <DocumentFormatLab format={format} paper />}
              {sheetPage === 2 && (
                <div className="lab-print-annex">
                  {sheet.fields.map(([label, text], index) => (
                    <section key={label}>
                      <h4>
                        {index + 1}. {label}
                      </h4>
                      <p>{text}</p>
                    </section>
                  ))}
                  <div className="lab-print-signatures">
                    {sheet.signatures.map((name) => (
                      <p key={name}>
                        <strong>{name}</strong>
                        <br />
                        <i>(Ký và ghi rõ họ tên)</i>
                      </p>
                    ))}
                  </div>
                </div>
              )}
              <footer className="lab-print-footer">
                <span>{sheet.code} · A4</span>
                <span>Trang {sheetPage} / 2</span>
              </footer>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
