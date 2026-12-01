import { useState } from 'react';
import {
  ArrowRight,
  Database,
  FileCode2,
  GitCompareArrows,
} from 'lucide-react';
import { CodeEditor } from '../CodeEditor';
import {
  EditorField,
  EditorTicks,
  type EditorLayoutProps,
  type EditorView,
} from './EditorForm';

const sections = [
  {
    id: 'orders',
    title: '1. Lấy danh sách đơn',
    ticks: ['v2', 'v3'],
  },
  {
    id: 'items',
    title: '2. Lấy các món trong đơn',
    ticks: ['v1'],
  },
  {
    id: 'index',
    title: '3. Tra cứu theo mã đơn',
    ticks: ['idx'],
  },
] as const;

export function OrderHistoryPatch({
  form,
  view,
  busy,
  draft,
  selects,
}: EditorLayoutProps<EditorView<'patch'>>) {
  const [slotId, setSlotId] =
    useState<(typeof sections)[number]['id']>('orders');
  const slot = sections.find(({ id }) => id === slotId) ?? sections[0];
  const active = (id: string) => draft.ticks.includes(id);
  const orderQuery = view.base.slice(4, 8);
  const itemQuery = view.base.slice(11, 17);
  const paginatedQuery = [
    '  const pageSize = 50;',
    '  const offset = (Math.max(page ?? 1, 1) - 1) * pageSize;',
    '  const sql = "SELECT id, created_at FROM orders WHERE customer_id = ? ORDER BY created_at DESC";',
    ...(active('v3')
      ? [
          '  const orders = page == null',
          '    ? await db.query(sql, [customerId])',
          '    : await db.query(sql + " LIMIT ? OFFSET ?", [customerId, pageSize, offset]);',
        ]
      : [
          '  const orders = await db.query(sql + " LIMIT ? OFFSET ?", [customerId, pageSize, offset]);',
        ]),
  ];
  const batchedQuery = [
    '  const orderIds = orders.map((order) => order.id);',
    '  const itemsByOrder = new Map();',
    '  if (orderIds.length > 0) {',
    '    const placeholders = orderIds.map(() => "?").join(", ");',
    '    const items = await db.query(',
    '      "SELECT * FROM order_items WHERE order_id IN (" + placeholders + ")",',
    '      orderIds,',
    '    );',
    '    for (const item of items) {',
    '      const group = itemsByOrder.get(item.order_id) ?? [];',
    '      itemsByOrder.set(item.order_id, [...group, item]);',
    '    }',
    '  }',
    '  for (const order of orders) order.items = itemsByOrder.get(order.id) ?? [];',
  ];
  const usePaging = active('v2');
  const useBatch = active('v1');
  const useIndex = active('idx');
  const before =
    slotId === 'orders'
      ? orderQuery
      : slotId === 'items'
        ? itemQuery
        : ['-- Chưa có chỉ mục mới'];
  const after =
    slotId === 'orders'
      ? usePaging
        ? paginatedQuery
        : orderQuery
      : slotId === 'items'
        ? useBatch
          ? batchedQuery
          : itemQuery
        : useIndex
          ? ['CREATE INDEX idx_order_items_order_id ON order_items (order_id);']
          : before;
  const changed = before !== after;
  const selected = form.ticks.filter(({ id }) => draft.ticks.includes(id));

  return (
    <div className="bg-slate-900 text-slate-100">
      <nav
        className="flex flex-wrap items-center gap-2 border-b border-slate-700 bg-[#131c31] p-3"
        aria-label="Vị trí sửa mã"
      >
        {sections.map(({ id, title, ticks }) => (
          <button
            type="button"
            key={id}
            data-patch-ticks={ticks.join(' ')}
            onClick={() => setSlotId(id)}
            aria-pressed={slotId === id}
            className="patch-view-button"
          >
            {id === 'index' ? (
              <Database size={14} aria-hidden />
            ) : (
              <FileCode2 size={14} aria-hidden />
            )}
            {title}
            {ticks.some(active) && (
              <span
                aria-label="Có thay đổi"
                className="size-2 rounded-full bg-emerald-300"
              />
            )}
          </button>
        ))}
      </nav>
      <div className="p-3 @lg:p-4">
        <div className="mb-3 flex justify-end">
          <span role="status" className="text-xs font-bold text-emerald-200">
            {selected.length} thay đổi trong bản nháp
          </span>
        </div>
        <div className="mb-3 rounded-lg border border-slate-700 bg-[#131c31] p-3">
          <EditorTicks
            ticks={form.ticks}
            draft={draft}
            busy={busy}
            legend="Thay đổi"
            dark
            showTick={(id) => (slot.ticks as readonly string[]).includes(id)}
          />
          {slotId === 'orders' && active('v3') && !usePaging && (
            <p className="mt-2 flex items-start gap-1.5 text-xs text-amber-200">
              <ArrowRight size={14} aria-hidden /> Khi chưa phân trang, ứng dụng
              cũ đã nhận toàn bộ đơn.
            </p>
          )}
        </div>
        <div className="order-patch-compare grid gap-2 @2xl:grid-cols-2">
          <section
            aria-label="Đoạn mã hiện tại"
            className="min-w-0 overflow-hidden rounded-lg border border-slate-700"
          >
            <h3 className="border-b border-rose-300/20 bg-rose-300/10 px-3 py-1.5 text-xs font-bold text-rose-200">
              Hiện tại
            </h3>
            <CodeEditor
              path={slotId === 'index' ? 'db/order-items-index.sql' : view.path}
              code={before}
              language={slotId === 'index' ? 'sql' : 'js'}
            />
          </section>
          <section
            aria-label="Đoạn mã sau khi ghép"
            className="min-w-0 overflow-hidden rounded-lg border border-slate-700"
          >
            <h3 className="flex items-center gap-1.5 border-b border-emerald-300/20 bg-emerald-300/10 px-3 py-1.5 text-xs font-bold text-emerald-200">
              <GitCompareArrows size={13} aria-hidden />{' '}
              {changed ? 'Sau khi ghép' : 'Chưa thay đổi đoạn này'}
            </h3>
            <CodeEditor
              path={slotId === 'index' ? 'db/order-items-index.sql' : view.path}
              code={after}
              language={slotId === 'index' ? 'sql' : 'js'}
            />
          </section>
        </div>
        <div className="mt-4 space-y-3">
          {form.fields.map((field) => (
            <EditorField
              key={field.id}
              field={{ ...field, placeholder: undefined }}
              draft={draft}
              busy={busy}
              dark
            />
          ))}
          {selects}
        </div>
      </div>
    </div>
  );
}
