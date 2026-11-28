import { useState } from 'react';

const button =
  'rounded-lg border-2 border-[#29231f] px-3 py-1.5 text-sm font-bold transition hover:bg-[#f4d574] focus-visible:outline focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[#5144a0]';
const rows = [
  {
    id: '001',
    name: 'Khung C',
    qty: 120,
    diff: -2,
    time: '08:15',
    status: 'Cần xác minh',
  },
  {
    id: '002',
    name: 'Khung B',
    qty: 80,
    diff: 0,
    time: '08:40',
    status: 'Đạt',
  },
  {
    id: '003',
    name: 'Khung A',
    qty: null,
    diff: 1,
    time: '09:05',
    status: 'Chưa kiểm',
  },
];
const checks = [
  ['K01', 'Vỏ và nhãn thiết bị', 'Đạt', 'Nhãn còn rõ.'],
  ['K02', 'Dây kết nối', 'Cần xác minh', 'Có vết gấp gần đầu nối.'],
  ['K03', 'Sổ bàn giao', 'Chưa kiểm', 'Chờ nhận từ ca trước.'],
];
const notes = [
  ['A', 'Bàn giáo viên', 'Bàn đặt gần cửa ra vào, không chắn lối đi.'],
  ['B', 'Lối đi chính', 'Lối đi nối cửa với khu bàn học.'],
  ['C', 'Kệ học liệu', 'Kệ nằm cạnh cửa sổ, cần giữ khoảng trống phía trước.'],
];

