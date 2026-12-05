import { renderWithProviders } from '../../test/renderWithProviders';
import { fireEvent, screen, within } from '@testing-library/react';
import { Route, Routes } from 'react-router-dom';
import { describe, expect, it, vi } from 'vitest';
import type { RunSummary } from '../../api/types';
import SummaryPage from './SummaryPage';
import { ScoreMedal } from './ScoreMedal';

const { summaryState } = vi.hoisted(() => ({
  summaryState: { data: null as RunSummary | null, refetch: vi.fn() },
}));
vi.mock('../../api/hooks', async (importOriginal) => ({
  ...(await importOriginal<typeof import('../../api/hooks')>()),
  useMe: () => ({ data: { dateOfBirth: '2008-06-01' } }),
  useRun: () => ({
    data: { cast: [{ slot: 'mentor', name: 'anh An', relation: 'mentor' }] },
  }),
  useRunSummary: () => ({
    data: summaryState.data,
    isLoading: false,
    isFetching: false,
    error: new Error('Mất kết nối'),
    refetch: summaryState.refetch,
  }),
}));
function summary(status: RunSummary['grade']['status']): RunSummary {
  return {
    runId: 'sample',
    title: 'Ca API chậm',
    occupationCode: 'SWE_BACKEND',
    occupationName: 'Back-end',
    levelNo: 3,
    enrolmentId: null,
    reflection: { prompts: [], answered: true },
    story: {
      seedId: 'SWE_BACKEND.L3.m2',
      title: 'Ca API chậm',
      goal: 'Điều tra sự cố',
      endedAt: '12:00',
      graded: false,
      nodes: [],
      actions: [
        {
          time: '10:00',
          label: 'Đọc log sự cố',
          points: 1,
          cut: false,
        },
      ],
      timeline: [
        {
          time: '10:00–10:05',
          label: 'Đọc log sự cố',
          kind: 'action',
          points: 1,
          remaining: 27,
          interrupts: [],
        },
        {
          time: '10:50–10:55',
          ref: 'n1',
          label: 'Chị Linh đòi một giờ chắc chắn.',
          kind: 'node',
          points: 1,
          remaining: 26,
          interrupts: [],
        },
        {
          time: '11:05–11:30',
          label: 'Sửa lại bản vá',
          kind: 'action',
          points: 5,
          remaining: 21,
          interrupts: [
            { ref: 'e1', label: 'Chị Linh nhắn', points: 1 },
            { ref: 'n2', label: 'Ghi chú sự cố', points: 1 },
          ],
        },
      ],
      pointsUsed: 7,
      budget: 28,
      facts: {
        found: [{ text: 'Có 901 query', time: '10:00' }],
        notOpened: [{ text: 'Máy tính bảng dùng app 2.x', required: false }],
        requiredMissed: 1,
      },
      flags: [],
      promises: [],
      concerns: [],
      artefacts: [],
      review: [],
      hintsUsed: 0,
    },
    grade: {
      status,
      score: null,
      ending: null,
      feedback: null,
      softSkills: [],
      keywordsGained: [],
    },
  };
}
describe('Tổng kết khi worker chưa trả điểm', () => {
  it.each(['PENDING', 'NOT_AVAILABLE'] as const)(
    '%s vẫn hiện dấu mốc và không giả điểm 0',
    (status) => {
      summaryState.data = summary(status);
      renderWithProviders(
        <Routes>
          <Route path="/play/:runId/summary" element={<SummaryPage />} />
        </Routes>,
        '/play/sample/summary',
      );
      expect(
        screen.getByText(
          status === 'PENDING'
            ? 'Ba giám khảo AI đang đọc câu trả lời của bạn'
            : 'Ca này chưa có điểm',
        ),
      ).toBeTruthy();
      expect(screen.getByText('Lượt đã dùng')).toBeTruthy();
      expect(screen.queryByRole('region', { name: 'Nhật ký ca' })).toBeNull();
      expect(screen.queryByRole('heading', { name: 'Kỹ năng' })).toBeNull();
      expect(screen.queryByRole('img', { name: /^Điểm màn:/ })).toBeNull();
      expect(screen.queryByRole('heading', { name: 'Nhận xét' })).toBeNull();
      expect(
        screen.queryByRole('heading', { name: 'Điểm cộng trừ trong ca này' }),
      ).toBeNull();
      expect(Boolean(document.querySelector('[aria-busy="true"]'))).toBe(
        status === 'PENDING',
      );
    },
  );
});

