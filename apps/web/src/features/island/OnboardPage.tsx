import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type ComponentPropsWithoutRef,
  type ReactNode,
  type TouchEvent,
} from 'react';
import {
  Link,
  useNavigate,
  useParams,
  useSearchParams,
} from 'react-router-dom';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import {
  ArrowLeft,
  ArrowRight,
  BriefcaseBusiness,
  Building2,
  CalendarDays,
  CircleCheck,
  ClipboardList,
  Flag,
  GraduationCap,
  Info,
  UsersRound,
} from 'lucide-react';
import { Character, ToonButton, cn, toonButtonClasses } from '@datn/ui';
import { profile } from '@datn/game-core';
import { api } from '../../api';
import { errorText, keys, useIsland } from '../../api/hooks';
import type { IslandMap, OnboardSlide } from '../../api/types';
import {
  castCharacters,
  TOON_BACKDROPS,
  type ToonBackdropId,
} from '../../lib/toon';
import { NpcAvatar } from '../play/stage/Avatar';
import thaoBody from '../../assets/toon/npc/XX/body_company.png';
import thaoAvatar from '../../assets/toon/npc/XX/avatar.png';
import thaoFace from '../../assets/toon/npc/XX/face/binh_thuong.png';
import { SkillTiles } from './SkillTiles';

const STOPS = [
  { label: 'Công ty', icon: Building2, backdrop: 'street' },
  { label: 'Một ngày', icon: CalendarDays, backdrop: 'office' },
  { label: 'Đồng đội', icon: UsersRound, backdrop: 'cafe' },
  { label: 'Vai trò', icon: BriefcaseBusiness, backdrop: 'office' },
  { label: 'Quy định', icon: ClipboardList, backdrop: 'meeting' },
  { label: 'Trước khi bắt đầu', icon: Flag, backdrop: 'office' },
] satisfies Array<{
  label: string;
  icon: typeof Flag;
  backdrop: ToonBackdropId;
}>;

const TOUR_BACKDROPS = [...new Set(STOPS.map(({ backdrop }) => backdrop))];
export default function OnboardPage() {
  const { enrolmentId } = useParams();
  const island = useIsland(enrolmentId);
  const query = useQueryClient();
  const navigate = useNavigate();
  const back = enrolmentId ? `/islands/${enrolmentId}` : '/galaxy';
  const finish = useMutation({
    mutationFn: (id: string) => api.progress.markOnboardSeen(id),
    onSuccess: async (_, id) => {
      await query.invalidateQueries({ queryKey: keys.island(id) });
      void navigate(`/islands/${id}`, { replace: true });
    },
  });

  if (!enrolmentId) return <Notice title="Chưa chọn nơi làm" back={back} />;
  if (island.isError)
    return (
      <Notice
        title="Chưa mở được ngày đầu nhận việc"
        text={errorText(island.error)}
        back={back}
        retry={() => void island.refetch()}
      />
    );
  if (!island.data)
    return <Notice title="Đang mở ngày đầu nhận việc…" back={back} loading />;
  if (!island.data.onboard.slides.length)
    return <Notice title="Chưa có nội dung giới thiệu" back={back} />;

  return (
    <OnboardTour
      key={enrolmentId}
      data={island.data}
      back={back}
      saving={finish.isPending}
      error={finish.isError ? errorText(finish.error) : null}
      onFinish={() => finish.mutate(enrolmentId)}
    />
  );
}

