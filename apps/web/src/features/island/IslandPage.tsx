import { useState, type ReactNode } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Play } from 'lucide-react';
import { ToonButton, toonButtonClasses } from '@datn/ui';
import { errorText, useIsland, useStartRun } from '../../api/hooks';
import type { IslandMap } from '../../api/types';
import { shiftDisplayTitle } from '../../lib/presentation';
import { TOON_BACKDROPS } from '../../lib/toon';
import { MissionLaunch } from '../play/MissionLaunch';
import { WorkDossier } from './WorkDossier';

const STATUS = {
  NEW: 'Chưa chơi',
  IN_PROGRESS: 'Đang chơi',
  DONE: 'Đã hoàn thành',
} as const;

export default function IslandPage() {
  const { enrolmentId } = useParams();
  const island = useIsland(enrolmentId);

  if (island.isError)
    return (
      <Notice title="Chưa mở được sảnh" text={errorText(island.error)}>
        <ToonButton onClick={() => void island.refetch()}>Thử lại</ToonButton>
        <Link
          to="/galaxy"
          className={toonButtonClasses({ variant: 'secondary' })}
        >
          Về bản đồ
        </Link>
      </Notice>
    );
  if (!enrolmentId) return <Notice title="Chưa chọn nơi làm" />;
  if (!island.data) return <Notice title="Đang mở sảnh…" loading />;

  return (
    <IslandLobby
      key={enrolmentId}
      data={island.data}
      enrolmentId={enrolmentId}
    />
  );
}