describe('Báo cáo cuối ca khi có điểm', () => {
  it('hiện kết quả gọn, tách ba phần điểm kỹ năng và giữ đường về nghề', () => {
    const s = summary('READY');
    s.grade.score = 80;
    s.grade.ending = {
      type: 'GOOD',
      title: 'Đã có hướng xử lý',
      text: 'Nhóm đã tìm được hướng xử lý sự cố.',
    };
    s.grade.feedback = {
      result: 'Đã tìm đủ dữ kiện.',
      comment: 'Đã báo tiến độ.',
      improve: 'Kiểm tra trên staging.',
    };
    s.grade.softSkills = [
      {
        id: 'giao_tiep_hop_tac',
        delta: 270,
        zodiacBonus: 30,
        pointsAfter: 770,
        tierBefore: 0,
        tierAfter: 1,
      },
    ];
    s.grade.keywordsGained = [{ id: 'api', name: 'Dùng API', level: 1 }];
    summaryState.data = s;
    renderWithProviders(
      <Routes>
        <Route path="/play/:runId/summary" element={<SummaryPage />} />
      </Routes>,
      '/play/sample/summary',
    );
    expect(
      screen.getByRole('img', { name: 'Điểm màn: 80 trên 100' }),
    ).toBeTruthy();
    expect(screen.getByText('Khép ca ·', { exact: false })).toBeTruthy();
    expect(document.activeElement).toBe(
      screen.getByRole('heading', { name: 'Ca API chậm' }),
    );
    expect(
      screen.getByText('Nhóm đã tìm được hướng xử lý sự cố.'),
    ).toBeTruthy();
    expect(
      screen.queryByText(
        /điểm mẫu|bản xem thử|ca xem thử|dữ liệu mẫu|chỉ để bạn tham khảo/i,
      ),
    ).toBeNull();
    expect(
      screen.queryByText('Nội dung hoặc đánh giá này do AI tạo.'),
    ).toBeNull();
    expect(
      screen.queryByRole('link', { name: /Xem đánh giá|Nhật ký ca/ }),
    ).toBeNull();
    expect(screen.queryByRole('region', { name: 'Nhật ký ca' })).toBeNull();
    expect(screen.getByText('Good job!')).toBeTruthy();
    for (const name of ['Kết quả', 'Nhận xét', 'Hướng cải thiện'])
      expect(screen.getByRole('heading', { name })).toBeTruthy();
    expect(screen.getByText('+270')).toBeTruthy();
    const skills = within(screen.getByRole('region', { name: 'Kỹ năng' }));
    expect(skills.queryByText('Kỹ năng', { selector: 'summary' })).toBeNull();
    const progress = skills.getByRole('progressbar', { name: /Tiến độ bậc 1/ });
    expect(progress.getAttribute('aria-valuenow')).toBe('770');
    expect(progress.getAttribute('aria-valuetext')).toContain(
      'Điểm đầu ca 500, Điểm năng lực +240, Thưởng chòm sao +30',
    );
    expect(
      [...progress.querySelectorAll('span')].map((segment) =>
        Number.parseFloat(segment.style.width),
      ),
    ).toEqual([5, 2.4, 0.3]);
    expect(screen.getByText('Dùng API')).toBeTruthy();
    const mentor = screen.getByRole('complementary', {
      name: 'Đồng nghiệp cuối ca',
    });
    // Kết cục chỉ hiện một lần ở tiêu đề, đồng nghiệp đứng cạnh không lặp lại (giảm chữ).
    expect(within(mentor).queryByText('Đã có hướng xử lý')).toBeNull();
    expect(
      screen.getByRole('heading', { name: 'Đã có hướng xử lý' }),
    ).toBeTruthy();
    for (const link of screen.getAllByRole('link', { name: /^Về hồ sơ nghề$/ }))
      expect(link.getAttribute('href')).toBe('/occupations/SWE_BACKEND');
    expect(
      screen
        .getByRole('link', { name: 'Xem lộ trình nghề' })
        .getAttribute('href'),
    ).toBe('/occupations/SWE_BACKEND/levels');
  });

  it('hiện lời kết và các cập nhật trước đó ngay trong đoạn kết', () => {
    const result = summary('READY');
    result.story.epilogue = [
      { speaker: 'Bot deploy', text: 'Bản vá đã được triển khai.' },
      { speaker: 'Chị Lam', text: 'Khách mở được lịch sử đơn rồi.' },
    ];
    result.grade.ending = {
      type: 'BAD',
      title: 'Nhãn điểm mẫu',
      text: 'Mô tả điểm mẫu',
    };
    summaryState.data = result;
    renderWithProviders(
      <Routes>
        <Route path="/play/:runId/summary" element={<SummaryPage />} />
      </Routes>,
      '/play/sample/summary',
    );

    expect(screen.getByText('Khách mở được lịch sử đơn rồi.')).toBeTruthy();
    const updates = within(
      screen.getByRole('region', { name: 'Cập nhật trước đó' }),
    );
    expect(
      updates.getByText('Bản vá đã được triển khai.').closest('details'),
    ).toBeNull();
    expect(screen.queryByText('Xem các cập nhật trước đó')).toBeNull();
    expect(screen.queryByText('Nhãn điểm mẫu')).toBeNull();
  });
  it('giữ dấu mốc lời hẹn và đường về đảo khi bỏ nhật ký', () => {
    const s = summary('READY');
    s.enrolmentId = 'enrolled';
    s.story.promises = [{ label: 'Báo lại lúc 11:30', status: 'kept' }];
    summaryState.data = s;
    renderWithProviders(
      <Routes>
        <Route path="/play/:runId/summary" element={<SummaryPage />} />
      </Routes>,
      '/play/sample/summary',
    );
    expect(screen.getByText('Lời hẹn đã giữ')).toBeTruthy();
    expect(screen.getByText('1/1')).toBeTruthy();
    expect(screen.queryByText('Báo lại lúc 11:30')).toBeNull();
    expect(
      screen
        .getAllByRole('link', { name: /^Về đảo của cấp này$/ })
        .every((link) => link.getAttribute('href') === '/islands/enrolled'),
    ).toBe(true);
    expect(screen.queryByText(/Ca xem thử:/)).toBeNull();
  });
});

