/**
 * Tổng kết một ca: điểm màn 0–100 và kết cục, ba phần nhận xét riêng
 * (FR-07), điểm cộng trừ từng nhóm soft skill gồm phần chòm sao, khoảnh
 * khắc lên bậc (khối D) và keyword nhận được.
 */
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  Lightbulb,
  MessageSquareQuote,
  Sparkles,
  Target,
} from 'lucide-react';
import { profile } from '@datn/game-core';
import { useEffect, useRef, type HTMLAttributes, type ReactNode } from 'react';
import {
  Character,
  SceneBackdrop,
  ToonBadge,
  ToonButton,
  ToonPanel,
  cn,
  toonButtonClasses,
  ENDING_TONES,
} from '@datn/ui';
import { errorText, useMe, useRun, useRunSummary } from '../../api/hooks';
import { sourceOf } from '../../api';
import { shiftDisplayTitle } from '../../lib/presentation';
import { castCharacters, characterFace, TOON_BACKDROPS } from '../../lib/toon';
import type { RunSummary, SoftSkillDelta } from '../../api/types';
import { ScoreMedal } from './ScoreMedal';

export default function SummaryPage() {
  const { runId = '' } = useParams();
  const summary = useRunSummary(runId);
  const me = useMe();
  const run = useRun(runId);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const focusedRun = useRef<string | null>(null);
  const ready = Boolean(summary.data);
  useEffect(() => {
    if (!ready || focusedRun.current === runId || !titleRef.current) return;
    titleRef.current.focus({ preventScroll: true });
    window.scrollTo(0, 0);
    focusedRun.current = runId;
  }, [ready, runId]);

  if (summary.isLoading)
    return <SummaryNotice loading title="Đang tổng kết ca làm…" />;
  if (!summary.data)
    return (
      <SummaryNotice
        title="Chưa tải được tổng kết"
        text={errorText(summary.error)}
        retry={() => void summary.refetch()}
        retrying={summary.isFetching}
      />
    );
  const s = summary.data;
  const closing = s.story.epilogue ?? [];
  const finalBeat = closing[closing.length - 1];
  const sign = profile.zodiacOf(me.data?.dateOfBirth);
  const back = s.enrolmentId
    ? `/islands/${s.enrolmentId}`
    : s.occupationCode
      ? `/occupations/${s.occupationCode}`
      : '/galaxy';
  const backLabel = s.enrolmentId
    ? 'Về đảo của cấp này'
    : s.occupationCode
      ? 'Về hồ sơ nghề'
      : 'Về bản đồ ngân hà';
  const host = finalBeat
    ? run.data?.cast.find((member) => member.name === finalBeat.speaker)
    : run.data?.cast[0];
  const hostLook = host
    ? castCharacters(run.data?.cast ?? [], run.data?.taskId).get(host.slot)
    : undefined;
  // Ca xem thử không cộng vào hồ sơ nên không báo "lên bậc".
  const tierUps = s.enrolmentId
    ? s.grade.softSkills.filter((d) => d.tierAfter > d.tierBefore)
    : [];

  return (
    <div className="theme-toon min-h-dvh bg-toon-cream text-toon-ink">
      <section
        className="relative isolate overflow-hidden border-b-[3px] border-toon-ink bg-toon-night-deep text-white"
        aria-labelledby="ket-man-title"
      >
        <div
          aria-hidden
          className="absolute inset-0 -z-10 bg-cover bg-[center_55%]"
          style={{
            backgroundImage: `linear-gradient(90deg, rgba(15, 20, 32, .96) 0%, rgba(15, 20, 32, .86) 42%, rgba(15, 20, 32, .36) 100%), url(${TOON_BACKDROPS.office})`,
          }}
        />
        <div className="relative mx-auto max-w-6xl px-4 pt-4 pb-7 sm:px-7 sm:pt-6 sm:pb-10">
          <Link
            to={back}
            className={toonButtonClasses({ variant: 'secondary', size: 'sm' })}
          >
            <ArrowLeft size={16} aria-hidden /> {backLabel}
          </Link>

          <div
            className={cn('relative mt-7', host && hostLook && 'md:pr-[32%]')}
          >
            <p className="mb-2 w-fit rounded-md bg-toon-mustard px-2.5 py-1 font-toon text-xs font-extrabold text-toon-ink">
              Khép ca · <time>{s.story.endedAt}</time>
            </p>
            <h1
              id="ket-man-title"
              ref={titleRef}
              tabIndex={-1}
              className="max-w-3xl font-toon text-3xl leading-tight font-extrabold focus:outline-none sm:text-5xl"
            >
              {run.data ? shiftDisplayTitle(run.data.taskId, s.title) : s.title}
            </h1>

            {finalBeat && (
              <section
                aria-label="Đoạn kết"
                className="mt-5 max-w-[42rem] rounded-2xl rounded-tl-sm border-[3px] border-toon-ink bg-toon-paper px-4 py-4 text-toon-ink shadow-toon sm:mt-6 sm:px-6"
              >
                {finalBeat.speaker && (
                  <p className="mb-1 font-toon text-sm font-extrabold first-letter:uppercase">
                    {finalBeat.speaker}
                  </p>
                )}
                <p className="whitespace-pre-wrap text-lg leading-relaxed font-semibold [overflow-wrap:anywhere] sm:text-xl">
                  {finalBeat.text}
                </p>
                {closing.length > 1 && (
                  <section
                    aria-labelledby="ca-updates"
                    className="mt-3 border-t border-toon-ink/20 pt-2"
                  >
                    <h2
                      id="ca-updates"
                      className="font-toon text-sm font-extrabold"
                    >
                      Cập nhật trước đó
                    </h2>
                    <ol className="mt-2 space-y-2 text-sm">
                      {closing.slice(0, -1).map((line, index) => (
                        <li
                          key={index}
                          className="border-l-2 border-toon-sand pl-3"
                        >
                          {line.speaker && (
                            <p className="font-bold first-letter:uppercase">
                              {line.speaker}
                            </p>
                          )}
                          <p className="whitespace-pre-wrap text-toon-ink-soft">
                            {line.text}
                          </p>
                        </li>
                      ))}
                    </ol>
                  </section>
                )}
              </section>
            )}
          </div>
          {host && hostLook && (
            <aside
              aria-label="Đồng nghiệp cuối ca"
              className="pointer-events-none absolute right-6 bottom-0 hidden h-[85%] w-[27%] items-end justify-center md:flex"
            >
              <Character
                src={hostLook.src}
                face={characterFace(hostLook)}
                name={host.name}
                height="100%"
                flip={hostLook.facing === 'left'}
                motion="none"
              />
            </aside>
          )}
        </div>
      </section>

      <main className="mx-auto max-w-6xl px-4 py-5 sm:px-6 sm:py-7">
        <dl
          aria-label="Dấu mốc của bạn"
          className="grid grid-cols-2 gap-3 rounded-2xl border-2 border-toon-ink bg-toon-sky px-4 py-3 shadow-toon-sm sm:grid-cols-4 sm:px-6"
        >
          <SummaryMetric
            label="Lượt đã dùng"
            value={s.story.pointsUsed + '/' + s.story.budget}
          />
          <SummaryMetric
            label="Dữ kiện đã tìm"
            value={s.story.facts.found.length}
          />
          {s.story.promises.length > 0 && (
            <SummaryMetric
              label="Lời hẹn đã giữ"
              value={
                s.story.promises.filter((promise) => promise.status === 'kept')
                  .length +
                '/' +
                s.story.promises.length
              }
            />
          )}
          <SummaryMetric label="Gợi ý đã dùng" value={s.story.hintsUsed} />
        </dl>

        <section
          id="danh-gia"
          aria-label="Đánh giá"
          className="mt-6 scroll-mt-4"
        >
          <h2 className="mb-3 font-toon text-2xl font-extrabold">
            Đánh giá lượt chơi
          </h2>
          <GradeBlock s={s} />
        </section>

        {(tierUps.length > 0 ||
          (s.grade.status === 'READY' && s.grade.softSkills.length > 0) ||
          s.grade.keywordsGained.length > 0) && (
          <Panel aria-labelledby="ca-skills" className="mt-5">
            <h2 id="ca-skills" className="font-toon text-xl font-extrabold">
              Kỹ năng
            </h2>
            {tierUps.length > 0 && (
              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                {tierUps.map((d) => (
                  <div
                    key={d.id}
                    className="flex animate-toon-pop items-center gap-4 rounded-2xl border-[3px] border-toon-ink bg-toon-mint p-4 shadow-toon-sm"
                  >
                    <span className="grid size-14 shrink-0 place-items-center rounded-full border-[3px] border-toon-ink bg-toon-mustard font-toon text-2xl font-extrabold text-toon-ink">
                      {d.tierAfter}
                    </span>
                    <p className="text-sm">
                      <span className="block font-toon text-lg font-extrabold text-toon-ink">
                        Lên bậc!
                      </span>
                      <b className="text-toon-ink">
                        {profile.softSkillGroup(d.id).name}
                      </b>{' '}
                      lên bậc {d.tierAfter}
                    </p>
                  </div>
                ))}
              </div>
            )}

            {s.grade.status === 'READY' && s.grade.softSkills.length > 0 && (
              <section className="mt-4">
                <PanelHeader
                  title="Điểm cộng trừ trong ca này"
                  level={3}
                  description={
                    sign
                      ? `Nhóm có ★ được chòm sao ${sign.name} cộng thêm điểm.`
                      : undefined
                  }
                />
                <ul
                  aria-label="Chú giải thanh điểm"
                  className="flex flex-wrap gap-x-4 gap-y-2 rounded-xl bg-toon-cream px-3 py-2.5 text-xs font-bold"
                >
                  {SKILL_POINT_SEGMENTS.map(({ label, style }) => (
                    <li key={label} className="flex items-center gap-1.5">
                      <span
                        aria-hidden
                        className={cn(
                          'h-3 w-5 rounded-sm border border-toon-ink/25',
                          style,
                        )}
                      />
                      {label}
                    </li>
                  ))}
                </ul>
                <ul className="divide-y-2 divide-dashed divide-toon-ink/20">
                  {s.grade.softSkills.map((d) => (
                    <DeltaRow
                      key={d.id}
                      d={d}
                      starred={Boolean(sign?.buffs.includes(d.id))}
                    />
                  ))}
                </ul>
              </section>
            )}

            {s.grade.keywordsGained.length > 0 && (
              <section className="mt-5 border-t border-toon-ink/20 pt-4">
                <PanelHeader title="Kỹ năng nghề bạn nhận được" level={3} />
                <ul className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
                  {s.grade.keywordsGained.map((k) => (
                    <li
                      key={k.id}
                      className="flex min-w-0 items-start gap-3 rounded-2xl border-[3px] border-toon-ink bg-toon-sky p-3 shadow-toon-sm"
                    >
                      <span
                        aria-hidden
                        className="grid size-10 shrink-0 place-items-center rounded-full border-[3px] border-toon-ink bg-toon-mustard font-toon text-xl font-extrabold"
                      >
                        {k.level}
                      </span>
                      <span className="min-w-0 text-sm">
                        <span className="block font-toon text-base font-extrabold leading-tight">
                          {k.name}
                        </span>
                        <span className="mt-1 block text-xs font-bold text-toon-ink-soft">
                          {
                            ['', 'Làm quen', 'Thành thạo', 'Chuyên sâu'][
                              k.level
                            ]
                          }
                        </span>
                      </span>
                    </li>
                  ))}
                </ul>
              </section>
            )}
          </Panel>
        )}
        <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
          <Link to={back} className={toonButtonClasses({ size: 'lg' })}>
            {backLabel}
          </Link>
          {s.occupationCode && (
            <Link
              to={`/occupations/${s.occupationCode}/levels`}
              className={toonButtonClasses({
                variant: 'secondary',
                size: 'lg',
              })}
            >
              Xem lộ trình nghề
            </Link>
          )}
        </div>
      </main>
    </div>
  );
}