function IslandLobby({
  data,
  enrolmentId,
}: {
  data: IslandMap;
  enrolmentId: string;
}) {
  const start = useStartRun();
  const navigate = useNavigate();
  const [selectedId, setSelectedId] = useState<string>();
  const [dossierOpen, setDossierOpen] = useState(false);
  const quests = data.mainQuests;
  const selected =
    quests.find((quest) => quest.taskId === selectedId) ??
    quests.find((quest) => quest.status === 'IN_PROGRESS') ??
    quests.find((quest) => quest.status === 'NEW') ??
    quests[0];
  const levels = `/occupations/${data.occupationCode}/levels?level=${data.level.levelNo}`;
  const onboard = `/islands/${enrolmentId}/onboard`;
  const playLabel = selected?.status === 'DONE' ? 'Chơi lại' : 'Vào màn chơi';

  return (
    <main className="theme-toon bg-toon-paper text-toon-ink">
      <div className="relative isolate flex min-h-dvh flex-col bg-toon-night-deep text-white">
        <div
          aria-hidden
          className="absolute inset-x-0 top-0 -z-10 h-56 bg-cover bg-[center_42%] md:inset-0 md:h-full md:bg-[center_50%]"
          style={{ backgroundImage: `url(${TOON_BACKDROPS.street})` }}
        />
        <div
          aria-hidden
          className="absolute inset-x-0 top-0 -z-10 h-56 bg-linear-to-b from-black/25 via-transparent to-toon-night-deep md:inset-0 md:h-full md:bg-[linear-gradient(90deg,#0c1834_0%,#0c1834eb_24%,#0c1834e0_58%,#0c183465_100%),linear-gradient(0deg,#0c1834_0%,transparent_39%)] lg:bg-[linear-gradient(90deg,#0c1834_0%,#0c1834eb_24%,#0c1834c9_48%,#0c183415_80%),linear-gradient(0deg,#0c1834_0%,transparent_39%)]"
        />

        <div className="flex w-full flex-1 flex-col px-5 pt-4 sm:px-8 md:px-12 md:pt-7 md:pb-8 lg:px-20">
          <div className="flex min-h-10 items-start justify-end">
            <Link
              to={levels}
              className={toonButtonClasses({
                variant: 'secondary',
                size: 'sm',
                className: 'absolute! top-4 left-4 z-10',
              })}
            >
              <ArrowLeft size={16} aria-hidden /> Về lộ trình
            </Link>
            {quests.length > 1 && data.progress.total > 0 && (
              <p className="mt-1 rounded-full bg-toon-night-deep/85 px-3 py-1 text-xs font-extrabold">
                {data.progress.done}/{data.progress.total} ca hoàn thành
              </p>
            )}
          </div>

          <section
            aria-label="Ca đang chọn"
            className="mt-24 flex flex-1 flex-col md:mt-8 md:justify-center"
          >
            <div className="flex flex-1 flex-col justify-center py-4 md:flex-none md:py-0">
              <p className="mb-2 flex items-center gap-2 text-sm font-extrabold text-toon-mustard">
                <span>{data.company.name}</span>
                <span aria-hidden>·</span>
                <span className="shrink-0">Cấp {data.level.levelNo}</span>
              </p>
              {selected ? (
                <MissionLaunch
                  title={shiftDisplayTitle(selected.taskId, selected.title)}
                  situation={selected.situation}
                  goal={selected.goal}
                >
                  {start.isError &&
                    start.variables?.taskId === selected.taskId && (
                      <p
                        role="alert"
                        className="mt-3 font-bold text-toon-coral-light"
                      >
                        {errorText(start.error)}
                      </p>
                    )}
                </MissionLaunch>
              ) : (
                <>
                  <h1 className="font-toon text-3xl font-extrabold md:text-5xl">
                    {data.level.title}
                  </h1>
                  <p className="mt-3 max-w-prose text-toon-paper">
                    Cấp này chưa có ca làm để bắt đầu.
                  </p>
                </>
              )}

              {!data.onboard.seen && (
                <Link
                  to={onboard}
                  className="mt-2 w-fit rounded text-sm font-bold text-toon-paper underline underline-offset-4 focus-visible:shadow-toon-focus"
                >
                  Ngày đầu nhận việc
                </Link>
              )}
            </div>
            <div className="sticky bottom-0 z-10 -mx-5 flex flex-wrap items-center gap-2 border-t border-white/20 bg-toon-night-deep px-4 pt-3 pb-[calc(.875rem+env(safe-area-inset-bottom))] sm:-mx-8 md:static md:mx-0 md:mt-5 md:border-0 md:bg-transparent md:p-0">
              {selected &&
                (selected.status === 'IN_PROGRESS' && selected.runId ? (
                  <Link
                    to={`/play/${selected.runId}`}
                    className={toonButtonClasses({
                      className:
                        'flex-1 md:flex-none max-sm:px-2! max-sm:text-xs!',
                    })}
                  >
                    <Play size={17} aria-hidden /> Chơi tiếp
                  </Link>
                ) : (
                  <ToonButton
                    className="flex-1 md:flex-none max-sm:px-2! max-sm:text-xs!"
                    loading={start.isPending}
                    onClick={() =>
                      start.mutate(
                        { taskId: selected.taskId, enrolmentId },
                        {
                          onSuccess: (run) => navigate(`/play/${run.runId}`),
                        },
                      )
                    }
                    leftIcon={<Play size={17} aria-hidden />}
                  >
                    {playLabel}
                  </ToonButton>
                ))}
              {selected?.status === 'DONE' && selected.runId && (
                <Link
                  to={`/play/${selected.runId}/summary`}
                  className={toonButtonClasses({
                    variant: 'secondary',
                    className: 'max-sm:px-2! max-sm:text-xs!',
                  })}
                >
                  Xem kết màn
                </Link>
              )}
              <ToonButton
                variant="mint"
                aria-haspopup="dialog"
                onClick={() => setDossierOpen(true)}
                className="max-sm:flex-1 max-sm:px-2! max-sm:text-xs! max-sm:whitespace-normal!"
              >
                Hồ sơ công việc
              </ToonButton>
            </div>
          </section>

          {quests.length > 1 && (
            <nav
              aria-label="Chọn ca làm"
              className="mt-6 border-t border-white/20 pt-3 md:mt-8"
            >
              <ul className="flex gap-2 overflow-x-auto px-1 pb-2">
                {quests.map((quest, index) => (
                  <li
                    key={quest.taskId}
                    className="flex min-w-44 max-w-64 shrink-0"
                  >
                    <ToonButton
                      variant={quest === selected ? 'primary' : 'secondary'}
                      size="sm"
                      className="w-full justify-start text-left"
                      disabled={start.isPending}
                      aria-pressed={quest === selected}
                      onClick={() => setSelectedId(quest.taskId)}
                    >
                      <span>
                        <span className="block text-xs font-bold">
                          Ca {index + 1} · {STATUS[quest.status]}
                        </span>
                        <span className="block">
                          {shiftDisplayTitle(quest.taskId, quest.title)}
                        </span>
                      </span>
                    </ToonButton>
                  </li>
                ))}
              </ul>
            </nav>
          )}
        </div>
      </div>

      <WorkDossier
        data={data}
        onboard={onboard}
        open={dossierOpen}
        onClose={() => setDossierOpen(false)}
      />
    </main>
  );
}

function Notice({
  title,
  text,
  loading,
  children,
}: {
  title: string;
  text?: string;
  loading?: boolean;
  children?: ReactNode;
}) {
  return (
    <main className="theme-toon grid min-h-dvh place-items-center bg-toon-night-deep p-4">
      <div
        role={loading ? 'status' : undefined}
        className="toon-card w-full max-w-md p-6 text-center"
      >
        <h1 className="font-toon text-2xl font-extrabold">{title}</h1>
        {text && <p className="mt-2 text-sm">{text}</p>}
        {children && (
          <div className="mt-5 flex flex-wrap justify-center gap-3">
            {children}
          </div>
        )}
      </div>
    </main>
  );
}
