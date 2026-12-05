import { OrderExport } from './desktop/OrderExport';
/**
 * Màn chơi một ca làm (Luật dẫn truyện bản 3, seed v2). Bố cục: thanh trạng
 * thái một hàng; trái là sân khấu (D-05) với khung trả lời ngay dưới lời
 * thoại; phải là bàn làm việc (việc, người, tài liệu, sổ tay). Trên điện
 * thoại, thanh dưới đổi giữa sân khấu và từng tab của bàn làm việc.
 */
import { useCallback, useEffect, useRef, useState } from 'react';
import {
  Link,
  useNavigate,
  useParams,
  useSearchParams,
} from 'react-router-dom';
import { useQueryClient } from '@tanstack/react-query';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import {
  Character,
  SceneBackdrop,
  ToonButton,
  cn,
  toonButtonClasses,
} from '@datn/ui';
import { sourceOf } from '../../api';
import { startFreshRun } from '../../api/demo';
import { keys, useRun } from '../../api/hooks';
import type { SceneView } from '../../api/types';
import { DocumentPane } from './desktop/Desktop';
import { DocumentViewer, InlineMarkdown } from './desktop/DocumentViewer';
import { MailReceipt } from './desktop/editors/MailComposer';
import { productionTarget, TerminalLauncher } from './desktop/Terminal';
import { ArtefactEditor, type ChannelFeed } from './desktop/editors';
import { AutoplayBar } from './autoplay/AutoplayBar';
import { autoplayScript, scriptForTask } from '../../api/demo/playthroughs';
import { useAutoplay } from './autoplay/useAutoplay';
import { ActionButton } from './ActionPanel';
import { Composer } from './Composer';
import { ConnectionError } from './ConnectionError';
import { useLiveReplyClock } from './LiveReplyTimer';
import { Hud } from './Hud';
import { Notebook } from './Notebook';
import { Stage } from './Stage';
import { ReminderNotice } from './stage/BotNotice';
import { usePlaySession } from './usePlaySession';
import { usePlayDesktop } from './usePlayDesktop';
import { Avatar } from './Stage';
import { TOON_BACKDROPS, castCharacters } from '../../lib/toon';
import { shiftDisplayTitle } from '../../lib/presentation';
import {
  tabLabel,
  WORKBENCH_DESKTOP_WIDTH,
  type WorkbenchTab,
} from './workbench/model';
import { urgentPromises } from './workbench/promises';
import { useShiftReminders } from './workbench/useShiftReminders';
import { DocsPanel, WorkPanel, blockedReason } from './workbench/Panels';
import { Workbench, WorkbenchNav, type TabBadges } from './workbench/Workbench';
import { PhonePanel } from './workbench/PhonePanel';
import { useIncomingCall, useUnreadMessages } from './workbench/usePhoneInbox';

export default function PlayPage() {
  const { runId = '' } = useParams();
  return <RunPlayPage key={runId} runId={runId} />;
}

