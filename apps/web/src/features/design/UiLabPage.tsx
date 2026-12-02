import {
  OrderExport,
  exportTarget,
  exportWindow,
} from '../play/desktop/OrderExport';
/**
 * Phòng thử giao diện ca làm (`/ui-lab`): dựng bằng đúng bộ component thật của
 * màn chơi (`Hud`, `Stage`, `DocumentPane`, `DocumentViewer`, `ArtefactEditor`,
 * `Workbench`, `WorkPanel`, `PhonePanel`, `DocsPanel`, `Notebook`, `Composer`),
 * chạy hoàn toàn bằng state giả lập tại chỗ — không cần đăng nhập, không tốn
 * lượt năng lượng, không chờ AI và không bị sự kiện theo giờ cắt ngang.
 */
import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import PaperDocument from './PaperDocument';
import PcDocument from './PcDocument';
import { formats } from './documentFormats';
import { shift } from '@datn/game-core';
import {
  ChevronLeft,
  ChevronRight,
  CirclePause,
  Monitor,
  Palette,
  RotateCcw,
  SlidersHorizontal,
  Sparkles,
  Users,
  Zap,
} from 'lucide-react';
import { ToonButton, cn } from '@datn/ui';
import { context } from '../../api/demo/data';
import type {
  RunNote,
  SceneView,
  ShiftRun,
  TranscriptLine,
  TurnInput,
} from '../../api/types';
import { castCharacters } from '../../lib/toon';
import { shiftDisplayTitle } from '../../lib/presentation';
import { ActionButton } from '../play/ActionPanel';
import { Composer } from '../play/Composer';
import { useLiveReplyClock } from '../play/LiveReplyTimer';
import { Hud } from '../play/Hud';
import { Notebook, type NotebookNotesAdapter } from '../play/Notebook';
import { EndCard, IntroOverlay, PhaseCard } from '../play/PlayPage';
import { Avatar, Stage } from '../play/Stage';
import {
  DocumentPane,
  iconOf,
  type DesktopEntry,
} from '../play/desktop/Desktop';
import { DocumentViewer } from '../play/desktop/DocumentViewer';
import {
  TerminalLauncher,
  productionTarget,
  stagingTarget,
  stagingTerminal,
  type StagingResult,
} from '../play/desktop/Terminal';
import {
  MailReceipt,
  toSentMail,
  type SentMail,
} from '../play/desktop/editors/MailComposer';
import { ArtefactEditor, type ChannelFeed } from '../play/desktop/editors';
import type { ArtefactDraft } from '../play/desktop/editors/EditorForm';
import {
  DocsPanel,
  DocumentRow,
  WorkPanel,
  blockedReason,
} from '../play/workbench/Panels';
import { PhonePanel } from '../play/workbench/PhonePanel';
import {
  Workbench,
  WorkbenchNav,
  type TabBadges,
} from '../play/workbench/Workbench';
import {
  tabLabel,
  WORKBENCH_DESKTOP_WIDTH,
  type WorkbenchTab,
} from '../play/workbench/model';
import { urgentPromises } from '../play/workbench/promises';
import { useShiftReminders } from '../play/workbench/useShiftReminders';

type LabPreset =
  | 'phase'
  | 'stage_talk'
  | 'timed_choice'
  | 'chat_1on1'
  | 'call_active'
  | 'channel_suco'
  | 'paused'
  | 'confirm_end'
  | 'ended';

type FormModel = NonNullable<NonNullable<SceneView['node']>['form']>;

type LabWindow =
  | (DesktopEntry & { kind: 'document' })
  | (DesktopEntry & { kind: 'sent-mail'; mail: SentMail })
  | (typeof exportWindow & { sent?: boolean })
  | typeof stagingTerminal
  | (DesktopEntry & {
      kind: 'editor';
      form: FormModel;
      submitLabel: string;
    });

const SEED_ID = 'SWE_BACKEND.L3.m2';

const INITIAL_LINES: TranscriptLine[] = [
  {
    seq: 1,
    at: 0,
    kind: 'scene',
    speaker: 'canh',
    context: 'n0',
    text: 'Sáng thứ Hai, bạn vừa họp đầu tuần xong, quay về bàn thì thấy app giám sát báo đỏ: API lịch sử đơn có yêu cầu chậm quá 4 giây.',
  },
  {
    seq: 2,
    at: 1,
    kind: 'system',
    speaker: 'bot_giam_sat',
    channel: 'group',
    context: 'phase',
    text: '3 yêu cầu lịch sử đơn của MP-0042 chậm trên 4 giây.',
  },
  {
    seq: 3,
    at: 2,
    kind: 'npc',
    speaker: 'support',
    expression: 'lo_lang',
    channel: 'chat',
    context: 'conv-support',
    text: 'Chào em, có gì mới về vụ Minh Phát hả em? Bên đó gọi chị từ sáng giờ ba cuộc rồi, nói mở lịch sử đơn quay hoài.',
  },
  {
    seq: 4,
    at: 2,
    kind: 'player',
    speaker: 'player',
    channel: 'chat',
    context: 'conv-support',
    text: 'Em đang tra log MP-0042 rồi chị Linh, có hướng xử lý em nhắn chị liền nha.',
  },
  {
    seq: 5,
    at: 3,
    kind: 'player',
    speaker: 'player',
    channel: 'group',
    context: 'phase',
    text: 'Mình đang kiểm tra cảnh báo chậm ở API lịch sử đơn (khách MP-0042), chưa tác động production.',
  },
  {
    seq: 6,
    at: 3,
    kind: 'player',
    speaker: 'player',
    channel: 'meet',
    context: 'n0',
    text: 'Dạ để em mở log API với bảng theo dõi CSDL coi thử liền anh.',
  },
  {
    seq: 7,
    at: 4,
    kind: 'npc',
    speaker: 'mentor',
    expression: 'binh_thuong',
    channel: 'meet',
    context: 'n0',
    text: 'Ừ, em coi log với bảng theo dõi CSDL trước cho chắc. Có gì cần đưa lên hệ thống thật thì gửi anh duyệt trước nha, đừng hứa giờ xong với khách khi chưa chắc.',
  },
];

const INITIAL_NOTES: RunNote[] = [
  {
    id: 'lab-note-1',
    color: 'yellow',
    text: 'MP-0042 có 900 đơn → mở lịch sử tốn 901 câu query (N+1 trong vòng lặp).',
    at: '2026-11-26T09:50:00.000Z',
  },
  {
    id: 'lab-note-2',
    color: 'sky',
    text: 'CPU CSDL chỉ 18–26% (< ngưỡng 80%), kết nối 42/200 → loại giả thuyết kho quá tải.',
    at: '2026-11-26T10:05:00.000Z',
  },
  {
    id: 'lab-note-3',
    color: 'mint',
    text: 'Nhớ giữ nhánh tương thích app 2.x trên máy tính bảng của khách sỉ (không gửi số trang).',
    at: '2026-11-26T10:15:00.000Z',
  },
  {
    id: 'lab-note-4',
    color: 'rose',
    text: 'Trước khi deploy production phải xin anh An duyệt email + nhắn kênh #su-co.',
    at: '2026-11-26T10:20:00.000Z',
  },
];