function OnboardTour({
  data,
  back,
  saving,
  error,
  onFinish,
}: {
  data: IslandMap;
  back: string;
  saving: boolean;
  error: string | null;
  onFinish: () => void;
}) {
  const [params, setParams] = useSearchParams();
  const view = params.get('view');
  const { slides, hrOpen, hrClose } = data.onboard;
  const roleIndex = slides.findIndex(
    (slide) => slide.frame === 'Clarification',
  );
  const skills = data.level.outputKeywords;
  const skillsIndex = roleIndex >= 0 && skills.length ? roleIndex + 1 : -1;
  const chapters = slides.map(
    (
      slide,
      position,
    ): {
      slide: OnboardSlide | null;
      position: number;
      label: string;
      icon: typeof Flag;
      backdrop: ToonBackdropId;
    } => ({
      slide,
      position,
      label: STOPS[position]?.label ?? slide.title,
      icon: STOPS[position]?.icon ?? ClipboardList,
      backdrop: STOPS[position]?.backdrop ?? 'office',
    }),
  );
  if (skillsIndex >= 0)
    chapters.splice(skillsIndex, 0, {
      slide: null,
      position: roleIndex,
      label: 'Kỹ năng',
      icon: GraduationCap,
      backdrop: chapters[roleIndex].backdrop,
    });

  const [storyIndex, setStoryIndex] = useState(() =>
    view === 'skills' || view === 'role' ? Math.max(0, roleIndex) : 0,
  );
  const index =
    view === 'skills' && skillsIndex >= 0 ? skillsIndex : storyIndex;
  const heading = useRef<HTMLHeadingElement>(null);
  const initialRender = useRef(true);
  const touch = useRef<{ x: number; y: number } | null>(null);
  const { slide, backdrop: activeBackdrop, position } = chapters[index];
  const last = index === chapters.length - 1;
  const greeting = index === 0 ? hrOpen : '';
  const farewell = last ? hrClose : '';

  function change(next: number) {
    if (saving) return;
    const nextIndex = Math.min(chapters.length - 1, Math.max(0, next));
    if (nextIndex === index) return;
    if (nextIndex === skillsIndex) {
      const nextParams = new URLSearchParams(params);
      nextParams.set('view', 'skills');
      setParams(nextParams);
    } else {
      setStoryIndex(nextIndex);
      if (!view) return;
      const nextParams = new URLSearchParams(params);
      nextParams.delete('view');
      setParams(nextParams, { replace: true });
    }
  }

  useEffect(() => {
    if (initialRender.current) {
      initialRender.current = false;
      return;
    }
    heading.current?.focus();
  }, [index]);

  function swipe(event: TouchEvent) {
    const origin = touch.current;
    touch.current = null;
    const point = event.changedTouches[0];
    if (!origin || !point) return;
    const dx = point.clientX - origin.x;
    if (
      Math.abs(dx) > 50 &&
      Math.abs(dx) > Math.abs(point.clientY - origin.y)
    ) {
      change(index + (dx < 0 ? 1 : -1));
    }
  }

  return (
    <main
      className="theme-toon relative isolate flex h-dvh flex-col overflow-clip bg-toon-night-deep text-toon-paper"
      onKeyDown={(event) => {
        if (event.altKey || event.ctrlKey || event.metaKey) return;
        if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
          event.preventDefault();
          change(index + (event.key === 'ArrowRight' ? 1 : -1));
        }
      }}
    >
      <div
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-60 overflow-hidden lg:fixed lg:inset-0 lg:h-dvh"
        aria-hidden
      >
        {TOUR_BACKDROPS.map((backdrop) => (
          <img
            key={backdrop}
            src={TOON_BACKDROPS[backdrop]}
            alt=""
            fetchPriority={backdrop === STOPS[0].backdrop ? 'high' : 'low'}
            decoding="async"
            className={cn(
              'absolute inset-0 size-full object-cover transition-opacity duration-500 ease-in-out motion-reduce:transition-none',
              backdrop === activeBackdrop ? 'opacity-100' : 'opacity-0',
            )}
          />
        ))}
        <div className="absolute inset-0 bg-linear-to-b from-black/35 via-transparent to-toon-night-deep lg:bg-linear-to-r lg:from-toon-night-deep/85 lg:via-toon-night-deep/45 lg:to-toon-night-deep/15" />
      </div>
      <Link
        to={back}
        className={toonButtonClasses({
          variant: 'secondary',
          size: 'sm',
          className: 'absolute! top-4 left-4 z-20',
        })}
      >
        <ArrowLeft size={16} aria-hidden /> Về sảnh
      </Link>
      <div className="relative mx-auto grid min-h-0 w-full max-w-7xl flex-1 grid-rows-[2.25rem_minmax(0,1fr)_3.75rem] gap-y-3 px-4 py-4 sm:px-8 lg:px-10">
        <div className="pointer-events-none absolute right-5 bottom-24 hidden lg:block xl:right-12">
          <Character
            src={thaoBody}
            face={thaoFace}
            name="Chị Thảo"
            height="min(57dvh, 31rem)"
            flip
            motion="none"
          />
        </div>
        <div className="relative z-10 row-start-2 flex max-h-full w-full flex-col self-center lg:max-w-[60%] xl:max-w-[58%]">
          <p className="shrink-0 rounded-t-2xl bg-toon-mustard px-4 py-2 font-toon text-sm font-extrabold text-toon-ink sm:w-fit sm:px-5">
            Ngày đầu nhận việc
          </p>
          <OnboardCard
            step={index}
            footer={
              <>
                <ToonButton
                  variant="secondary"
                  disabled={index === 0 || saving}
                  onClick={() => change(index - 1)}
                  leftIcon={<ArrowLeft size={16} aria-hidden />}
                >
                  Trước
                </ToonButton>
                {last ? (
                  <ToonButton
                    loading={saving}
                    onClick={onFinish}
                    rightIcon={<ArrowRight size={17} aria-hidden />}
                  >
                    Về sảnh nhận ca
                  </ToonButton>
                ) : (
                  <ToonButton
                    onClick={() => change(index + 1)}
                    rightIcon={<ArrowRight size={17} aria-hidden />}
                  >
                    Tiếp tục
                  </ToonButton>
                )}
              </>
            }
            onTouchStart={(event) => {
              const point = event.touches[0];
              if (point) touch.current = { x: point.clientX, y: point.clientY };
            }}
            onTouchEnd={swipe}
            onTouchCancel={() => {
              touch.current = null;
            }}
          >
            <h1
              ref={heading}
              tabIndex={-1}
              className="font-toon text-2xl font-extrabold leading-tight focus:outline-none sm:text-4xl"
            >
              {slide?.title ?? 'Kỹ năng khi hoàn thành cấp'}
            </h1>

            {slide ? (
              <>
                {greeting && <HostLine text={greeting} />}
                <OnboardContent
                  slide={slide}
                  people={data.onboard.team}
                  level={data.level}
                  position={position}
                />
                {farewell && <HostLine text={farewell} />}
              </>
            ) : (
              <>
                <p className="mt-2 text-sm font-bold text-toon-ink-soft">
                  Cấp {data.level.levelNo} · {data.level.title}
                </p>
                <SkillTiles skills={skills} className="mt-4" />
              </>
            )}

            {error && (
              <p
                role="alert"
                className="mt-4 rounded-xl bg-toon-coral-light px-3 py-2 text-sm font-bold"
              >
                {error}
              </p>
            )}
          </OnboardCard>
        </div>

        <nav
          aria-label="Các phần giới thiệu"
          className="relative z-20 row-start-3 self-end overflow-x-auto rounded-2xl border border-white/25 bg-toon-night-deep p-1.5"
        >
          <ol className="flex min-w-max gap-1 sm:min-w-0 sm:gap-1.5">
            {chapters.map(({ slide: chapter, icon: Icon, label }, position) => {
              return (
                <li
                  key={position}
                  className={cn(
                    'flex',
                    chapter ? 'min-w-8 flex-1' : 'shrink-0 sm:flex-1',
                  )}
                >
                  <button
                    type="button"
                    aria-label={chapter?.title ?? label}
                    aria-current={position === index ? 'step' : undefined}
                    disabled={saving}
                    onClick={() => change(position)}
                    className={cn(
                      'flex min-h-11 w-full items-center justify-center gap-2 rounded-xl px-2 text-xs font-extrabold leading-tight focus-visible:outline-none focus-visible:shadow-toon-focus sm:px-3',
                      position === index
                        ? 'bg-toon-mustard text-toon-ink'
                        : 'text-toon-paper hover:bg-white/15',
                    )}
                  >
                    <Icon size={18} className="shrink-0" aria-hidden />
                    <span
                      className={
                        chapter ? 'hidden sm:block' : 'whitespace-nowrap'
                      }
                    >
                      {label}
                    </span>
                  </button>
                </li>
              );
            })}
          </ol>
        </nav>
      </div>
    </main>
  );
}