function SummaryMetric({
  label,
  value,
}: {
  label: string;
  value: string | number;
}) {
  return (
    <div>
      <dt className="text-xs font-bold">{label}</dt>
      <dd className="font-toon text-xl font-extrabold tabular-nums">{value}</dd>
    </div>
  );
}

const LEVEL_TEXT = ['Chưa thể hiện', 'Có thể hiện', 'Thể hiện rõ'] as const;

/** Mức trung bình 0–2 của một kỹ năng trong ca, làm tròn tới nấc gần nhất. */
function levelText(level: number | null): string {
  if (level === null) return 'Không xét trong ca này';
  return LEVEL_TEXT[Math.min(2, Math.max(0, Math.round(level)))];
}

/** Kết quả AI-5 theo checklist: mức từng kỹ năng và cờ hành vi, chưa quy ra điểm. */
function ChecklistBlock({ s }: { s: RunSummary }) {
  const checklist = s.grade.checklist;
  if (!checklist) return null;
  return (
    <Panel className="mt-8">
      <PanelHeader
        eyebrow="Kỹ năng mềm"
        title="Bạn đã thể hiện thế nào trong ca này"
        description="Ba giám khảo AI đọc lời bạn nói và việc bạn làm, rồi trả lời các câu có/không. Chưa quy ra điểm."
      />
      <ul className="divide-y-2 divide-dashed divide-toon-ink/20">
        {checklist.subs.map((sub) => (
          <li
            key={sub.sub}
            className="flex items-center justify-between gap-3 py-2 text-sm"
          >
            <span className="font-bold text-toon-ink">{sub.name}</span>
            <span className="shrink-0 font-semibold text-toon-ink-soft">
              {levelText(sub.level)}
              {sub.level !== null && ` (${sub.level.toFixed(1)}/2)`}
            </span>
          </li>
        ))}
      </ul>
      {checklist.flags.length > 0 && (
        <div className="mt-4 rounded-2xl border-[3px] border-toon-ink bg-toon-coral-light p-3 text-sm">
          <p className="font-toon text-base font-extrabold">Cần để ý</p>
          <ul className="mt-1 list-disc space-y-1 pl-5 font-semibold">
            {checklist.flags.map((f, i) => (
              <li key={`${f.code}-${i}`}>
                {f.name}
                {f.quote && <q className="ml-1 italic">{f.quote}</q>}
              </li>
            ))}
          </ul>
        </div>
      )}
      <p className="mt-3 flex items-start gap-2 text-xs font-semibold text-toon-ink-soft">
        <Sparkles size={20} className="shrink-0" aria-hidden />
        Nội dung đánh giá này do AI tạo.
      </p>
    </Panel>
  );
}