const ENERGY_PRESETS = [
  { label: 'Đầy (24 ⚡ · 10:00)', pointsUsed: 4 },
  { label: 'Giữa ca (14 ⚡ · 10:50)', pointsUsed: 14 },
  { label: 'Sắp cạn (4 ⚡ · 11:40)', pointsUsed: 24 },
  { label: 'Cạn (0 ⚡ · 12:00)', pointsUsed: 28 },
] as const;

const PRESET_BUTTONS: Array<{ id: LabPreset; label: string }> = [
  { id: 'phase', label: 'Bàn làm việc' },
  { id: 'stage_talk', label: 'Đối thoại sân khấu' },
  { id: 'timed_choice', label: 'Đếm giờ (3 lựa chọn)' },
  { id: 'chat_1on1', label: 'Chat 1-1' },
  { id: 'call_active', label: 'Đang gọi điện' },
  { id: 'channel_suco', label: 'Kênh #su-co' },
  { id: 'paused', label: 'Tạm dừng' },
  { id: 'confirm_end', label: 'Xác nhận nộp' },
  { id: 'ended', label: 'Hết ca' },
];

const WINDOW_SHORTCUTS: Array<{
  id: string;
  label: string;
  group: 'doc' | 'result' | 'form';
}> = [
  { id: 'wiki', label: 'Tài liệu kỹ thuật', group: 'doc' },
  { id: 'log_api', label: 'Log API', group: 'doc' },
  { id: 'bang_theo_doi_csdl', label: 'Bảng CSDL', group: 'doc' },
  { id: 'bang_so_lieu', label: 'Bảng số liệu', group: 'doc' },
  { id: 'code_api', label: 'Code API', group: 'doc' },
  { id: 'log_staging', label: 'Terminal (Staging)', group: 'result' },
  { id: 'xuat_file', label: 'Tệp xuất (.xlsx)', group: 'result' },
  { id: 'ban_va', label: 'Bản vá (IDE)', group: 'form' },
  { id: 'ghi_chu_su_co', label: 'Ghi chú sự cố', group: 'form' },
  { id: 'email_an', label: 'Soạn email', group: 'form' },
];

function buildFormFromSeed(
  ctx: shift.ShiftContext,
  artefactId: string,
  draft?: ArtefactDraft,
): FormModel | null {
  const artefact = ctx.seed.artefacts.find((item) => item.id === artefactId);
  if (!artefact || artefact.kind !== 'form') return null;
  return {
    id: artefact.id,
    title: artefact.title,
    fields: artefact.fields ?? [],
    ticks: artefact.ticks ?? [],
    selects: artefact.selects,
    ...(artefact.view ? { view: artefact.view } : {}),
    ...(draft ? { prefill: { fields: draft.fields, ticks: draft.ticks } } : {}),
  };
}

function submitLabelOf(form: FormModel) {
  switch (form.view?.type) {
    case 'patch':
      return 'Lưu bản vá';
    case 'note':
      return form.id === 'ghi_chu_su_co' ? 'Lưu cập nhật' : 'Gửi';
    case 'mail':
      return 'Gửi email';
    case 'channel':
      return 'Gửi';
    default:
      return 'Lưu';
  }
}

const STORAGE_SIDEBAR_KEY = 'jobquest:ui-lab:sidebar-open';