export default function DocumentFormatLab({
  format,
  paper = false,
}: {
  format: number;
  paper?: boolean;
}) {
  const [letterView, setLetterView] = useState<'letter' | 'transcript'>(
    'letter',
  );
  const [selected, setSelected] = useState('');
  const [sort, setSort] = useState(false);
  const [room, setRoom] = useState('Tất cả phòng');
  const [detail, setDetail] = useState('');
  const [zoom, setZoom] = useState(false);
  const [section, setSection] = useState('Danh mục');
  const [compare, setCompare] = useState<'A' | 'B'>('A');
  const items = sort
    ? [...rows].sort((a, b) => a.name.localeCompare(b.name, 'vi'))
    : rows;
  return (
    <article
      className={paper ? 'lab-print-body @container min-w-0' : 'lab-pc-content'}
    >
      {!paper && (
        <p className="mb-3 text-xs font-semibold text-[#4a433c]">
          Dữ liệu mẫu · Bản ghi lúc 09:15
        </p>
      )}
      {format === 0 && (
        <div className="space-y-5 leading-relaxed">
          <div className="grid gap-2 border-y border-stone-400 py-3 text-sm @sm:grid-cols-2">
            <p>
              <b>Mã:</b> BB-001
            </p>
            <p>
              <b>Người bàn giao:</b> Nguyễn Thị Mai
            </p>
            <p>
              <b>Thời điểm lập:</b> 08 giờ 00
            </p>
            <p>
              <b>Địa điểm:</b> Phòng học 02
            </p>
          </div>
          <section>
            <h4 className="text-lg font-black">
              1. Hiện trạng tại thời điểm bàn giao
            </h4>
            <p id="doan-01">
              Phòng đã được sắp xếp để tổ chức hoạt động nhóm. Số lượng thẻ bài
              trên kệ khớp với danh mục cấp phát. Tại thời điểm bàn giao, bộ
              phận vận hành chưa tiếp nhận một hộp bút màu.
            </p>
          </section>
          <section>
            <h4 className="text-lg font-black">2. Công việc chuyển giao</h4>
            <ul className="list-disc pl-6">
              <li>Người nhận kiểm tra lối đi chính trước khi mở cửa phòng.</li>
              <li>
                Bộ phận học liệu giao bổ sung hộp bút màu trước 08 giờ 30.
              </li>
            </ul>
          </section>
          <p>
            Các phát sinh sau thời điểm lập biên bản được ghi vào sổ bàn giao.
            Nội dung xác nhận và chữ ký của hai bên được lập tại trang 2.
          </p>
        </div>
      )}
      {format === 1 && (
        <div className="space-y-4">
          <p className="text-sm">
            Đơn vị: số lượng (chiếc) · Chênh lệch so với phiếu bàn giao (chiếc).
          </p>
          <div className="flex flex-wrap gap-2">
            <button className={button} onClick={() => setSort(!sort)}>
              {sort ? 'Thứ tự ban đầu' : 'Sắp xếp theo tên'}
            </button>
            <span className="self-center text-xs">
              Chọn dòng để đánh dấu; mở chi tiết là thao tác riêng.
            </span>
          </div>
          <div className="hidden overflow-x-auto @sm:block">
            <table
              data-sheet-grid
              className="w-full min-w-[590px] border-collapse text-left text-sm"
            >
              <thead className="bg-[#eadfbe]">
                <tr>
                  {[
                    'Mã lô',
                    'Sản phẩm',
                    'Số lượng',
                    'Chênh lệch',
                    'Giờ',
                    'Trạng thái',
                    '',
                  ].map((h) => (
                    <th key={h} className="border-b-2 border-[#29231f] p-2">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {items.map((row) => (
                  <tr
                    key={row.id}
                    className={
                      selected === row.id
                        ? 'bg-[#fff0b8]'
                        : 'border-b border-[#d7c9aa]'
                    }
                  >
                    <td className="p-2">
                      <button
                        className="underline"
                        onClick={() => setSelected(row.id)}
                      >
                        {row.id}
                      </button>
                    </td>
                    <td className="p-2">{row.name}</td>
                    <td className="p-2 text-right tabular-nums">
                      {row.qty ?? '—'}
                    </td>
                    <td className="p-2 text-right tabular-nums">{row.diff}</td>
                    <td className="p-2">{row.time}</td>
                    <td className="p-2">{row.status}</td>
                    <td>
                      <button
                        className="underline"
                        onClick={() => setDetail(row.id)}
                      >
                        Chi tiết
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs">
            — Chưa có dữ liệu. Mã lô được giữ nguyên số 0 đầu.
          </p>
          {detail && (
            <p className="rounded-lg bg-[#e3f1e9] p-3">
              Chi tiết lô {detail}: đối chiếu phiếu bàn giao trước khi xác nhận.
            </p>
          )}
          <div className="grid gap-2 @sm:hidden">
            {items.map((row) => (
              <div
                key={row.id}
                className={`rounded-lg border-2 p-3 text-sm ${selected === row.id ? 'border-[#29231f] bg-[#fff0b8]' : 'border-[#b8aa8b]'}`}
              >
                <button
                  className="font-bold underline"
                  aria-pressed={selected === row.id}
                  onClick={() => setSelected(row.id)}
                >
                  {row.id} · {row.name}
                </button>
                <p>
                  Số lượng: {row.qty === null ? 'Chưa có' : `${row.qty} chiếc`}{' '}
                  · Chênh lệch: {row.diff} chiếc
                </p>
                <p>
                  Giờ: {row.time} · {row.status}
                </p>
                <button
                  className="mt-2 underline"
                  onClick={() => setDetail(row.id)}
                >
                  Chi tiết lô {row.id}
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
      {format === 2 && (
        <div>
          <div className="mb-4 grid gap-2 border-y border-stone-400 py-3 text-sm @sm:grid-cols-2">
            <p>
              <b>Mã tài sản:</b> TB-004
            </p>
            <p>
              <b>Ca:</b> Sáng · Khu A
            </p>
            <p>
              <b>Người kiểm tra:</b> Trần Minh An
            </p>
            <p>
              <b>Thời gian:</b> 08:00
            </p>
          </div>
          <h4 className="mb-2 font-black">Hạng mục kiểm tra trước ca</h4>
          <div className="space-y-2">
            {checks.map(([id, title, status, note]) => (
              <button
                key={id}
                onClick={() => setSelected(id)}
                aria-pressed={selected === id}
                className={`flex w-full flex-wrap items-start justify-between gap-2 rounded-lg border-2 p-3 text-left ${selected === id ? 'border-[#29231f] bg-[#fff0b8]' : 'border-[#d8cba9]'}`}
              >
                <span>
                  <b>
                    {id} · {title}
                  </b>
                  <br />
                  <span className="text-sm text-[#665b4d]">{note}</span>
                </span>
                <span className="rounded-full border border-[#29231f] bg-white px-2 py-0.5 text-xs font-bold">
                  {status}
                </span>
              </button>
            ))}
          </div>
          <p className="mt-4 text-sm">
            Hạng mục chưa kiểm tra được chuyển giao cho người phụ trách. Kết quả
            xác minh được ghi bổ sung theo mẫu ở trang 2.
          </p>
        </div>
      )}
      {format === 3 && (
        <div>
          <div className="mb-3 flex flex-wrap gap-2">
            <button className={button} onClick={() => setZoom(false)}>
              Vừa khung
            </button>
            <button className={button} onClick={() => setZoom(true)}>
              Phóng to 150%
            </button>
          </div>
          <div className="overflow-auto rounded-lg border-2 border-[#29231f] bg-[#dcebe5]">
            <div
              className={`relative mx-auto aspect-[3/2] min-w-[300px] border-[12px] border-[#b4c7bf] bg-[#fffaf0] ${zoom ? 'w-[150%]' : 'w-full'}`}
            >
              <div className="absolute left-[8%] top-[12%] h-[18%] w-[25%] border-2 border-[#29231f] bg-[#e8c989]" />
              <div className="absolute left-[40%] top-[20%] h-[25%] w-[40%] border-2 border-dashed border-[#7e988e]" />
              <div className="absolute bottom-[10%] right-[8%] h-[17%] w-[25%] border-2 border-[#29231f] bg-[#bee0d2]" />
              {notes.map(([id], i) => (
                <button
                  key={id}
                  aria-label={`Chú thích ${id}`}
                  aria-pressed={selected === id}
                  onClick={() => setSelected(id)}
                  className={`absolute grid size-9 place-items-center rounded-full border-2 border-[#29231f] font-black ${selected === id ? 'bg-[#f3b747]' : 'bg-white'}`}
                  style={{
                    left: `${[20, 55, 75][i]}%`,
                    top: `${[17, 50, 76][i]}%`,
                  }}
                >
                  {id}
                </button>
              ))}
            </div>
          </div>
          <p className="mt-2 text-xs">
            Hình 1. Bố trí hiện trạng phòng 02. Bản vẽ không theo tỷ lệ.
          </p>
          <div className="mt-4 grid gap-2 @sm:grid-cols-3">
            {notes.map(([id, title, text]) => (
              <button
                key={id}
                onClick={() => setSelected(id)}
                aria-pressed={selected === id}
                className={`rounded-lg border-2 p-3 text-left text-sm ${selected === id ? 'border-[#29231f] bg-[#fff0b8]' : 'border-[#d8cba9]'}`}
              >
                <b>
                  {id} · {title}
                </b>
                <br />
                {text}
              </button>
            ))}
          </div>
        </div>
      )}
      {format === 4 && (
        <div>
          <p className="mb-4">
            HS-012 · Tiếp nhận lúc 09 giờ 00 · Tình trạng: chờ bổ sung
          </p>
          <div className="flex flex-wrap gap-2">
            {['Danh mục', 'Phiếu yêu cầu', 'Tài liệu bổ sung', 'Lịch sử'].map(
              (x) => (
                <button
                  key={x}
                  className={`${button} ${section === x ? 'bg-[#f5c85a]' : ''}`}
                  onClick={() => setSection(x)}
                >
                  {x}
                </button>
              ),
            )}
          </div>
          <div className="mt-4 rounded-lg bg-[#f2ead5] p-4">
            <h4 className="font-black">{section}</h4>
            {section === 'Danh mục' ? (
              <ul className="mt-2 space-y-2">
                <li>
                  01 · Phiếu yêu cầu <b>— Đã có</b>
                </li>
                <li>
                  02 · Tài liệu bổ sung <b>— Chưa có</b>
                </li>
                <li>
                  03 · Giấy uỷ quyền <b>— Không áp dụng</b>
                </li>
              </ul>
            ) : (
              <p className="mt-2">
                {section === 'Phiếu yêu cầu'
                  ? 'Đơn vị gửi đề nghị kiểm tra mã và ngày lập ghi trên phiếu tiếp nhận, hồ sơ HS-012.'
                  : section === 'Lịch sử'
                    ? '09:00 · Tiếp nhận hồ sơ; 09:15 · Chờ bổ sung tài liệu.'
                    : 'Chưa có tài liệu bổ sung.'}
              </p>
            )}
          </div>
        </div>
      )}
      {format === 5 && (
        <div className="space-y-3">
          <div className="lab-pc-card flex flex-wrap items-end justify-between gap-3 p-3">
            <div>
              <h3 className="text-lg font-extrabold">Lịch sử dụng phòng</h3>
              <p className="text-xs text-[#4a433c]">Thứ Hai, ngày 23/11/2026</p>
            </div>
            <label className="grid gap-1 text-xs font-bold">
              Phòng
              <select
                value={room}
                onChange={(event) => setRoom(event.target.value)}
                className="min-h-9 rounded-md border border-[#cbb692] bg-[#fbf6ec] px-2"
              >
                <option>Tất cả phòng</option>
                <option>Phòng A</option>
                <option>Phòng B</option>
                <option>Phòng C</option>
              </select>
            </label>
          </div>
          <ol className="lab-pc-card divide-y divide-[#dfd0b0]">
            {[
              ['22:30–00:30 (+1 ngày)', 'Phòng A', 'Minh', 'Đã chốt'],
              ['23:00–23:45', 'Phòng A', 'Lan', 'Trùng giờ phòng A'],
              ['23:00–23:45', 'Phòng B', 'Hải', 'Đã chốt'],
              ['Chưa chốt giờ', 'Phòng C', 'An', 'Chờ xác nhận'],
            ]
              .filter(([, name]) => room === 'Tất cả phòng' || room === name)
              .map(([time, name, owner, status]) => (
                <li
                  key={owner}
                  className="grid gap-2 p-3 @sm:grid-cols-[9rem_1fr_auto]"
                >
                  <time className="font-extrabold tabular-nums">{time}</time>
                  <span>
                    {name} · {owner}
                  </span>
                  <span
                    className={
                      status === 'Đã chốt'
                        ? 'text-sm font-bold text-emerald-800'
                        : 'text-sm font-bold text-amber-800'
                    }
                  >
                    {status}
                  </span>
                </li>
              ))}
          </ol>
        </div>
      )}
      {format === 6 && (
        <div className="space-y-3">
          {[
            [
              '08:10',
              '08:15',
              'Mai',
              'Tiếp nhận bàn giao khu A. Đối chiếu danh mục tài sản theo sổ ca.',
            ],
            [
              '08:35',
              '08:40',
              'An',
              'Ghi nhận thiết bị TB-004 cần xác minh dây nối.',
            ],
            [
              'Chưa rõ',
              '09:05',
              'Minh',
              'Đã bổ sung sổ giao ca tại bàn trực khu A.',
            ],
          ].map(([at, logged, who, text]) => (
            <div
              key={text}
              className="border-l-4 border-[#d6a53d] bg-[#f7efdc] p-3"
            >
              <b>
                {at} · {who}
              </b>
              <p>{text}</p>
              <p className="mt-1 text-xs">Ghi nhận {logged} · Nguồn: sổ ca</p>
            </div>
          ))}
        </div>
      )}
      {format === 7 && (
        <div className="space-y-4">
          <div className="flex gap-2">
            <button
              className={button}
              aria-pressed={letterView === 'letter'}
              onClick={() => setLetterView('letter')}
            >
              Thư đến
            </button>
            <button
              className={button}
              aria-pressed={letterView === 'transcript'}
              onClick={() => setLetterView('transcript')}
            >
              Bản chép
            </button>
          </div>
          {letterView === 'transcript' ? (
            <div className="space-y-3">
              <p className="text-sm">
                Trích cuộc gọi tiếp nhận · 09:05 · Mã BC-01
              </p>
              <p>
                <b>00:12 · Khách hàng:</b> Tôi muốn xác nhận mã hồ sơ trên
                phiếu.
              </p>
              <p>
                <b>00:28 · Nhân viên:</b> Tôi sẽ kiểm tra lại và phản hồi sau
                khi đối chiếu.
              </p>
            </div>
          ) : (
            <>
              <div className="lab-pc-card p-4 text-sm">
                <h3 className="mb-2 text-lg font-black">
                  Làm rõ thông tin yêu cầu
                </h3>
                <p className="text-xs text-[#4a433c]">
                  Thư đến · 09:10 · Hồ sơ HS-012
                </p>
                <p>
                  <b>Từ:</b> Khách hàng An Bình
                </p>
                <p>
                  <b>Đến:</b> Nhóm tiếp nhận
                </p>
              </div>
              <p>
                Chào bộ phận tiếp nhận, chúng tôi đề nghị xác nhận mã hồ sơ trên
                phiếu tiếp nhận gửi lúc 09:00. Đơn vị sẽ gửi tài liệu bổ sung
                sau khi nhận được mã đã đối chiếu.
              </p>
              <p>Cảm ơn nhóm.</p>
              <p className="border-t-2 border-[#d8cba9] pt-3 text-sm">
                <b>Đính kèm ĐK01:</b> Phiếu yêu cầu · Bản 01
              </p>
            </>
          )}
        </div>
      )}
      {format === 8 && (
        <div>
          <p className="mb-4">
            Sản lượng theo ca · Đơn vị: chiếc · Nguồn: bảng tổng hợp giả lập
          </p>
          <div
            className="flex h-40 items-end gap-4 border-b-2 border-l-2 border-[#29231f] p-3"
            aria-hidden="true"
          >
            {[80, 120, 60].map((n, i) => (
              <div
                key={n}
                className="flex flex-1 flex-col items-center justify-end gap-1"
              >
                <b>{n}</b>
                <div
                  className="w-full max-w-20 rounded-t-md border-2 border-[#29231f] bg-[#85c9b6]"
                  style={{ height: `${n}px` }}
                />
                <span className="text-xs">Ca {i + 1}</span>
              </div>
            ))}
          </div>
          <p className="mt-4 text-sm">
            Ca 2 đạt 120 chiếc, cao nhất trong ba ca có dữ liệu. Ca 4 chưa có số
            liệu.
          </p>
          <table className="mt-3 w-full text-left text-sm">
            <tbody>
              {[
                ['Ca 1', '80'],
                ['Ca 2', '120'],
                ['Ca 3', '60'],
                ['Ca 4', 'Chưa có'],
              ].map(([a, b]) => (
                <tr key={a} className="border-b border-[#d8cba9]">
                  <th className="p-2">{a}</th>
                  <td className="p-2 text-right">{b}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      {format === 9 && (
        <div>
          <div className="mb-3 flex gap-2 @sm:hidden">
            {(['A', 'B'] as const).map((x) => (
              <button
                key={x}
                className={`${button} ${compare === x ? 'bg-[#f5c85a]' : ''}`}
                onClick={() => setCompare(x)}
              >
                Phương án {x}
              </button>
            ))}
          </div>
          <div className="grid gap-4 @sm:grid-cols-2">
            {(['A', 'B'] as const).map((x) => (
              <section
                key={x}
                className={`rounded-lg border-2 border-[#29231f] p-4 ${compare !== x ? 'hidden @sm:block' : ''}`}
              >
                <h4 className="font-black">Phương án {x} · Bản gốc</h4>
                <dl className="mt-3 space-y-3">
                  <div>
                    <dt className="text-xs font-bold uppercase">Bố trí</dt>
                    <dd>
                      {x === 'A'
                        ? 'Bàn theo nhóm bốn người.'
                        : 'Bàn theo hai dãy.'}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs font-bold uppercase">Lối đi</dt>
                    <dd>
                      {x === 'A' ? 'Một lối đi chính.' : 'Hai lối đi bên.'}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs font-bold uppercase">Khác biệt</dt>
                    <dd>
                      {x === 'A'
                        ? 'Ưu tiên thảo luận nhóm.'
                        : 'Ưu tiên quan sát phía trước.'}
                    </dd>
                  </div>
                </dl>
              </section>
            ))}
          </div>
        </div>
      )}
    </article>
  );
}
