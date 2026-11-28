import { useState } from 'react';
import { Activity, CircleAlert, Database, PackageCheck } from 'lucide-react';
import DocumentFormatLab from './DocumentFormatLab';
import './documentSamples.css';

const apps = {
  1: {
    unit: 'Sổ lô · Ca sáng',
    color: 'sheet',
  },
  5: {
    unit: 'Múi giờ: Việt Nam',
    color: 'calendar',
  },
  7: {
    unit: 'Hộp thư nhóm',
    color: 'mail',
  },
  8: {
    unit: 'Đơn vị: chiếc',
    color: 'report',
  },
  10: {
    unit: 'Dữ liệu mẫu',
    color: 'dashboard',
  },
} as const;

const shifts = [
  {
    name: 'Ca 1',
    output: 80,
    goal: 100,
    alerts: 1,
    action: '08:15 · Lô 001 thiếu 2 chiếc so với phiếu giao.',
    status: 'Chờ đối chiếu',
  },
  {
    name: 'Ca 2',
    output: 120,
    goal: 110,
    alerts: 0,
    action: '13:40 · Hoàn tất đối chiếu lô 002.',
    status: 'Đã xử lý',
  },
  {
    name: 'Ca 3',
    output: 60,
    goal: 90,
    alerts: 1,
    action: '19:05 · Lô 003 chưa ghi số lượng bàn giao.',
    status: 'Chờ số liệu',
  },
];

function OperationsDashboard() {
  const [filter, setFilter] = useState('Tất cả ca');
  const current = shifts.filter(
    (shift) => filter === 'Tất cả ca' || shift.name === filter,
  );
  const total = current.reduce((sum, shift) => sum + shift.output, 0);
  const target = current.reduce((sum, shift) => sum + shift.goal, 0);
  const alerts = current.reduce((sum, shift) => sum + shift.alerts, 0);
  const cards = [
    {
      label: 'Sản lượng ghi nhận',
      value: total,
      unit: 'chiếc',
      icon: PackageCheck,
    },
    {
      label: 'Hoàn thành kế hoạch',
      value: Math.round((total / target) * 100) + '%',
      unit: 'Mục tiêu: ' + target + ' chiếc',
      icon: Activity,
    },
    {
      label: 'Việc cần đối chiếu',
      value: alerts,
      unit: alerts ? 'Đang mở' : 'Đã xử lý hết',
      icon: CircleAlert,
    },
  ];

  return (
    <section className="lab-pc-content" aria-label="Dashboard vận hành">
      <div className="lab-dashboard-heading">
        <div>
          <h3>Tổng quan sản xuất</h3>
          <p>Ngày 25/11/2026 · Xưởng An Phú</p>
        </div>
        <label>
          Ca làm
          <select
            value={filter}
            onChange={(event) => setFilter(event.target.value)}
          >
            <option>Tất cả ca</option>
            {shifts.map(({ name }) => (
              <option key={name}>{name}</option>
            ))}
          </select>
        </label>
      </div>
      <dl className="lab-kpi">
        {cards.map(({ label, value, unit, icon: Icon }) => (
          <div key={label}>
            <dt>
              <Icon aria-hidden size={17} />
              {label}
            </dt>
            <dd>
              {value} <small>{unit}</small>
            </dd>
          </div>
        ))}
      </dl>
      <div className="lab-dashboard-grid">
        <section className="lab-dashboard-card">
          <h4>Sản lượng so với kế hoạch</h4>
          <p className="lab-chart-legend">
            <span>Thực tế</span>
            <span>Kế hoạch</span>
          </p>
          {current.map(({ name, output, goal }) => (
            <div className="lab-chart-row" key={name}>
              <b>{name}</b>
              <div className="lab-chart-track" aria-hidden>
                <span style={{ width: (output / 140) * 100 + '%' }} />
                <span style={{ width: (goal / 140) * 100 + '%' }} />
              </div>
              <span>
                {output} / {goal}
              </span>
            </div>
          ))}
        </section>
        <section className="lab-dashboard-card">
          <h4>Nhật ký vận hành</h4>
          <ul>
            {current.map(({ name, action, status, alerts: count }) => (
              <li key={name}>
                <span className="lab-event-status" data-open={count > 0}>
                  {status}
                </span>
                <p>{action}</p>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </section>
  );
}

export default function PcDocument({ format }: { format: number }) {
  const app = apps[format as keyof typeof apps];
  if (!app) return null;
  return (
    <div className="lab-app" data-app={app.color}>
      <div className="lab-app-body">
        {format === 10 ? (
          <OperationsDashboard />
        ) : (
          <DocumentFormatLab format={format} />
        )}
      </div>
      <footer className="lab-app-status">
        <Database aria-hidden size={13} />
        {app.unit}
      </footer>
    </div>
  );
}