function OnboardCard({
  children,
  footer,
  step,
  ...handlers
}: ComponentPropsWithoutRef<'article'> & {
  footer: ReactNode;
  step: number;
}) {
  const scrollArea = useRef<HTMLDivElement>(null);
  const content = useRef<HTMLDivElement>(null);
  const [height, setHeight] = useState<number>();

  useLayoutEffect(() => {
    const element = content.current;
    if (!element) return;
    const measure = () => setHeight(element.getBoundingClientRect().height);
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(element, { box: 'border-box' });
    return () => observer.disconnect();
  }, []);

  useLayoutEffect(() => {
    if (scrollArea.current) scrollArea.current.scrollTop = 0;
  }, [step]);

  return (
    <article
      {...handlers}
      className="flex min-h-0 touch-pan-y flex-col rounded-b-3xl border-[3px] border-toon-ink bg-toon-paper text-toon-ink shadow-toon-lg sm:rounded-tr-3xl"
    >
      <div
        ref={scrollArea}
        tabIndex={0}
        role="region"
        aria-label="Nội dung ngày đầu nhận việc"
        className="min-h-0 overflow-y-auto overscroll-y-contain transition-[height] duration-300 ease-in-out motion-reduce:transition-none"
        style={{ height }}
      >
        <div
          ref={content}
          className="flow-root px-4 pt-4 pb-5 sm:px-6 sm:pt-6 lg:px-7 lg:pt-7"
        >
          {children}
        </div>
      </div>
      <footer className="mx-4 flex shrink-0 flex-wrap justify-between gap-2 border-t-2 border-toon-ink/15 py-4 sm:mx-6 sm:pb-6 lg:mx-7 lg:pb-7">
        {footer}
      </footer>
    </article>
  );
}