function RunPlayPage({ runId }: { runId: string }) {
  const run = useRun(runId);
  const s = usePlaySession(runId);
  const navigate = useNavigate();
  const qc = useQueryClient();
  const [intro, setIntro] = useState(true);
  const reminders = useShiftReminders(runId, intro ? null : s.scene);
  const desktop = usePlayDesktop(s, intro, runId);
  const viewing = desktop.windows[desktop.windows.length - 1] ?? null;
  const [tab, setTab] = useState<WorkbenchTab>('work');
  const [mobileScene, setMobileScene] = useState(true);
  const [expanded, setExpanded] = useState(false);
  const [params, setParams] = useSearchParams();
  const demo = sourceOf('play') === 'demo';
  const autoplayName = demo ? params.get('autoplay') : null;
  const script = autoplayScript(autoplayName, run.data?.taskId);
  const sendTurn = s.send;
  const endConversation = useCallback(
    () => sendTurn({ kind: 'end_conversation' }),
    [sendTurn],
  );
  const autoplay = useAutoplay({
    endStageConversation: endConversation,
    script,
    advanceTime: (key) => s.send({ kind: 'action', key }),
    snapshot: {
      scene: s.scene,
      settled: s.ready && !s.sending && !s.waiting && !s.paused,
      queued: s.queued,
      spoken: s.current?.text ?? null,
      intro,
      fresh: s.fresh,
    },
  });
  const composerRef = useRef<HTMLDivElement>(null);
  const callConversation = s.scene?.conversation;
  const callNode = s.scene?.node;
  const scriptedCall =
    callNode?.channel === 'call' && s.scene?.await.kind === 'node_choice';
  const incomingCallKey =
    script || intro || s.scene?.ended
      ? null
      : callConversation?.channel === 'call' &&
          callConversation.byNpc &&
          callConversation.turns === 0
        ? callConversation.id
        : scriptedCall && callNode
          ? 'node:' + callNode.id
          : null;
  const endUnansweredCall = () => {
    s.revealAll();
    void endConversation();
  };
  const incomingCall = useIncomingCall(incomingCallKey, endUnansweredCall);
  const ringingCaller = incomingCall.ringing
    ? (callConversation?.people[0]?.name ?? callNode?.speaker.name)
    : undefined;
  const liveReplyClock = useLiveReplyClock({
    conversation: s.scene?.conversation,
    turn: 0,
    running:
      s.ready &&
      s.scene?.await.kind === 'conversation' &&
      !intro &&
      !s.queued &&
      !s.waiting &&
      !s.sending &&
      !s.paused &&
      !incomingCall.ringing &&
      !autoplay.holdsClock,
    onExpire: endConversation,
  });

  useEffect(() => {
    const name = run.data?.taskId && scriptForTask(run.data.taskId);
    if (!demo || script || !name) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.code === 'KeyA' && event.ctrlKey && event.altKey) {
        event.preventDefault();
        setParams({ autoplay: name }, { replace: true });
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [demo, script, run.data?.taskId, setParams]);

  // Nút hay ô nhập đang focus bị thay khi đổi pha (trả lời xong, kết thúc
  // trò chuyện, kết ca): đưa focus tới hộp thoại hoặc điều khiển mới, để
  // người dùng bàn phím không bị rơi về body. Không giành focus khi người
  // chơi đang ở chỗ khác (sổ tay, nhật ký).
  const hasQueue = s.queued > 0;
  const focusKey = s.scene
    ? [
        s.scene.mode,
        s.scene.await.kind,
        s.scene.node?.id ?? '',
        hasQueue,
        s.scene.ended,
        s.waiting,
      ].join(':')
    : '';
  useEffect(() => {
    if (!focusKey || intro || viewing) return;
    const id = requestAnimationFrame(() => {
      const active = document.activeElement;
      const dialogue = document.getElementById('stage-dialog');
      // Hộp thoại hết nhịp để nghe thì nhường focus cho khung trả lời.
      const idleDialogue = active === dialogue && !hasQueue;
      if (active && active !== document.body && !idleDialogue) return;
      if (hasQueue && dialogue) {
        dialogue.focus();
        return;
      }
      const target = composerRef.current?.querySelector<HTMLElement>(
        'textarea, [role="tab"][aria-selected="true"], button:not([disabled])',
      );
      (target ?? dialogue)?.focus();
    });
    return () => cancelAnimationFrame(id);
  }, [focusKey, intro, hasQueue, viewing]);
  const phoneChannel = s.scene?.conversation?.channel ?? s.scene?.node?.channel;
  const phoneActive =
    phoneChannel === 'chat' ||
    phoneChannel === 'group' ||
    phoneChannel === 'call';
  const phoneKey = phoneActive
    ? phoneChannel + ':' + (s.scene?.conversation?.id ?? s.scene?.node?.id)
    : null;
  const openedPhoneKey = useRef<string | null>(null);
  useEffect(() => {
    if (!phoneKey) {
      openedPhoneKey.current = null;
      return;
    }
    if (openedPhoneKey.current === phoneKey) return;
    if (phoneChannel !== 'call' && !script) return;
    if (viewing) {
      desktop.close(viewing.id);
      return;
    }
    openedPhoneKey.current = phoneKey;
    setTab('people');
    setMobileScene(false);
  }, [phoneChannel, phoneKey, viewing, desktop, script]);
  const unreadPhone = useUnreadMessages(
    s.shown,
    (tab === 'people' ||
      (tab === 'work' && s.scene?.conversation?.channel === 'meet')) &&
      !viewing &&
      phoneChannel !== 'call',
    mobileScene,
  );

  // Điện thoại: hết pha xử lý (vào trò chuyện, tình huống) thì về sân khấu.
  const mode = s.scene?.mode;
  useEffect(() => {
    if (mode && mode !== 'phase' && !phoneActive) setMobileScene(true);
  }, [mode, phoneActive]);

  useEffect(() => {
    if (!viewing) setExpanded(false);
  }, [viewing]);

  // Ca đã có diễn biến thì không hiện lại màn giới thiệu.
  useEffect(() => {
    if (s.ready && !s.fresh) setIntro(false);
  }, [s.ready, s.fresh]);

  useEffect(() => {
    if (s.scene?.ended) {
      void qc.invalidateQueries({ queryKey: keys.record });
      void qc.invalidateQueries({ queryKey: ['island'] });
    }
  }, [s.scene?.ended, qc]);

  const canShowResult =
    s.scene?.ended &&
    !intro &&
    !s.queued &&
    !s.sending &&
    !s.waiting &&
    !viewing;
  useEffect(() => {
    if (!canShowResult || script) return;
    const timer = window.setTimeout(
      () => navigate(`/play/${runId}/reflect`, { replace: true }),
      500,
    );
    return () => window.clearTimeout(timer);
  }, [canShowResult, navigate, runId, script]);

  if (run.isError) {
    return (
      <ToonScreen
        title="Không mở được ca làm này"
        text="Lượt chơi không tồn tại hoặc không phải của bạn."
      >
        <Link to="/galaxy" className={toonButtonClasses()}>
          Về bản đồ
        </Link>
      </ToonScreen>
    );
  }
  if (s.loadError) {
    return (
      <div className="theme-toon min-h-dvh bg-toon-cream">
        <ConnectionError
          message={s.loadError}
          onRetry={s.reload}
          onClose={() => navigate('/galaxy')}
        />
      </div>
    );
  }
  if (!run.data || !s.ready || !s.scene) {
    return (
      <ToonScreen title="Đang vào ca…" loading>
        {null}
      </ToonScreen>
    );
  }

  const r = run.data;
  const scene = s.scene;
  const backTo = r.enrolmentId
    ? `/islands/${r.enrolmentId}`
    : r.occupationCode
      ? `/occupations/${r.occupationCode}`
      : '/galaxy';
  const locked = s.queued > 0 || s.waiting;
  const waitingLabel = s.waiting ? 'Đang nhập' : null;

  const blocked = blockedReason(scene, locked);
  const workLocked = scene.conversation?.channel === 'meet' && !scene.ended;
  const activeTab = workLocked && tab === 'work' ? 'people' : tab;
  const browsingBlocked = workLocked && !s.waiting ? null : blocked;
  const busy = s.sending || !!s.paused;
  const pick = (action: SceneView['actions'][number]) => {
    if (workLocked && action.kind === 'talk' && s.queued > 0) s.revealAll();
    void desktop.pick(action);
  };
  const badges: TabBadges = {
    notebook: urgentPromises(scene) + reminders.dueCount,
    people: unreadPhone,
  };
  const phoneEditor = viewing?.kind === 'editor' && viewing.type === 'channel';
  const desktopOverlay = Boolean(viewing && !phoneEditor);
  const showWorkbench = phoneEditor || (!mobileScene && !desktopOverlay);
  const reminderNotice =
    !intro && !ringingCaller ? reminders.notice : undefined;
  const openTab = (next: WorkbenchTab) => {
    setTab(next);
    setMobileScene(false);
  };
  const viewingDocument =
    viewing?.kind === 'document'
      ? scene.documents.find((item) => item.id === viewing.id)
      : undefined;
  // Tài liệu thuần đọc (kind === 'document') chỉ để đọc; chỉ gắn việc lên cửa sổ kết quả/biểu mẫu nếu có.
  const attached =
    viewingDocument && viewingDocument.kind !== 'document'
      ? scene.actions.filter(
          (a) => a.target === viewingDocument.id && a.kind !== 'open',
        )
      : [];

  const capitalize = (text: string) =>
    text ? text[0].toUpperCase() + text.slice(1) : text;
  const channelSubtitle =
    [
      ...scene.cast.map((p) => capitalize(p.name)),
      ...scene.bots.map((b) => capitalize(b.name)),
    ].join(', ') || 'Kênh nội bộ';
  const channelFeed: ChannelFeed | undefined = phoneEditor
    ? {
        lines: s.shown.filter(
          (line) =>
            line.kind === 'system' ||
            (line.kind === 'player' && line.channel === 'group'),
        ),
        botNames: new Map(scene.bots.map((b) => [b.id, b.name])),
        glossary: scene.glossary,
        clock: scene.clock,
      }
    : undefined;

  const exportAction =
    viewing?.kind === 'order-export'
      ? scene.actions.find(({ key }) => key === viewing.actionKey)
      : undefined;
  const terminalAction =
    viewing?.kind === 'terminal'
      ? scene.actions.find(({ key }) => key === viewing.actionKey)
      : undefined;

  const productionAction = scene.actions.find(
    ({ target, kind }) => kind === 'run' && target === productionTarget,
  );

  const viewer = viewing ? (
    <DocumentPane
      entry={viewing}
      variant={phoneEditor ? 'phone' : 'desktop'}
      subtitle={phoneEditor ? channelSubtitle : undefined}
      expanded={expanded}
      onToggleExpand={() => setExpanded((value) => !value)}
      onClose={() => desktop.close(viewing.id)}
      backLabel={desktopOverlay ? 'Đóng' : tabLabel(activeTab)}
      mobileBackLabel={
        desktopOverlay ? 'Đóng' : mobileScene ? 'Cảnh' : tabLabel(activeTab)
      }
      toolbar={
        attached.length ? (
          <>
            {attached.map((a) => (
              <ActionButton
                key={a.key}
                action={a}
                compact
                minutesPerPoint={scene.clock.minutesPerPoint}
                disabled={busy || !!blocked}
                onPick={pick}
              />
            ))}
          </>
        ) : undefined
      }
    >
      {viewing.kind === 'terminal' ? (
        <>
          <TerminalLauncher
            busy={s.sending || s.waiting}
            reason={
              s.paused ||
              blocked ||
              (!terminalAction?.enabled
                ? (terminalAction?.reason ?? 'Lệnh chưa chạy được ở bước này.')
                : undefined)
            }
            result={viewing.result}
            deployed={scene.documents.some(({ id }) => id === productionTarget)}
            deployment={{
              points: productionAction?.points ?? 0,
              enabled: Boolean(
                productionAction?.enabled && !blocked && !s.paused,
              ),
              onRun: () => {
                if (productionAction?.enabled)
                  void desktop.runTerminal(productionAction);
              },
            }}
            points={terminalAction?.points ?? 0}
            onRun={() =>
              terminalAction && void desktop.runTerminal(terminalAction)
            }
          />
        </>
      ) : viewing.kind === 'order-export' ? (
        <OrderExport
          sent={Boolean(viewing.sent)}
          busy={s.sending || s.waiting}
          reason={
            s.paused ??
            blocked ??
            (exportAction?.enabled
              ? undefined
              : (exportAction?.reason ?? 'Chưa thể xuất danh sách ở bước này.'))
          }
          points={exportAction?.points ?? 0}
          onExport={() =>
            exportAction && void desktop.exportOrders(exportAction)
          }
        />
      ) : viewing.kind === 'sent-mail' ? (
        <MailReceipt
          mail={viewing.mail}
          onClose={() => desktop.close(viewing.id)}
        />
      ) : viewing.kind === 'document' ? (
        viewingDocument && (
          <DocumentViewer key={viewing.id} document={viewingDocument} />
        )
      ) : (
        <>
          <ArtefactEditor
            form={desktop.draftFor(viewing.form)}
            onDraftChange={(draft) =>
              desktop.updateDraft(viewing.form.id, draft)
            }
            busy={s.sending || s.waiting || !!s.paused}
            submitLabel={viewing.submitLabel}
            onSubmit={(fields, ticks) => desktop.submit(viewing, fields, ticks)}
            onCancel={() => desktop.close(viewing.id)}
            channelFeed={channelFeed}
          />
        </>
      )}
    </DocumentPane>
  ) : null;

  const composer = (
    <Composer
      scene={scene}
      busy={s.sending}
      locked={locked}
      onSend={s.send}
      onOpenNode={desktop.openNode}
      spoken={s.current?.text ?? null}
      liveReplyClock={liveReplyClock}
      clockHeld={autoplay.holdsClock}
      phone={phoneActive}
    />
  );
  const reply =
    s.paused ||
    scene.ended ||
    scene.mode === 'phase' ||
    scene.mode === 'confirm_end' ||
    (locked && !(phoneActive && scene.mode === 'conversation'))
      ? null
      : composer;
  const trayOpen = !!reply || (s.queued > 0 && !s.paused);

  return (
    <div
      className="theme-toon toon-dots relative flex h-dvh flex-col overflow-hidden"
      style={
        {
          '--autoplay-bar-h': script ? '2.75rem' : '0px',
        } as React.CSSProperties
      }
    >
      {script && (
        <AutoplayBar
          autoplay={autoplay}
          summaryTo={`/play/${runId}/summary?autoplay=${autoplayName}`}
          onExit={() => setParams({}, { replace: true })}
          onRestart={async () => {
            const fresh = await startFreshRun(r.taskId);
            navigate(`/play/${fresh.runId}?autoplay=${autoplayName}`);
          }}
        />
      )}
      <div className="contents" inert={intro || undefined}>
        <Hud
          goal={r.goal}
          title={shiftDisplayTitle(r.taskId, r.title)}
          scene={scene}
          backTo={backTo}
          onHint={() => void s.send({ kind: 'hint' })}
          hintDisabled={locked || s.sending || !!s.paused || scene.ended}
          aiLabel={demo ? undefined : 'Lời nhân vật do AI dẫn dắt'}
        />

        <div className="relative mx-auto flex min-h-0 w-full max-w-[1600px] flex-1 lg:gap-3 lg:p-3">
          {reminderNotice && (
            <ReminderNotice
              reminder={reminderNotice}
              workbenchOnMobile={showWorkbench}
            />
          )}
          <main
            className={cn(
              '@container relative flex min-w-0 flex-1 flex-col overflow-hidden bg-toon-cream lg:rounded-[20px] lg:border-[3px] lg:border-toon-ink lg:shadow-toon',
              showWorkbench && 'max-lg:hidden',
            )}
          >
            <Stage
              run={r}
              clock={scene.clock}
              phone={phoneActive}
              chatOpen={activeTab === 'people'}
              reminderOpen={!!reminderNotice}
              ringingCaller={ringingCaller}
              lines={s.shown}
              bots={scene.bots}
              glossary={scene.glossary}
              inactive={intro}
              current={s.current}
              queued={s.queued}
              waitingLabel={waitingLabel}
              conversationChannel={scene.conversation?.channel ?? null}
              talking={
                scene.conversation
                  ? {
                      channel: scene.conversation.channel,
                      slots: scene.conversation.people.map((p) => p.slot),
                    }
                  : scene.node
                    ? {
                        channel: scene.node.channel,
                        slots: [scene.node.speaker.slot],
                      }
                    : undefined
              }
              quiet={
                scene.mode === 'phase' ||
                scene.conversation?.channel === 'meet' ||
                scene.await.kind === 'node_choice'
              }
              onAdvance={s.advance}
              clockHeld={autoplay.holdsClock}
              playerTurn={!phoneActive && reply === composer}
              replyBubble={
                !scene.paused &&
                (scene.conversation?.channel === 'meet' ||
                  (!phoneActive &&
                    scene.await.kind === 'node_choice' &&
                    !!reply))
              }
              footer={
                !phoneActive &&
                trayOpen && (
                  <div ref={composerRef} className="flex flex-col gap-2.5">
                    {reply}
                    {s.queued > 0 && !s.paused && (
                      <p className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-center text-sm font-bold text-toon-ink-soft">
                        Bấm vào hộp thoại hoặc nhấn Space để nghe tiếp.
                        {s.queued > 1 && (
                          <button
                            type="button"
                            onClick={s.revealAll}
                            className="rounded-full border-[2.5px] border-toon-ink bg-toon-paper px-3 py-0.5 font-toon text-sm font-bold text-toon-ink shadow-toon-sm hover:shadow-toon focus-visible:outline-none focus-visible:shadow-toon-focus"
                          >
                            Hiện hết ({s.queued})
                          </button>
                        )}
                      </p>
                    )}
                  </div>
                )
              }
            />
            {scene.mode === 'confirm_end' && !s.paused && composer}
            {desktopOverlay && (
              <div className="absolute inset-0 z-40 flex flex-col bg-toon-ink/35 p-2 backdrop-blur-[2px] sm:p-3.5">
                {viewer}
              </div>
            )}
          </main>

          <Workbench
            tab={activeTab}
            onTab={setTab}
            workLocked={workLocked}
            badges={badges}
            viewer={null}
            className={cn(
              'overflow-hidden bg-toon-cream max-lg:flex-1 lg:shrink-0 lg:rounded-[20px] lg:border-[3px] lg:border-toon-ink lg:shadow-toon',
              WORKBENCH_DESKTOP_WIDTH,
              !showWorkbench && 'max-lg:hidden',
            )}
          >
            {activeTab === 'work' ? (
              <WorkPanel
                activeKey={
                  viewing?.kind === 'terminal' ||
                  viewing?.kind === 'order-export'
                    ? viewing.actionKey
                    : viewing?.kind === 'editor' &&
                        viewing.target.kind === 'action'
                      ? viewing.target.key
                      : viewing?.kind === 'editor' &&
                          viewing.id.startsWith('node:')
                        ? scene.actions.find(
                            (a) =>
                              a.kind === 'trigger' &&
                              a.target === viewing.id.slice(5),
                          )?.key
                        : undefined
                }
                scene={scene}
                blocked={blocked}
                busy={busy}
                onPick={pick}
              />
            ) : activeTab === 'people' ? (
              <PhonePanel
                run={r}
                scene={scene}
                reminders={reminders.items}
                lines={s.shown}
                current={s.current}
                queued={s.queued}
                waiting={waitingLabel}
                busy={busy || (workLocked ? s.waiting : locked)}
                blocked={browsingBlocked}
                clockHeld={autoplay.holdsClock}
                liveReplySeconds={liveReplyClock?.seconds}
                footer={reply}
                editor={phoneEditor ? viewer : null}
                onAdvance={s.advance}
                onEnd={() => void s.send({ kind: 'end_conversation' })}
                onPick={pick}
                incomingCall={
                  incomingCall.ringing
                    ? {
                        onAccept: incomingCall.accept,
                        onDecline: () => {
                          incomingCall.accept();
                          endUnansweredCall();
                        },
                      }
                    : undefined
                }
                onSwitchChannel={(channel) => {
                  if (channel === 'call' && scene.conversation)
                    incomingCall.markHandled(scene.conversation.id);
                  void s.send({ kind: 'switch_channel', channel });
                }}
              />
            ) : activeTab === 'docs' ? (
              <DocsPanel
                scene={scene}
                blocked={browsingBlocked}
                busy={busy}
                onPick={pick}
                onOpen={desktop.openDocument}
              />
            ) : (
              <div className="flex h-full flex-col">
                <Notebook
                  reminders={reminders}
                  run={r}
                  scene={scene}
                  lines={s.shown}
                  onOpenDocument={desktop.openDocument}
                  className="min-h-0 flex-1"
                />
              </div>
            )}
          </Workbench>
        </div>

        <WorkbenchNav
          view={showWorkbench ? activeTab : 'scene'}
          workLocked={workLocked}
          onScene={() => {
            if (viewing) desktop.close(viewing.id);
            setMobileScene(true);
          }}
          onTab={(next) => {
            if (viewing) desktop.close(viewing.id);
            openTab(next);
          }}
          badges={badges}
          className="lg:hidden"
        />
      </div>

      <ConnectionError
        message={s.paused ?? s.error}
        onClose={() => (s.paused ? navigate(backTo) : s.clearError())}
        onRetry={s.paused ? () => void s.resume() : undefined}
      />
      {intro && (
        <IntroOverlay run={r} scene={scene} onStart={() => setIntro(false)} />
      )}
    </div>
  );
}

/** Giới thiệu trước khi vào ca (FR-03): vai, bối cảnh, người sẽ gặp. */
export function IntroOverlay({
  run,
  scene,
  onStart,
}: {
  run: NonNullable<ReturnType<typeof useRun>['data']>;
  scene: SceneView;
  onStart: () => void;
}) {
  const [slideIndex, setSlideIndex] = useState(0);
  const slides = scene.introSlides ?? [];
  const slide = slides[slideIndex];
  const lastSlide = slideIndex >= slides.length - 1;
  const slideButton =
    'w-full max-w-40 max-sm:gap-1 max-sm:px-1 max-sm:text-sm sm:min-h-13 sm:text-lg';
  const looks = castCharacters(run.cast);
  const host = run.cast[0];
  const hostLook = host ? looks.get(host.slot) : undefined;
  return (
    <SceneBackdrop
      src={TOON_BACKDROPS.office}
      dim={0.9}
      overlay
      className="top-[var(--autoplay-bar-h)] z-40 overflow-y-auto"
    >
      <div className="flex min-h-full items-center justify-center gap-6 p-4 sm:p-8">
        {hostLook && host && (
          <div className="pointer-events-none hidden h-[min(78vh,620px)] shrink-0 self-end lg:block">
            <Character
              src={hostLook.src}
              name={host.name}
              height="100%"
              flip={hostLook.facing === 'left'}
            />
          </div>
        )}
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="intro-title"
          className="toon-card relative w-full max-w-xl animate-toon-pop p-6 pt-9 shadow-toon-lg sm:p-8 sm:pt-10"
        >
          <span className="absolute -top-5 left-6 inline-flex -rotate-3 items-center gap-2 rounded-xl border-[3px] border-toon-ink bg-toon-mustard px-3.5 py-1 font-toon text-base font-extrabold text-toon-ink shadow-toon-sm">
            Ca làm · {scene.clock.start}–{scene.clock.deadline}
          </span>
          <h2
            id="intro-title"
            className="font-toon text-3xl font-extrabold leading-tight text-toon-ink sm:text-4xl"
          >
            {shiftDisplayTitle(run.taskId, run.title)}
          </h2>
          {slide ? (
            <section
              aria-live="polite"
              className="mt-5 min-h-48 rounded-2xl border-[2.5px] border-toon-ink bg-toon-paper p-4 shadow-toon-sm sm:min-h-56 sm:p-5"
            >
              <h3 className="font-toon text-xl font-extrabold leading-tight text-toon-ink sm:text-2xl">
                {slide.title}
              </h3>
              <p className="mt-2 whitespace-pre-line text-base font-semibold leading-relaxed text-toon-ink-soft">
                <InlineMarkdown text={slide.body} />
              </p>
            </section>
          ) : (
            <>
              {run.scene && (
                <p className="mt-3 text-base font-semibold leading-relaxed text-toon-ink-soft">
                  {run.scene}
                </p>
              )}
              <div className="mt-5 rounded-2xl border-[2.5px] border-toon-ink bg-[#d6ecf7] p-4">
                <p className="font-toon text-sm font-extrabold uppercase tracking-wide text-toon-ink-soft">
                  Vai của bạn
                </p>
                <p className="mt-1 font-semibold text-toon-ink">{run.role}</p>
              </div>
              <p className="mt-5 font-toon text-sm font-extrabold uppercase tracking-wide text-toon-ink-soft">
                Người bạn sẽ gặp
              </p>
              <ul className="mt-2 grid gap-2.5 sm:grid-cols-2">
                {run.cast.map((c) => {
                  const look = looks.get(c.slot);
                  return (
                    <li
                      key={c.slot}
                      className="flex items-center gap-3 rounded-2xl border-[2.5px] border-toon-ink bg-toon-paper p-2 pr-3 shadow-toon-sm"
                    >
                      {look && (
                        <Avatar src={look.src} color={look.color} size={52} />
                      )}
                      <span className="min-w-0 text-sm">
                        <span className="block font-toon text-base font-extrabold capitalize text-toon-ink">
                          {c.name}
                        </span>
                        <span className="block font-semibold text-toon-ink-soft">
                          {c.relation}
                        </span>
                      </span>
                    </li>
                  );
                })}
              </ul>
              <details className="group mt-5 rounded-xl border-2 border-dashed border-toon-ink/50 px-3 py-2 text-sm font-semibold text-toon-ink-soft">
                <summary className="cursor-pointer list-none font-toon font-extrabold text-toon-ink marker:hidden">
                  <span className="mr-1 inline-block transition-transform group-open:rotate-90">
                    ▸
                  </span>
                  Cách chơi
                </summary>
                <p className="mt-1.5">
                  Đồng hồ chạy theo việc bạn làm: mỗi việc ghi rõ mất bao nhiêu
                  phút. Hết giờ không phải thua, bạn vẫn nộp với những gì đã có.
                  Lời nhân vật do AI dẫn dắt theo kịch bản chuyên gia duyệt.
                </p>
              </details>
            </>
          )}
          <div
            className={cn(
              'mt-6',
              slide &&
                'grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-2',
            )}
          >
            {slide && (
              <>
                <ToonButton
                  variant="secondary"
                  className={cn(slideButton, 'justify-self-start')}
                  leftIcon={
                    <ArrowLeft
                      size={16}
                      className="shrink-0 sm:size-[18px]"
                      aria-hidden
                    />
                  }
                  onClick={() => setSlideIndex((index) => index - 1)}
                  disabled={slideIndex === 0}
                >
                  Trước
                </ToonButton>
                <p
                  aria-label={`Trang ${slideIndex + 1} trên ${slides.length}`}
                  className="px-1 text-center text-sm font-bold tabular-nums text-toon-ink-soft"
                >
                  {slideIndex + 1} / {slides.length}
                </p>
              </>
            )}
            <ToonButton
              size={slide ? 'md' : 'lg'}
              block={!slide}
              className={
                slide ? cn(slideButton, 'justify-self-end') : undefined
              }
              rightIcon={
                !lastSlide ? (
                  <ArrowRight
                    size={16}
                    className="shrink-0 sm:size-[18px]"
                    aria-hidden
                  />
                ) : undefined
              }
              onClick={
                lastSlide ? onStart : () => setSlideIndex((index) => index + 1)
              }
              data-autoplay="intro-next"
              autoFocus
            >
              {lastSlide ? 'Vào ca' : 'Tiếp theo'}
            </ToonButton>
          </div>
        </div>
      </div>
    </SceneBackdrop>
  );
}

function ToonScreen({
  title,
  text,
  loading = false,
  children,
}: {
  title: string;
  text?: string;
  loading?: boolean;
  children: React.ReactNode;
}) {
  return (
    <SceneBackdrop
      src={TOON_BACKDROPS.office}
      dim={0.9}
      className="theme-toon grid min-h-dvh place-items-center p-4"
    >
      <div
        role={loading ? 'status' : undefined}
        className="toon-card w-full max-w-md animate-toon-pop p-6 text-center"
      >
        {loading && (
          <span
            aria-hidden
            className="mx-auto mb-3 block size-12 animate-spin rounded-full border-[5px] border-toon-ink border-t-toon-mustard"
          />
        )}
        <p className="font-toon text-2xl font-extrabold text-toon-ink">
          {title}
        </p>
        {text && (
          <p className="mt-2 font-semibold text-toon-ink-soft">{text}</p>
        )}
        {!loading && (
          <div className="mt-5 flex flex-wrap justify-center gap-3">
            {children}
          </div>
        )}
      </div>
    </SceneBackdrop>
  );
}