function GradeBlock({ s }: { s: RunSummary }) {
  const g = s.grade;
  if (g.status === 'PENDING')
    return (
      <Panel aria-busy="true">
        <div
          role="status"
          className="flex flex-col items-center gap-4 py-4 text-center sm:flex-row sm:text-left"
        >
          <span
            aria-hidden
            className="grid size-20 shrink-0 place-items-center rounded-full border-[4px] border-toon-ink bg-toon-sand font-toon text-4xl font-extrabold"
          >
            …
          </span>
          <div>
            <p className="font-toon text-xl font-extrabold">
              Ba giám khảo AI đang đọc câu trả lời của bạn
            </p>
            <p className="mt-2 text-sm font-semibold text-toon-ink-soft">
              Điểm và phản hồi sẽ hiện ở đây khi chấm xong.
            </p>
          </div>
        </div>
      </Panel>
    );
  if (g.status === 'NOT_AVAILABLE')
    return (
      <Panel>
        <PanelHeader title="Ca này chưa có điểm" />
      </Panel>
    );
  if (g.checklist && g.score === null) return <ChecklistBlock s={s} />;
  const legacyEnding = s.story.epilogue?.length ? null : g.ending;
  const ending = legacyEnding ? ENDING_TONES[legacyEnding.type] : null;
  const hasDetails = Boolean(legacyEnding || g.feedback);
  const aiEvaluated = sourceOf('play') !== 'demo';
  const stamp =
    legacyEnding?.type === 'BAD'
      ? 'bg-toon-coral-light'
      : legacyEnding?.type === 'SECRET'
        ? 'bg-toon-lilac'
        : legacyEnding?.type === 'PARTIAL'
          ? 'bg-toon-mustard'
          : 'bg-toon-mint';
  return (
    <Panel
      aria-label="Kết quả ca làm"
      className={cn(
        hasDetails &&
          'md:grid md:grid-cols-[minmax(0,12rem)_minmax(0,1fr)] md:gap-x-6',
      )}
    >
      <ScoreMedal score={g.score} />
      {hasDetails && (
        <div className="mt-5 min-w-0 border-t-2 border-toon-ink/20 pt-4 md:mt-0 md:border-t-0 md:border-l-2 md:pt-0 md:pl-6">
          {legacyEnding && (
            <div>
              {ending && (
                <span
                  className={cn(
                    'mb-2 inline-block rounded-xl border-[3px] border-toon-ink px-2 py-0.5 font-toon text-sm font-extrabold shadow-toon-sm',
                    stamp,
                  )}
                >
                  {ending.name}
                </span>
              )}
              <h2 className="font-toon text-2xl font-extrabold leading-tight sm:text-3xl">
                {legacyEnding.title}
              </h2>
              {legacyEnding.text.trim() && (
                <p className="mt-2 max-w-prose whitespace-pre-wrap text-sm leading-relaxed font-semibold text-toon-ink-soft [overflow-wrap:anywhere]">
                  {legacyEnding.text}
                </p>
              )}
            </div>
          )}
          {g.feedback && (
            <section
              aria-labelledby="ca-feedback"
              className={
                legacyEnding
                  ? 'mt-4 border-t border-toon-ink/15 pt-4'
                  : undefined
              }
            >
              <h2 id="ca-feedback" className="font-toon text-xl font-extrabold">
                Phản hồi cuối ca
              </h2>
              <div className="mt-2 divide-y divide-toon-ink/15">
                <FeedbackCard
                  icon={<Target size={20} />}
                  title="Kết quả"
                  text={g.feedback.result}
                  tone="bg-toon-sky"
                />
                <FeedbackCard
                  icon={<MessageSquareQuote size={20} />}
                  title="Nhận xét"
                  text={g.feedback.comment}
                  tone="bg-toon-mint"
                />
                <FeedbackCard
                  icon={<Lightbulb size={20} />}
                  title="Hướng cải thiện"
                  text={g.feedback.improve}
                  tone="bg-toon-mustard"
                />
              </div>
            </section>
          )}
        </div>
      )}
      {aiEvaluated && (
        <p className="mt-4 flex items-center gap-2 text-xs font-bold text-toon-ink-soft md:col-span-full">
          <Sparkles size={18} className="shrink-0" aria-hidden />
          Nội dung hoặc đánh giá này do AI tạo.
        </p>
      )}
    </Panel>
  );
}