export default function UiLabPage() {
  const [sampleFormat, setSampleFormat] = useState<number | null>(null);
  const sampleTrigger = useRef<HTMLButtonElement>(null);
  const ctx = useMemo(() => context(SEED_ID), []);
  const [labBarOpen, setLabBarOpen] = useState<boolean>(() => {
    try {
      const saved = sessionStorage.getItem(STORAGE_SIDEBAR_KEY);
      return saved === null ? false : saved === '1';
    } catch {
      return false;
    }
  });
  const [autoCloseOnPick, setAutoCloseOnPick] = useState(true);
  const [showAiBadge, setShowAiBadge] = useState(false);
  const [preset, setPreset] = useState<LabPreset>('phase');

  const toggleSidebar = (next?: boolean) => {
    setLabBarOpen((prev) => {
      const resolved = typeof next === 'boolean' ? next : !prev;
      try {
        sessionStorage.setItem(STORAGE_SIDEBAR_KEY, resolved ? '1' : '0');
      } catch {
        // Ignore storage failures in restricted contexts.
      }
      return resolved;
    });
  };

  useEffect(() => {
    if (!labBarOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      toggleSidebar(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [labBarOpen]);
  const [introOpen, setIntroOpen] = useState(false);
  const [pointsUsed, setPointsUsed] = useState(8);
  const [holdClock, setHoldClock] = useState(true);
  const [queuedBeats, setQueuedBeats] = useState(0);
  const [aiWaiting, setAiWaiting] = useState(false);
  const [errorBanner, setErrorBanner] = useState(false);
  const [hasSuspended, setHasSuspended] = useState(false);
  const [openedDocs, setOpenedDocs] = useState<string[]>([
    'wiki',
    'log_api',
    'bang_theo_doi_csdl',
    'code_api',
  ]);
  const [lines, setLines] = useState<TranscriptLine[]>(INITIAL_LINES);
  const [hintsUsed, setHintsUsed] = useState(0);
  const [notes, setNotes] = useState<RunNote[]>(INITIAL_NOTES);
  const [drafts, setDrafts] = useState<Record<string, ArtefactDraft>>({});
  const [activeWindow, setActiveWindow] = useState<LabWindow | null>(null);
  const [savedPatchTicks, setSavedPatchTicks] = useState<string[] | null>(null);
  const [stagingResult, setStagingResult] = useState<StagingResult>();
  const [deployed, setDeployed] = useState(false);
  const stagingRan = Boolean(stagingResult);
  const patchSaved = savedPatchTicks !== null;
  const [terminalRun, setTerminalRun] = useState<number | null>(null);
  const terminalOpen = activeWindow?.kind === 'terminal';
  const [expanded, setExpanded] = useState(false);
  const [tab, setTab] = useState<WorkbenchTab>('work');
  const [mobileScene, setMobileScene] = useState(true);
  const [chatChannel, setChatChannel] = useState<'chat' | 'call'>('chat');
  const [talkingSlot, setTalkingSlot] = useState<'mentor' | 'support'>(
    'support',
  );

  const run = useMemo<ShiftRun>(
    () => ({
      runId: 'ui-lab-preview',
      taskId: ctx.seed.id,
      title: ctx.seed.title,
      goal: ctx.seed.goal,
      role: ctx.seed.player_role,
      scene: ctx.seed.situation,
      cast: ctx.seed.cast.map((c) => ({
        slot: c.slot,
        name: c.name,
        relation: c.relation,
      })),
      glossary: ctx.seed.glossary,
      paused: preset === 'paused',
      ended: preset === 'ended',
      occupationCode: 'SWE_BACKEND',
      levelNo: 3,
      enrolmentId: null,
    }),
    [ctx, preset],
  );

  const scene = useMemo<SceneView>(() => {
    const base = shift.initialState(ctx);
    base.points = pointsUsed;
    base.opened = [...openedDocs];
    base.facts = [
      { id: 'f1', at: 0 },
      { id: 'f3', at: 0 },
      { id: 'f4', at: 2 },
      { id: 'f8', at: 4 },
      { id: 'f11', at: 5 },
      { id: 'f15', at: 6 },
    ];
    const reminderTime = '11:10';
    base.promises = [
      {
        id: 'p-lab-1',
        to: 'support',
        channel: 'chat',
        dueAt: shift.pointAt(
          reminderTime,
          ctx.seed.clock.start,
          ctx.pack.minutes_per_point,
        ),
        madeAt: 3,
        status: preset === 'ended' ? 'carried' : 'open',
        label: 'Gửi danh sách đơn tạm thời cho chị Linh trước ' + reminderTime,
      },
      {
        id: 'p-lab-2',
        to: 'mentor',
        channel: 'meet',
        madeAt: 1,
        status: 'kept',
        label: 'Kiểm tra log API và bảng theo dõi CSDL trước khi sửa code',
      },
    ];
    base.presence = {
      mentor: 'Đang rà release 14:00',
      support: 'Đang trực điện thoại khách sỉ',
    };
    const patch = ctx.seed.artefacts.find(({ id }) => id === 'ban_va');
    const staging = ctx.seed.artefacts.find(({ id }) => id === stagingTarget);
    const patchFlags = new Set<string>();
    for (const tick of savedPatchTicks ?? []) {
      const flag = patch?.tick_flags[tick];
      if (flag) patchFlags.add(flag);
    }
    const stagingBranch = staging?.branches?.find(({ if: condition }) =>
      shift.matches(condition, patchFlags),
    );
    if (stagingRan) base.flags.push('staging_da_chay');

    base.artefacts = {
      log_staging: {
        fields: {},
        ticks: [],
        status: 'saved',
        flags: [],
        lines: stagingBranch?.lines ?? [],
      },
      xuat_file: {
        fields: {},
        ticks: [],
        status: 'saved',
        flags: [],
        lines: ['MP-0042_lich_su_don.xlsx · 900 đơn · đã gửi chị Linh'],
      },
    };
    for (const [artefactId, draft] of Object.entries(drafts)) {
      base.artefacts[artefactId] = {
        fields: draft.fields,
        ticks: draft.ticks,
        status: 'saved',
        flags: [],
      };
    }
    if (hasSuspended) {
      base.suspended = { key: 'viet_ban_va', remaining: 1 };
    }

    if (preset === 'stage_talk') {
      base.conversation = {
        id: 'conv-stage',
        slots: ['mentor'],
        channel: 'meet',
        openedAt: pointsUsed,
        byNpc: false,
        turns: 1,
      };
      base.await = { kind: 'conversation', conversation: 'conv-stage' };
    } else if (preset === 'chat_1on1' || preset === 'call_active') {
      const channel = preset === 'call_active' ? 'call' : chatChannel;
      base.conversation = {
        id: `conv-${talkingSlot}-${channel}`,
        slots: [talkingSlot],
        channel,
        openedAt: pointsUsed,
        byNpc: false,
        turns: 2,
      };
      base.await = {
        kind: 'conversation',
        conversation: base.conversation.id,
      };
    } else if (preset === 'timed_choice') {
      base.activeNode = 'n1';
      base.await = { kind: 'node_choice', node: 'n1' };
    } else if (preset === 'confirm_end') {
      base.activeNode = 'n3';
      base.await = { kind: 'confirm_end', node: 'n3', action: 'ket_thuc_ca' };
    } else if (preset === 'ended') {
      base.ended = true;
      base.await = { kind: 'ended' };
    } else {
      base.await = { kind: 'phase' };
    }

    const built = shift.sceneView(base, ctx);
    // Đảm bảo luôn có ví dụ cả thẻ việc bật lẫn thẻ việc bị khoá có lý do để tiện chỉnh CSS.
    const actions = built.actions.map((action) => {
      if (action.key === 'rewrite_patch' && !patchSaved)
        return {
          ...action,
          enabled: false,
          reason: 'Chưa có bản vá.',
        };
      if (action.key === 'write_patch' && patchSaved)
        return {
          ...action,
          enabled: false,
          reason: 'Đã lưu bản vá.',
        };
      if (action.key === 'deploy_prod_action' && !action.enabled) {
        return {
          ...action,
          enabled: false,
          reason: 'Chưa có kết quả staging.',
        };
      }
      return { ...action, enabled: true, reason: undefined };
    });

    return {
      ...built,
      actions,
      hintsUsed,
      paused: preset === 'paused',
      pendingTurnId: null,
    };
  }, [
    chatChannel,
    ctx,
    drafts,
    hasSuspended,
    hintsUsed,
    openedDocs,
    pointsUsed,
    patchSaved,
    preset,
    savedPatchTicks,
    stagingRan,
    talkingSlot,
  ]);

  const stagingLines = scene.documents.find(
    ({ id }) => id === stagingTarget,
  )?.lines;
  useEffect(() => {
    if (!terminalOpen || terminalRun === null) return;
    const timer = window.setTimeout(() => {
      setStagingResult({ revision: terminalRun, lines: stagingLines ?? [] });
      setTerminalRun(null);
    }, 550);
    return () => window.clearTimeout(timer);
  }, [stagingLines, terminalOpen, terminalRun]);

  const notesAdapter = useMemo<NotebookNotesAdapter>(
    () => ({
      data: notes,
      add: (text, color) => {
        setNotes((prev) => [
          ...prev,
          {
            id: `lab-note-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
            text,
            color,
            at: new Date().toISOString(),
          },
        ]);
      },
      update: (id, patch) => {
        setNotes((prev) =>
          prev.map((item) =>
            item.id === id
              ? { ...item, text: patch.text, color: patch.color }
              : item,
          ),
        );
      },
      remove: (ids) => {
        const drop = new Set(ids);
        setNotes((prev) => prev.filter((item) => !drop.has(item.id)));
      },
    }),
    [notes],
  );

  const openShortcutWindow = (id: string) => {
    setSampleFormat(null);
    setExpanded(false);
    if (id === exportTarget) {
      setActiveWindow(exportWindow);
      return;
    }
    if (id === stagingTarget) {
      setTerminalRun(null);
      setActiveWindow((current) =>
        current?.kind === 'terminal' ? current : stagingTerminal,
      );
      return;
    }
    const artefact = ctx.seed.artefacts.find((item) => item.id === id);
    if (!artefact) return;
    if (artefact.kind === 'form') {
      const form = buildFormFromSeed(ctx, id, drafts[id]);
      if (!form) return;
      if (form.view?.type === 'channel') {
        setTab('people');
        setMobileScene(false);
      }
      setActiveWindow({
        id: form.id,
        title: form.view?.type === 'mail' ? 'Soạn email' : form.title,
        type: form.view?.type,
        kind: 'editor',
        form,
        submitLabel: submitLabelOf(form),
      });
      return;
    }
    if (artefact.kind === 'document' && !openedDocs.includes(id)) {
      setOpenedDocs((prev) => [...prev, id]);
    }
    setActiveWindow({
      id: artefact.id,
      title: artefact.title,
      type: artefact.view?.type,
      kind: 'document',
    });
  };

  const applyPreset = (next: LabPreset) => {
    setPreset(next);
    setIntroOpen(false);
    if (next === 'chat_1on1') {
      setTalkingSlot('support');
      setChatChannel('chat');
      setActiveWindow(null);
      setTab('people');
      setMobileScene(false);
    } else if (next === 'call_active') {
      setTalkingSlot('support');
      setChatChannel('call');
      setActiveWindow(null);
      setTab('people');
      setMobileScene(false);
    } else if (next === 'channel_suco') {
      setPreset('phase');
      openShortcutWindow('tin_su_co');
    } else {
      if (activeWindow?.type === 'channel') setActiveWindow(null);
      setMobileScene(true);
    }
  };

  const resetLab = () => {
    setDrafts({});
    setSavedPatchTicks(null);
    setStagingResult(undefined);
    setDeployed(false);
    setTerminalRun(null);
    setPreset('phase');
    setIntroOpen(false);
    setPointsUsed(8);
    setQueuedBeats(0);
    setAiWaiting(false);
    setErrorBanner(false);
    setHasSuspended(false);
    setSampleFormat(null);
    setActiveWindow(null);
    setExpanded(false);
    setOpenedDocs(['wiki', 'log_api', 'bang_theo_doi_csdl', 'code_api']);
    setLines(INITIAL_LINES);
    setHintsUsed(0);
    setNotes(INITIAL_NOTES);
    setTab('work');
    setMobileScene(true);
  };

  const handlePickAction = (action: SceneView['actions'][number]) => {
    if (
      action.kind === 'talk' &&
      (action.target === 'mentor' || action.target === 'support')
    ) {
      const nextChannel = action.key.includes('goi') ? 'call' : 'chat';
      setTalkingSlot(action.target);
      setChatChannel(nextChannel);
      setPreset(nextChannel === 'call' ? 'call_active' : 'chat_1on1');
      setActiveWindow(null);
      setTab('people');
      setMobileScene(false);
      return;
    }
    if (action.kind === 'trigger') {
      const node = ctx.seed.nodes.find((item) => item.id === action.target);
      if (node?.format === 'artefact' && node.artefact)
        openShortcutWindow(node.artefact);
      return;
    }
    if (action.target) {
      openShortcutWindow(action.target);
      return;
    }
    if (action.kind === 'end' || action.key.includes('ket_thuc')) {
      setPreset('confirm_end');
      setActiveWindow(null);
    }
  };

  const handleSend = async (input: TurnInput): Promise<boolean> => {
    if (input.kind === 'say') {
      const channel = scene.conversation?.channel ?? 'meet';
      const context = scene.conversation
        ? 'conv:' + scene.conversation.id
        : 'ui-lab';
      const speakerSlot =
        (scene.conversation?.people[0]?.slot as 'mentor' | 'support') ??
        'mentor';
      setLines((prev) => {
        const seq = prev.length + 1;
        return [
          ...prev,
          {
            seq,
            at: pointsUsed,
            kind: 'player',
            speaker: 'player',
            channel,
            context,
            text: input.text,
          },
          {
            seq: seq + 1,
            at: pointsUsed,
            kind: 'npc',
            speaker: speakerSlot,
            expression: 'binh_thuong',
            channel,
            context,
            text:
              speakerSlot === 'support'
                ? 'Chị ghi nhận rồi nha em, có thêm kết quả chạy thử thì báo chị liền!'
                : 'Hướng đó hợp lý đó em. Nhớ kiểm kỹ trường hợp app 2.x của khách sỉ trước khi gửi anh duyệt.',
          },
        ];
      });
      return true;
    }
    if (input.kind === 'switch_channel') {
      setChatChannel(input.channel);
      setPreset(input.channel === 'call' ? 'call_active' : 'chat_1on1');
      return true;
    }
    if (input.kind === 'end_conversation' || input.kind === 'cancel_end') {
      setPreset('phase');
      return true;
    }
    if (input.kind === 'confirm_end') {
      setPreset('ended');
      return true;
    }
    if (input.kind === 'choose') {
      setLines((prev) => [
        ...prev,
        {
          seq: prev.length + 1,
          at: pointsUsed,
          kind: 'player',
          speaker: 'player',
          channel: 'call',
          context: 'ui-lab',
          text: `(Đã chọn phương án ${input.option.toUpperCase()} trong UI Lab)`,
        },
      ]);
      setPreset('phase');
      return true;
    }
    if (input.kind === 'hint') {
      setHintsUsed((count) => count + 1);
      setLines((prev) => [
        ...prev,
        {
          seq: prev.length + 1,
          at: pointsUsed,
          kind: 'scene',
          speaker: 'canh',
          context: 'ui-lab',
          text: '[Gợi ý thử nghiệm] So sánh số dòng đơn trả về với số lần hỏi CSDL trong Log API lịch sử đơn.',
        },
      ]);
    }
    return true;
  };

  const looks = castCharacters(run.cast);
  const locked = queuedBeats > 0 || aiWaiting;
  const liveReplySeconds = useLiveReplyClock({
    conversation: scene.conversation,
    turn: lines.length,
    running:
      scene.await.kind === 'conversation' &&
      !locked &&
      !scene.paused &&
      !introOpen,
    onExpire: () => void handleSend({ kind: 'end_conversation' }),
  });
  const waitingLabel = aiWaiting ? 'Đang soạn lời…' : null;
  const blocked = blockedReason(scene, locked);
  const phoneChannel = scene.conversation?.channel ?? scene.node?.channel;
  const phoneActive =
    phoneChannel === 'chat' ||
    phoneChannel === 'group' ||
    phoneChannel === 'call';
  const phoneEditor =
    activeWindow?.kind === 'editor' && activeWindow.type === 'channel';
  const desktopOverlay = Boolean(
    (activeWindow && !phoneEditor) || sampleFormat !== null,
  );
  const showWorkbench = phoneEditor || (!mobileScene && !desktopOverlay);

  const reminders = useShiftReminders(run.runId, scene);
  const badges: TabBadges = {
    notebook: urgentPromises(scene) + reminders.dueCount,
    people: phoneActive ? 0 : 1,
  };

  const currentBeat = useMemo(() => {
    if (phoneActive) {
      const phoneBeat = [...lines]
        .reverse()
        .find((line) => line.kind === 'npc' || line.kind === 'scene');
      return phoneBeat ?? lines[lines.length - 1] ?? null;
    }
    const stageBeat = [...lines]
      .reverse()
      .find(
        (line) =>
          (line.kind === 'npc' || line.kind === 'scene') &&
          (!line.channel || line.channel === 'meet'),
      );
    return stageBeat ?? lines[lines.length - 1] ?? null;
  }, [lines, phoneActive]);

  const viewingDocument =
    activeWindow?.kind === 'document'
      ? scene.documents.find((item) => item.id === activeWindow.id)
      : undefined;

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
        lines: lines.filter(
          (line) =>
            line.kind === 'system' ||
            (line.kind === 'player' && line.channel === 'group'),
        ),
        botNames: new Map(scene.bots.map((b) => [b.id, b.name])),
        glossary: scene.glossary,
        clock: scene.clock,
      }
    : undefined;

  const closeSample = () => {
    setSampleFormat(null);
    setTab('docs');
    setMobileScene(false);
    requestAnimationFrame(() => sampleTrigger.current?.focus());
  };

  const viewer = activeWindow ? (
    <DocumentPane
      entry={activeWindow}
      variant={phoneEditor ? 'phone' : 'desktop'}
      subtitle={phoneEditor ? channelSubtitle : undefined}
      expanded={expanded}
      onToggleExpand={() => setExpanded((v) => !v)}
      onClose={() => {
        setTerminalRun(null);
        setActiveWindow(null);
      }}
      backLabel={desktopOverlay ? 'Đóng' : tabLabel(tab)}
      mobileBackLabel={
        desktopOverlay ? 'Đóng' : mobileScene ? 'Cảnh' : tabLabel(tab)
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
                disabled={false}
                onPick={handlePickAction}
              />
            ))}
          </>
        ) : undefined
      }
    >
      {activeWindow.kind === 'terminal' ? (
        <TerminalLauncher
          busy={terminalRun !== null}
          points={
            scene.actions.find(({ key }) => key === 'run_staging')?.points ?? 0
          }
          result={stagingResult}
          deployed={deployed}
          deployment={{
            points:
              scene.actions.find(({ target }) => target === productionTarget)
                ?.points ?? 0,
            enabled: stagingRan,
            onRun: () => setDeployed(true),
          }}
          onRun={() => setTerminalRun((stagingResult?.revision ?? 0) + 1)}
        />
      ) : activeWindow.kind === 'order-export' ? (
        <OrderExport
          sent={Boolean(activeWindow.sent)}
          points={2}
          onExport={() => setActiveWindow({ ...exportWindow, sent: true })}
        />
      ) : activeWindow.kind === 'sent-mail' ? (
        <MailReceipt
          mail={activeWindow.mail}
          onClose={() => setActiveWindow(null)}
        />
      ) : activeWindow.kind === 'document' ? (
        viewingDocument && (
          <DocumentViewer key={activeWindow.id} document={viewingDocument} />
        )
      ) : (
        <>
          {errorBanner && (
            <p role="alert" className="desktop-error">
              Mô phỏng lỗi kết nối khi gửi biểu mẫu. Bản nháp vẫn được giữ
              nguyên.
            </p>
          )}
          <ArtefactEditor
            form={
              buildFormFromSeed(
                ctx,
                activeWindow.form.id,
                drafts[activeWindow.form.id],
              ) ?? activeWindow.form
            }
            onDraftChange={(draft) => {
              setDrafts((prev) => {
                const next = { ...prev };
                if (draft) next[activeWindow.form.id] = draft;
                else delete next[activeWindow.form.id];
                return next;
              });
            }}
            busy={aiWaiting}
            submitLabel={activeWindow.submitLabel}
            onSubmit={async (fields, ticks) => {
              if (errorBanner) return;
              if (activeWindow.type === 'patch') setSavedPatchTicks(ticks);
              setDrafts((prev) => ({
                ...prev,
                [activeWindow.form.id]: { fields, ticks },
              }));
              if (activeWindow.type === 'channel' && fields.noi_dung?.trim()) {
                setLines((prev) => [
                  ...prev,
                  {
                    seq: prev.length + 1,
                    at: pointsUsed,
                    kind: 'player',
                    speaker: 'player',
                    channel: 'group',
                    context: 'ui-lab',
                    text: fields.noi_dung.trim(),
                  },
                ]);
              } else {
                const mail = toSentMail(activeWindow.form, fields);
                if (mail) {
                  setActiveWindow({
                    id: 'receipt:' + activeWindow.id,
                    kind: 'sent-mail',
                    type: 'mail',
                    title: 'Email đã gửi',
                    mail,
                  });
                  setDrafts((current) => {
                    const next = { ...current };
                    delete next[activeWindow.form.id];
                    return next;
                  });
                } else {
                  setActiveWindow(null);
                }
              }
            }}
            onCancel={() => setActiveWindow(null)}
            channelFeed={channelFeed}
          />
        </>
      )}
    </DocumentPane>
  ) : null;

  const composer = (
    <Composer
      scene={scene}
      busy={false}
      locked={locked}
      onSend={handleSend}
      onOpenNode={(node) => {
        if (node.form) openShortcutWindow(node.form.id);
      }}
      spoken={currentBeat?.text ?? null}
      liveReplySeconds={liveReplySeconds}
      clockHeld={holdClock}
      phone={phoneActive}
    />
  );

  const openTab = (next: WorkbenchTab) => {
    setTab(next);
    setMobileScene(false);
  };

  const reply =
    preset === 'paused' ? (
      <div className="rounded-2xl border-[3px] border-toon-ink bg-[#ffe4a3] p-4 shadow-toon-sm">
        <p className="font-toon text-lg font-extrabold text-toon-ink">
          Ca làm tạm dừng
        </p>
        <p className="mt-1 text-sm font-semibold text-toon-ink-soft">
          Chưa gọi được mô hình dẫn truyện. Tiến độ của bạn vẫn được giữ nguyên,
          không mất gì.
        </p>
        <ToonButton
          size="sm"
          className="mt-3"
          leftIcon={<CirclePause size={15} strokeWidth={2.6} />}
          onClick={() => setPreset('phase')}
        >
          Thử tiếp tục
        </ToonButton>
      </div>
    ) : (locked && !(phoneActive && scene.mode === 'conversation')) ||
      scene.mode === 'confirm_end' ? null : scene.ended ? (
      <EndCard onNext={() => setPreset('phase')} />
    ) : scene.mode === 'phase' ? (
      <PhaseCard onTab={openTab} />
    ) : (
      composer
    );

  const trayOpen = errorBanner || !!reply || (queuedBeats > 0 && !scene.paused);
  const maybeAutoClose = () => {
    if (autoCloseOnPick) toggleSidebar(false);
  };

  return (
    <div
      className="theme-toon toon-dots relative flex h-dvh flex-col overflow-hidden"
      style={{ '--autoplay-bar-h': '0px' } as React.CSSProperties}
    >
      <aside
        aria-label="Bảng điều khiển UI Lab"
        className={cn(
          'fixed inset-y-0 left-0 z-50 flex w-80 max-w-[calc(100vw-3.25rem)] transition-transform duration-200 ease-out',
          labBarOpen ? 'translate-x-0' : '-translate-x-full',
        )}
      >
        <div
          inert={!labBarOpen || undefined}
          className="flex h-full w-full flex-col border-r-[3px] border-toon-ink bg-[#201c19] text-[#fffaf0] shadow-[8px_0_28px_rgba(0,0,0,0.42)]"
        >
          <div className="flex shrink-0 items-center justify-between gap-2 border-b-2 border-[#38312b] px-3.5 py-3">
            <span className="inline-flex items-center gap-1.5 rounded-lg border-2 border-toon-ink bg-toon-mustard px-2.5 py-1 font-toon text-xs font-extrabold text-toon-ink">
              <SlidersHorizontal size={13} strokeWidth={2.8} aria-hidden />
              UI LAB · TỰ DO TƯƠNG TÁC
            </span>
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={resetLab}
                title="Đặt lại toàn bộ trạng thái mẫu"
                className="inline-flex items-center gap-1 rounded-lg border border-[#4a433c] bg-[#2d2823] px-2 py-1 font-toon text-xs font-bold text-[#f7ecd6] hover:border-[#fffaf0]"
              >
                <RotateCcw size={12} aria-hidden />
                Đặt lại
              </button>
              <button
                type="button"
                onClick={() => toggleSidebar(false)}
                aria-label="Thu gọn sidebar UI Lab"
                title="Thu gọn (Esc)"
                className="inline-flex size-7 items-center justify-center rounded-lg border border-[#4a433c] bg-[#2d2823] text-[#f7ecd6] hover:border-[#fffaf0]"
              >
                <ChevronLeft size={15} strokeWidth={2.6} aria-hidden />
              </button>
            </div>
          </div>

          <div className="min-h-0 flex-1 space-y-4 overflow-y-auto px-3.5 py-3">
            <div className="space-y-2">
              <p className="flex items-center justify-between text-[11px] font-extrabold tracking-wide text-[#d8cbb8] uppercase">
                <span>Cảnh sân khấu</span>
                <label className="inline-flex cursor-pointer items-center gap-1.5 font-sans text-[11px] font-semibold normal-case text-[#c4b5a2]">
                  <input
                    type="checkbox"
                    checked={autoCloseOnPick}
                    onChange={(e) => setAutoCloseOnPick(e.target.checked)}
                    className="size-3.5 accent-[#f0b63c]"
                  />
                  Tự trượt ẩn khi chọn
                </label>
              </p>
              <div className="grid grid-cols-2 gap-1.5">
                {PRESET_BUTTONS.map((item) => {
                  const active =
                    item.id === 'channel_suco'
                      ? phoneEditor
                      : !phoneEditor && preset === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        applyPreset(item.id);
                        maybeAutoClose();
                      }}
                      className={cn(
                        'rounded-xl border px-2.5 py-1.5 text-left font-toon text-xs font-bold transition-colors',
                        active
                          ? 'border-toon-mustard bg-toon-mustard text-toon-ink'
                          : 'border-[#4a433c] bg-[#2d2823] text-[#f7ecd6] hover:border-[#a69b8d]',
                      )}
                    >
                      {item.label}
                    </button>
                  );
                })}
                <button
                  type="button"
                  onClick={() => {
                    setIntroOpen((v) => !v);
                    maybeAutoClose();
                  }}
                  className={cn(
                    'rounded-xl border px-2.5 py-1.5 text-left font-toon text-xs font-bold transition-colors',
                    introOpen
                      ? 'border-toon-sky bg-toon-sky text-toon-ink'
                      : 'border-[#4a433c] bg-[#2d2823] text-[#f7ecd6] hover:border-[#a69b8d]',
                  )}
                >
                  Màn đầu ca (Intro)
                </button>
              </div>
            </div>

            <div className="space-y-2 border-t border-[#38312b] pt-3.5">
              <p className="inline-flex items-center gap-1.5 text-[11px] font-extrabold tracking-wide text-[#d8cbb8] uppercase">
                <Monitor size={12} aria-hidden />
                Màn hình PC (JOBQUEST · PC)
              </p>
              <button
                type="button"
                onClick={() => {
                  setActiveWindow(null);
                  setSampleFormat(null);
                  maybeAutoClose();
                }}
                className={cn(
                  'w-full rounded-xl border px-2.5 py-1.5 text-left font-toon text-xs font-bold transition-colors',
                  !activeWindow && sampleFormat === null
                    ? 'border-toon-mint bg-toon-mint text-toon-ink'
                    : 'border-[#4a433c] bg-[#2d2823] text-[#f7ecd6] hover:border-[#a69b8d]',
                )}
              >
                Sân khấu (Đóng PC)
              </button>

              <p className="pt-1 text-[11px] font-bold text-[#a89b89]">
                Tài liệu đọc
              </p>
              <div className="grid grid-cols-2 gap-1.5">
                {WINDOW_SHORTCUTS.filter((w) => w.group === 'doc').map(
                  (win) => {
                    const active = activeWindow?.id === win.id;
                    return (
                      <button
                        key={win.id}
                        type="button"
                        onClick={() => {
                          openShortcutWindow(win.id);
                          maybeAutoClose();
                        }}
                        className={cn(
                          'rounded-xl border px-2.5 py-1.5 text-left font-toon text-xs font-bold transition-colors',
                          active
                            ? 'border-toon-mustard bg-toon-mustard text-toon-ink'
                            : 'border-[#4a433c] bg-[#2d2823] text-[#f7ecd6] hover:border-[#a69b8d]',
                        )}
                      >
                        {win.label}
                      </button>
                    );
                  },
                )}
              </div>

              <p className="pt-1 text-[11px] font-bold text-[#a89b89]">
                Kết quả &amp; Biểu mẫu tương tác
              </p>
              <div className="grid grid-cols-2 gap-1.5">
                {WINDOW_SHORTCUTS.filter((w) => w.group !== 'doc').map(
                  (win) => {
                    const active = activeWindow?.id === win.id;
                    return (
                      <button
                        key={win.id}
                        type="button"
                        onClick={() => {
                          openShortcutWindow(win.id);
                          maybeAutoClose();
                        }}
                        className={cn(
                          'rounded-xl border px-2.5 py-1.5 text-left font-toon text-xs font-bold transition-colors',
                          active
                            ? 'border-toon-mustard bg-toon-mustard text-toon-ink'
                            : win.group === 'form'
                              ? 'border-[#5b4d6e] bg-[#2d2638] text-[#e9e3f8] hover:border-toon-lilac'
                              : 'border-[#3b5949] bg-[#213329] text-[#d6f5e3] hover:border-toon-mint',
                        )}
                      >
                        {win.label}
                      </button>
                    );
                  },
                )}
              </div>
            </div>

            <div className="space-y-2 border-t border-[#38312b] pt-3.5">
              <p className="inline-flex items-center gap-1.5 text-[11px] font-extrabold tracking-wide text-[#d8cbb8] uppercase">
                <Zap size={12} aria-hidden />
                Năng lượng &amp; Đồng hồ
              </p>
              <div className="grid grid-cols-2 gap-1.5">
                {ENERGY_PRESETS.map((ep) => (
                  <button
                    key={ep.pointsUsed}
                    type="button"
                    onClick={() => setPointsUsed(ep.pointsUsed)}
                    className={cn(
                      'rounded-xl border px-2.5 py-1.5 text-left text-xs font-bold transition-colors',
                      pointsUsed === ep.pointsUsed
                        ? 'border-toon-mustard bg-toon-mustard text-toon-ink'
                        : 'border-[#4a433c] bg-[#2d2823] text-[#d8cbb8] hover:text-white',
                    )}
                  >
                    {ep.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2 border-t border-[#38312b] pt-3.5">
              <p className="inline-flex items-center gap-1.5 text-[11px] font-extrabold tracking-wide text-[#d8cbb8] uppercase">
                <Sparkles size={12} aria-hidden />
                Trạng thái phụ
              </p>
              <div className="grid grid-cols-2 gap-1.5">
                {preset === 'timed_choice' && (
                  <button
                    type="button"
                    onClick={() => setHoldClock((v) => !v)}
                    className={cn(
                      'col-span-2 rounded-xl border px-2.5 py-1.5 text-left text-xs font-bold',
                      holdClock
                        ? 'border-toon-sky bg-toon-sky text-toon-ink'
                        : 'border-[#4a433c] bg-[#2d2823] text-[#d8cbb8]',
                    )}
                  >
                    {holdClock ? 'Đang giữ đồng hồ 40s' : 'Đếm ngược thật'}
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setQueuedBeats((q) => (q > 0 ? 0 : 2))}
                  className={cn(
                    'rounded-xl border px-2.5 py-1.5 text-left text-xs font-bold',
                    queuedBeats > 0
                      ? 'border-toon-sky bg-toon-sky text-toon-ink'
                      : 'border-[#4a433c] bg-[#2d2823] text-[#d8cbb8]',
                  )}
                >
                  Hiện hết ({queuedBeats})
                </button>
                <button
                  type="button"
                  onClick={() => setAiWaiting((v) => !v)}
                  className={cn(
                    'rounded-xl border px-2.5 py-1.5 text-left text-xs font-bold',
                    aiWaiting
                      ? 'border-toon-sky bg-toon-sky text-toon-ink'
                      : 'border-[#4a433c] bg-[#2d2823] text-[#d8cbb8]',
                  )}
                >
                  AI đang gõ
                </button>
                <button
                  type="button"
                  onClick={() => setErrorBanner((v) => !v)}
                  className={cn(
                    'rounded-xl border px-2.5 py-1.5 text-left text-xs font-bold',
                    errorBanner
                      ? 'border-toon-coral bg-toon-coral text-white'
                      : 'border-[#4a433c] bg-[#2d2823] text-[#d8cbb8]',
                  )}
                >
                  Lỗi đỏ
                </button>
                <button
                  type="button"
                  onClick={() => setHasSuspended((v) => !v)}
                  className={cn(
                    'rounded-xl border px-2.5 py-1.5 text-left text-xs font-bold',
                    hasSuspended
                      ? 'border-toon-mustard bg-toon-mustard text-toon-ink'
                      : 'border-[#4a433c] bg-[#2d2823] text-[#d8cbb8]',
                  )}
                >
                  Việc dở dang
                </button>
                <button
                  type="button"
                  onClick={() => setShowAiBadge((v) => !v)}
                  className={cn(
                    'col-span-2 rounded-xl border px-2.5 py-1.5 text-left text-xs font-bold',
                    showAiBadge
                      ? 'border-toon-lilac bg-toon-lilac text-toon-ink'
                      : 'border-[#4a433c] bg-[#2d2823] text-[#d8cbb8]',
                  )}
                >
                  Nhãn AI trên HUD (chế độ Live)
                </button>
              </div>
            </div>
          </div>

          <div className="shrink-0 border-t-2 border-[#38312b] px-3.5 py-2.5">
            <Link
              to="/design"
              className="flex w-full items-center justify-center gap-1.5 rounded-xl border border-[#4a433c] bg-[#2d2823] px-3 py-1.5 font-toon text-xs font-bold text-toon-sky hover:border-toon-sky"
            >
              <Palette size={13} aria-hidden />
              Mở trang Design Kit (/design)
            </Link>
          </div>
        </div>

        <button
          type="button"
          onClick={() => toggleSidebar()}
          aria-expanded={labBarOpen}
          aria-label={labBarOpen ? 'Đóng bảng UI Lab' : 'Mở bảng UI Lab'}
          title={labBarOpen ? 'Trượt ẩn UI Lab (Esc)' : 'Mở bảng UI Lab'}
          className="absolute bottom-6 left-full flex flex-col items-center gap-1 rounded-r-2xl border-y-[3px] border-r-[3px] border-toon-ink bg-toon-mustard px-2 py-2.5 font-toon text-[11px] font-extrabold text-toon-ink shadow-toon-sm transition-colors hover:bg-[#f6c453] focus-visible:outline-none focus-visible:shadow-toon-focus"
        >
          <SlidersHorizontal size={14} strokeWidth={2.7} aria-hidden />
          <span className="[writing-mode:vertical-rl]">UI LAB</span>
          {labBarOpen ? (
            <ChevronLeft size={14} strokeWidth={2.8} aria-hidden />
          ) : (
            <ChevronRight size={14} strokeWidth={2.8} aria-hidden />
          )}
        </button>
      </aside>

      <div className="contents" inert={introOpen || undefined}>
        <Hud
          goal={run.goal}
          title={shiftDisplayTitle(run.taskId, run.title)}
          scene={scene}
          backTo="/design"
          onHint={() => void handleSend({ kind: 'hint' })}
          hintDisabled={locked || scene.ended}
          aiLabel={showAiBadge ? 'Lời nhân vật do AI dẫn dắt' : undefined}
        />

        <div className="relative mx-auto flex min-h-0 w-full max-w-[1600px] flex-1 lg:gap-3 lg:p-3">
          <main
            className={cn(
              '@container relative flex min-w-0 flex-1 flex-col overflow-hidden bg-toon-cream lg:rounded-[20px] lg:border-[3px] lg:border-toon-ink lg:shadow-toon',
              showWorkbench && 'max-lg:hidden',
            )}
          >
            {scene.conversation && !phoneActive && (
              <div className="pointer-events-none absolute inset-x-0 top-3 z-30 flex justify-end pl-44 pr-3 @md:pl-56 @md:pr-5">
                <p className="inline-flex max-w-full items-center gap-2 rounded-full border-[2.5px] border-toon-ink bg-toon-paper py-1 pl-1.5 pr-3.5 text-sm font-bold text-toon-ink shadow-toon-sm">
                  <span className="flex -space-x-2">
                    {scene.conversation.people.map((p) => {
                      const look = looks.get(p.slot);
                      return look ? (
                        <Avatar
                          key={p.slot}
                          src={look.src}
                          color={look.color}
                          size={30}
                        />
                      ) : null;
                    })}
                  </span>
                  <Users size={15} strokeWidth={2.6} aria-hidden />
                  <span className="truncate">
                    Đang trò chuyện với{' '}
                    {scene.conversation.people
                      .map((person) => {
                        const status = scene.cast.find(
                          (cast) => cast.slot === person.slot,
                        )?.status;
                        return status
                          ? `${person.name} (${status})`
                          : person.name;
                      })
                      .join(', ')}
                  </span>
                </p>
              </div>
            )}

            <Stage
              run={run}
              clock={scene.clock}
              phone={phoneActive}
              lines={lines}
              bots={scene.bots}
              castStatus={scene.cast}
              glossary={scene.glossary}
              inactive={introOpen}
              current={currentBeat}
              queued={queuedBeats}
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
                scene.mode === 'phase' || scene.await.kind === 'node_choice'
              }
              onAdvance={() => setQueuedBeats((q) => Math.max(0, q - 1))}
              clockHeld={holdClock}
              footer={
                !phoneActive &&
                trayOpen && (
                  <div className="flex flex-col gap-2.5">
                    {errorBanner && (
                      <p
                        role="alert"
                        className="rounded-xl border-[2.5px] border-toon-ink bg-toon-coral-light px-3 py-2 text-sm font-bold text-toon-ink"
                      >
                        Không kết nối được máy chủ thử nghiệm. Vui lòng kiểm tra
                        lại mạng hoặc thử gửi lại.
                      </p>
                    )}
                    {reply}
                    {queuedBeats > 0 && !scene.paused && (
                      <p className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-center text-sm font-bold text-toon-ink-soft">
                        Bấm vào hộp thoại hoặc nhấn Space để nghe tiếp.
                        {queuedBeats > 1 && (
                          <button
                            type="button"
                            onClick={() => setQueuedBeats(0)}
                            className="rounded-full border-[2.5px] border-toon-ink bg-toon-paper px-3 py-0.5 font-toon text-sm font-bold text-toon-ink shadow-toon-sm hover:shadow-toon focus-visible:outline-none focus-visible:shadow-toon-focus"
                          >
                            Hiện hết ({queuedBeats})
                          </button>
                        )}
                      </p>
                    )}
                  </div>
                )
              }
            />
            {scene.mode === 'confirm_end' && !scene.paused && composer}
            {desktopOverlay && (
              <div className="absolute inset-0 z-40 flex flex-col bg-toon-ink/35 p-2 backdrop-blur-[2px] sm:p-3.5">
                {sampleFormat === null ? (
                  viewer
                ) : formats[sampleFormat][3] === 'pc' ? (
                  <DocumentPane
                    entry={{
                      id: `sample-${sampleFormat}`,
                      title: formats[sampleFormat][2],
                      type: formats[sampleFormat][4],
                    }}
                    onClose={closeSample}
                    backLabel="Tài liệu"
                  >
                    <PcDocument key={sampleFormat} format={sampleFormat} />
                  </DocumentPane>
                ) : (
                  <PaperDocument
                    key={sampleFormat}
                    format={sampleFormat}
                    onClose={closeSample}
                  />
                )}
              </div>
            )}
          </main>

          <Workbench
            tab={tab}
            onTab={setTab}
            badges={badges}
            viewer={null}
            className={cn(
              'overflow-hidden bg-toon-cream max-lg:flex-1 lg:shrink-0 lg:rounded-[20px] lg:border-[3px] lg:border-toon-ink lg:shadow-toon',
              WORKBENCH_DESKTOP_WIDTH,
              !showWorkbench && 'max-lg:hidden',
            )}
          >
            {tab === 'work' ? (
              <WorkPanel
                activeKey={
                  activeWindow?.kind === 'terminal'
                    ? 'run_staging'
                    : activeWindow?.kind === 'order-export'
                      ? 'xuat_file_action'
                      : activeWindow?.id === 'email_an'
                        ? 'gui_anh_an'
                        : activeWindow?.id === 'ghi_chu_su_co'
                          ? 'chot_nguyen_nhan'
                          : undefined
                }
                scene={scene}
                blocked={blocked}
                busy={false}
                onPick={handlePickAction}
              />
            ) : tab === 'people' ? (
              <PhonePanel
                run={run}
                scene={scene}
                lines={lines}
                current={currentBeat}
                queued={queuedBeats}
                waiting={waitingLabel}
                busy={locked}
                blocked={blocked}
                clockHeld={holdClock && scene.await.kind === 'node_choice'}
                liveReplySeconds={liveReplySeconds}
                footer={reply}
                editor={phoneEditor ? viewer : null}
                onAdvance={() => setQueuedBeats((q) => Math.max(0, q - 1))}
                onEnd={() => void handleSend({ kind: 'end_conversation' })}
                onPick={handlePickAction}
                onSwitchChannel={(channel) =>
                  void handleSend({ kind: 'switch_channel', channel })
                }
              />
            ) : tab === 'docs' ? (
              <DocsPanel
                scene={scene}
                blocked={blocked}
                busy={false}
                onPick={handlePickAction}
                onOpen={openShortcutWindow}
                extraDocuments={
                  <section aria-labelledby="sample-document-heading">
                    <h3
                      id="sample-document-heading"
                      className="mt-2 mb-2 font-toon text-sm font-extrabold text-toon-ink-soft"
                    >
                      Mẫu tài liệu
                    </h3>
                    <ul
                      aria-labelledby="sample-document-heading"
                      className="grid gap-2"
                    >
                      {formats.map(([label, , title, medium, type], index) => (
                        <DocumentRow
                          key={label}
                          title={title}
                          type={`${label} · ${medium === 'paper' ? 'Giấy' : 'PC'}`}
                          Icon={iconOf(type)}
                          cost={{
                            points: 1,
                            minutesPerPoint: scene.clock.minutesPerPoint,
                          }}
                          onClick={(event) => {
                            sampleTrigger.current = event.currentTarget;
                            setActiveWindow(null);
                            setSampleFormat(index);
                          }}
                        />
                      ))}
                    </ul>
                  </section>
                }
              />
            ) : (
              <div className="flex h-full flex-col">
                <Notebook
                  reminders={reminders}
                  run={run}
                  scene={scene}
                  lines={lines}
                  notesAdapter={notesAdapter}
                  onOpenDocument={openShortcutWindow}
                  className="min-h-0 flex-1"
                />
              </div>
            )}
          </Workbench>
        </div>

        <WorkbenchNav
          view={showWorkbench ? tab : 'scene'}
          onScene={() => {
            if (activeWindow) setActiveWindow(null);
            if (sampleFormat !== null) setSampleFormat(null);
            setMobileScene(true);
          }}
          onTab={(next) => {
            if (activeWindow) setActiveWindow(null);
            if (sampleFormat !== null) setSampleFormat(null);
            setTab(next);
            setMobileScene(false);
          }}
          badges={badges}
          className="lg:hidden"
        />
      </div>

      {introOpen && (
        <IntroOverlay
          run={run}
          scene={scene}
          onStart={() => setIntroOpen(false)}
        />
      )}
    </div>
  );
}