function HostLine({ text }: { text: string }) {
  return (
    <div className="mt-4 flex items-start gap-3 rounded-xl border border-toon-ink/25 bg-toon-mint/45 p-3 sm:p-4">
      <img
        src={thaoAvatar}
        alt=""
        className="size-11 shrink-0 rounded-full border-2 border-toon-ink object-cover"
      />
      <div>
        <p className="font-toon text-sm font-extrabold">
          Chị Thảo{' '}
          <span className="font-semibold text-toon-ink-soft">· Nhân sự</span>
        </p>
        <p className="mt-1 text-sm leading-relaxed">{text}</p>
      </div>
    </div>
  );
}

function OnboardContent({
  slide,
  people,
  level,
  position,
}: {
  slide: OnboardSlide;
  people: IslandMap['onboard']['team'];
  level: IslandMap['level'];
  position: number;
}) {
  if (slide.frame === 'Connection' && people?.cast.length) {
    const looks = castCharacters(people.cast, people.taskId);
    return (
      <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
        {people.cast.map((person) => {
          const look = looks.get(person.slot);
          return (
            <li
              key={person.slot}
              className="flex items-center gap-3 rounded-xl border border-toon-ink/25 bg-toon-cream p-3"
            >
              {look && <NpcAvatar look={look} size={48} />}
              <div className="min-w-0">
                <p className="font-toon font-extrabold first-letter:uppercase">
                  {person.name}
                </p>
                <p className="mt-0.5 text-sm leading-snug">
                  {person.description ?? person.relation}
                </p>
              </div>
            </li>
          );
        })}
      </ul>
    );
  }

  if (slide.frame === 'Clarification') {
    const title = slide.lines[0] || level.title;
    const scope = slide.lines[1] || level.coreOutput;
    return (
      <div className="mt-4 space-y-4">
        <div className="rounded-xl border-l-4 border-toon-mustard bg-toon-cream px-4 py-3">
          <p className="font-toon text-lg font-extrabold">{title}</p>
          {scope && (
            <p className="mt-1.5 text-sm leading-relaxed sm:text-base">
              {scope}
            </p>
          )}
        </div>
        {level.focus.length > 0 && (
          <section>
            <h2 className="text-sm font-extrabold">Trọng tâm của cấp</h2>
            <ul className="mt-2 flex flex-wrap gap-2">
              {level.focus.map((id) => (
                <li
                  key={id}
                  className="rounded-full border border-toon-ink/25 bg-toon-sky/55 px-3 py-1 text-xs font-bold sm:text-sm"
                >
                  {profile.softSkillGroup(id).short}
                </li>
              ))}
            </ul>
          </section>
        )}
      </div>
    );
  }

  if (slide.frame === 'Xem trước công việc') {
    const isLast = position >= STOPS.length - 1;
    return (
      <ul
        className={cn(
          'mt-4 grid gap-2',
          !isLast &&
            'sm:grid-cols-2 sm:[&>li:last-child:nth-child(odd)]:col-span-2',
        )}
      >
        {slide.lines.map((line, index) => (
          <li
            key={index}
            className={cn(
              'flex items-start gap-2.5 rounded-xl px-3 py-2.5 text-sm font-semibold leading-relaxed',
              isLast
                ? 'bg-toon-cream'
                : 'border border-toon-ink/20 bg-toon-sky/35',
            )}
          >
            {isLast ? (
              <Info
                aria-hidden
                size={17}
                className="mt-0.5 shrink-0 text-toon-ink-soft"
              />
            ) : (
              <CircleCheck
                aria-hidden
                size={17}
                className="mt-0.5 shrink-0 text-toon-ink-soft"
              />
            )}
            {line}
          </li>
        ))}
      </ul>
    );
  }

  if (slide.frame === 'Compliance') {
    return (
      <ol className="mt-4 grid gap-2.5">
        {slide.lines.map((line, index) => (
          <li
            key={index}
            className="flex items-baseline gap-3 rounded-xl border border-toon-ink/25 bg-toon-cream p-3 text-sm leading-relaxed sm:text-base"
          >
            <span
              aria-hidden
              className="grid size-6 shrink-0 place-items-center rounded-md bg-toon-mustard font-toon text-xs font-extrabold tabular-nums"
            >
              {index + 1}
            </span>
            {line}
          </li>
        ))}
      </ol>
    );
  }

  return (
    <div className="mt-4 space-y-2 rounded-xl bg-toon-cream px-4 py-3">
      {slide.lines.map((line, index) => (
        <p key={index} className="text-sm leading-relaxed sm:text-base">
          {line}
        </p>
      ))}
    </div>
  );
}

function Notice({
  title,
  text,
  back,
  retry,
  loading,
}: {
  title: string;
  text?: string;
  back: string;
  retry?: () => void;
  loading?: boolean;
}) {
  return (
    <main className="theme-toon grid min-h-dvh place-items-center bg-toon-night-deep px-4">
      <div
        role={loading ? 'status' : undefined}
        className="toon-card w-full max-w-md p-6"
      >
        <h1 className="font-toon text-2xl font-extrabold">{title}</h1>
        {text && <p className="mt-2 text-sm text-toon-ink-soft">{text}</p>}
        {!loading && (
          <div className="mt-5 flex flex-wrap gap-2">
            <Link
              to={back}
              className={toonButtonClasses({ variant: 'secondary' })}
            >
              Quay lại
            </Link>
            {retry && <ToonButton onClick={retry}>Thử lại</ToonButton>}
          </div>
        )}
      </div>
    </main>
  );
}