function FeedbackCard({
  icon,
  title,
  text,
  tone,
}: {
  icon: ReactNode;
  title: string;
  text: string;
  tone: string;
}) {
  return (
    <article
      className={cn('grid min-w-0 grid-cols-[auto_minmax(0,1fr)] gap-3 py-3')}
    >
      <span
        aria-hidden
        className={cn(
          'grid size-9 place-items-center rounded-xl border-2 border-toon-ink',
          tone,
        )}
      >
        {icon}
      </span>
      <div className="min-w-0">
        <h3 className="font-toon text-base font-extrabold leading-tight">
          {title}
        </h3>
        <p className="mt-1 whitespace-pre-wrap text-sm font-semibold leading-relaxed text-toon-ink-soft [overflow-wrap:anywhere]">
          {text}
        </p>
      </div>
    </article>
  );
}

const SKILL_POINT_SEGMENTS = [
  { label: 'Điểm đầu ca', style: 'bg-toon-sky-deep' },
  {
    label: 'Điểm năng lực',
    style:
      'bg-toon-mint [background-image:repeating-linear-gradient(135deg,transparent_0_4px,var(--color-toon-mint-deep)_4px_5px,transparent_5px_8px)]',
  },
  {
    label: 'Thưởng chòm sao',
    style:
      'bg-toon-mustard [background-image:radial-gradient(circle,var(--color-toon-ink)_1px,transparent_1.25px)] [background-size:5px_5px]',
  },
] as const;