it('hiện kết quả checklist khi ca thật chưa quy ra điểm màn', () => {
  const s = summary('READY');
  s.grade.checklist = {
    subs: [{ sub: '4.2', name: 'Tìm nguyên nhân gốc', group: 4, level: 2 }],
    flags: [],
  };
  summaryState.data = s;
  renderWithProviders(
    <Routes>
      <Route path="/play/:runId/summary" element={<SummaryPage />} />
    </Routes>,
    '/play/sample/summary',
  );
  expect(screen.getByText('Tìm nguyên nhân gốc')).toBeTruthy();
  expect(screen.getByText('Thể hiện rõ (2.0/2)')).toBeTruthy();
  expect(screen.queryByRole('img', { name: /^Điểm màn:/ })).toBeNull();
});

it('allows retrying a failed summary without sending the player away', () => {
  summaryState.data = null;
  summaryState.refetch.mockClear();
  renderWithProviders(
    <Routes>
      <Route path="/play/:runId/summary" element={<SummaryPage />} />
    </Routes>,
    '/play/sample/summary',
  );
  expect(
    screen.getByRole('heading', { name: 'Chưa tải được tổng kết' }),
  ).toBeTruthy();
  expect(screen.getByText('Mất kết nối')).toBeTruthy();
  fireEvent.click(screen.getByRole('button', { name: 'Thử lại' }));
  expect(summaryState.refetch).toHaveBeenCalledTimes(1);
  expect(screen.getByLabelText('Đường dẫn').textContent).toBe(
    '/play/sample/summary',
  );
});

describe('Bố cục tổng kết', () => {
  function open(s: RunSummary, query = '') {
    summaryState.data = s;
    renderWithProviders(
      <Routes>
        <Route path="/play/:runId/summary" element={<SummaryPage />} />
      </Routes>,
      `/play/sample/summary${query}`,
    );
  }

  it('không đưa bảng chấm dự kiến và bằng chứng của bản mẫu vào kết quả', () => {
    open({
      ...summary('READY'),
      sampleChecklist: {
        seed: 'SWE_BACKEND.L3.m2',
        items: [
          {
            code: '4.2',
            name: 'Tìm nguyên nhân gốc',
            level: 2,
            evidence: ['A: “901 lần”'],
          },
        ],
      },
    });
    expect(screen.queryByText('Chấm dự kiến theo kịch bản')).toBeNull();
    expect(screen.queryByText('A: “901 lần”')).toBeNull();
  });

  it('mở kết quả lượt mẫu theo cùng bố cục với ca thường', () => {
    open(summary('READY'), '?autoplay=lan');
    expect(screen.getByRole('region', { name: 'Đánh giá' })).toBeTruthy();
    expect(screen.queryByRole('region', { name: 'Nhật ký ca' })).toBeNull();
  });
});

it.each([
  [100, 'Brilliant!'],
  [85, 'Excellent!'],
  [0, 'Keep practicing!'],
] as const)('hiện lời đánh giá tương ứng với %s điểm', (score, label) => {
  renderWithProviders(<ScoreMedal score={score} />);
  expect(
    screen.getByRole('img', { name: `Điểm màn: ${score} trên 100` }),
  ).toBeTruthy();
  expect(screen.getByText(label)).toBeTruthy();
});