const skillPoints = new Intl.NumberFormat('vi-VN');
const signedPoints = new Intl.NumberFormat('vi-VN', {
  signDisplay: 'exceptZero',
});

function DeltaRow({ d, starred }: { d: SoftSkillDelta; starred: boolean }) {
  const group = profile.softSkillGroup(d.id);
  const prog = profile.tierProgress(d.pointsAfter, d.tierAfter);
  const up = d.delta >= 0;
  const before = d.pointsAfter - d.delta;
  const ability = d.delta - d.zodiacBonus;
  const pointValues = [before, ability, d.zodiacBonus];
  const widths = [
    Math.max(0, Math.min(before, before + ability)),
    Math.max(0, ability),
    d.zodiacBonus,
  ];
  const lost = Math.max(0, before - d.pointsAfter);
  const max = profile.SOFT_SKILL_MAX;
  const total = `${skillPoints.format(d.pointsAfter)} / ${skillPoints.format(max)} · Bậc ${prog.tier}`;
  const breakdown = SKILL_POINT_SEGMENTS.map(
    ({ label }, index) =>
      `${label} ${index === 0 ? skillPoints.format(pointValues[index]) : signedPoints.format(pointValues[index])}`,
  );
  return (
    <li className="py-4">
      <div className="mb-2 flex flex-wrap items-start gap-2">
        <span className="min-w-0 flex-1 font-toon text-base font-extrabold">
          {group.name}{' '}
          {starred && <span title="Được chòm sao cộng thêm">★</span>}
        </span>
        <ToonBadge tone={up ? 'mint' : 'coral'}>
          {signedPoints.format(d.delta)}
        </ToonBadge>
      </div>
      <div
        role="progressbar"
        aria-label={`Tiến độ bậc ${prog.tier} · ${group.name}`}
        aria-valuemin={0}
        aria-valuenow={d.pointsAfter}
        aria-valuemax={max}
        aria-valuetext={`${total}. ${breakdown.join(', ')}.`}
        className="flex h-5 overflow-hidden rounded-full border-[3px] border-toon-ink bg-toon-sand"
      >
        {SKILL_POINT_SEGMENTS.map(({ label, style }, index) => (
          <span
            key={label}
            aria-hidden
            className={cn('h-full shrink-0', style)}
            style={{ width: `${(widths[index] / max) * 100}%` }}
          />
        ))}
        {lost > 0 && (
          <span
            aria-hidden
            className="h-full shrink-0 bg-toon-coral-light"
            style={{ width: `${(lost / max) * 100}%` }}
          />
        )}
      </div>
      <div className="mt-2 flex flex-wrap justify-between gap-x-4 gap-y-1 text-xs font-bold tabular-nums text-toon-ink-soft">
        <p>
          {total}
          {prog.nextAt
            ? ` · Bậc ${prog.tier + 1} ở ${skillPoints.format(prog.nextAt)}`
            : ''}
        </p>
        <p>{breakdown.join(' · ')}</p>
      </div>
    </li>
  );
}

function Panel({ children, className, ...rest }: HTMLAttributes<HTMLElement>) {
  return (
    <section
      {...rest}
      className={cn(
        'min-w-0 rounded-2xl border-[3px] border-toon-ink bg-toon-paper p-4 shadow-toon-sm sm:p-5',
        className,
      )}
    >
      {children}
    </section>
  );
}
function PanelHeader({
  eyebrow,
  title,
  description,
  level = 2,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  level?: 2 | 3;
}) {
  const Heading = level === 3 ? 'h3' : 'h2';
  return (
    <header className="mb-4">
      {eyebrow && (
        <p className="mb-1 text-xs font-extrabold uppercase tracking-widest text-toon-ink-soft">
          {eyebrow}
        </p>
      )}
      <Heading className="font-toon text-xl font-extrabold leading-tight">
        {title}
      </Heading>
      {description && (
        <p className="mt-2 text-sm font-semibold leading-relaxed text-toon-ink-soft">
          {description}
        </p>
      )}
    </header>
  );
}
function SummaryNotice({
  title,
  text,
  loading = false,
  retry,
  retrying = false,
}: {
  title: string;
  text?: string;
  loading?: boolean;
  retry?: () => void;
  retrying?: boolean;
}) {
  return (
    <SceneBackdrop
      src={TOON_BACKDROPS.office}
      dim={0.95}
      className="theme-toon grid min-h-dvh place-items-center p-4"
    >
      <ToonPanel className="w-full max-w-md" bodyClassName="p-6 text-center">
        <div role={loading ? 'status' : undefined}>
          <h1 className="font-toon text-2xl font-extrabold">{title}</h1>
          {text && (
            <p className="mt-3 text-sm font-semibold text-toon-ink-soft">
              {text}
            </p>
          )}
          {!loading && retry && (
            <ToonButton
              className="mt-5 mr-3"
              loading={retrying}
              onClick={retry}
            >
              Thử lại
            </ToonButton>
          )}
          {!loading && (
            <Link
              to="/galaxy"
              className={toonButtonClasses({
                variant: 'secondary',
                className: 'mt-5',
              })}
            >
              Về bản đồ
            </Link>
          )}
        </div>
      </ToonPanel>
    </SceneBackdrop>
  );
}
