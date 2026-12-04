/**
 * Khung trả lời đổi theo việc engine đang chờ (`scene.await`): nói trong
 * cuộc trò chuyện, trả lời nút, chọn phương án (có đếm giờ), soạn tài liệu,
 * xác nhận nộp sớm. Pha xử lý chọn việc ở bàn làm việc, không ở đây.
 */
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type FormEvent,
  type ReactNode,
} from 'react';
import { ChevronRight, FilePenLine, Send, Timer } from 'lucide-react';
import { ConfirmDialog, ToonButton, ToonTextarea, cn } from '@datn/ui';
import type { SceneView, TurnInput } from '../../api/types';
import {
  LIVE_REPLY_SECONDS,
  LiveReplyTimer,
  type LiveReplyClock,
} from './LiveReplyTimer';

export function Composer({
  scene,
  busy,
  locked,
  onSend,
  onOpenNode,
  spoken,
  liveReplyClock,
  clockHeld = false,
  phone = false,
}: {
  scene: SceneView;
  busy: boolean;
  /** Còn nhịp chưa đọc hoặc đang chờ AI: chưa cho trả lời. */
  locked: boolean;
  onSend: (input: TurnInput) => Promise<boolean>;
  onOpenNode: (node: NonNullable<SceneView['node']>) => void;
  /** Câu nhân vật vừa nói: câu hỏi trùng nguyên văn thì không lặp lại. */
  spoken?: string | null;
  liveReplyClock?: LiveReplyClock | null;
  /** Lượt mẫu đang chờ người trình bày: đồng hồ chọn phương án đứng yên. */
  clockHeld?: boolean;
  phone?: boolean;
}) {
  const norm = (t: string) => t.replace(/\s+/g, ' ').trim().toLowerCase();
  const fresh = (prompt?: string) =>
    prompt && (!spoken || norm(prompt) !== norm(spoken)) ? prompt : undefined;
  const w = scene.await;
  const node = scene.node;

  if (scene.mode === 'confirm_end') {
    return (
      <ConfirmDialog
        open
        title="Nộp trước hạn?"
        description="Gửi xong thì ca này kết thúc."
        confirmLabel="Gửi"
        cancelLabel="Làm thêm"
        loading={busy || locked}
        theme="toon"
        onConfirm={() => {
          if (!busy && !locked) void onSend({ kind: 'confirm_end' });
        }}
        onClose={() => {
          if (!busy && !locked) void onSend({ kind: 'cancel_end' });
        }}
      />
    );
  }

  if (locked && (!phone || scene.mode !== 'conversation')) return null;

  if (scene.mode === 'conversation' && scene.conversation) {
    const c = scene.conversation;
    return (
      <TextReply
        key={`conv-${c.id}`}
        placeholder={
          phone
            ? `Nói với ${c.people.map((p) => p.name).join(', ')}…`
            : 'Nhập câu trả lời…'
        }
        busy={busy || locked}
        phone={phone}
        stageReply={!phone}
        timer={
          !phone && !locked && liveReplyClock ? (
            <LiveReplyTimer stage {...liveReplyClock} />
          ) : undefined
        }
        onSend={(text) => onSend({ kind: 'say', text })}
      />
    );
  }

  if (node && w.kind === 'node_choice') {
    return (
      <Choices
        key={node.id}
        node={node}
        prompt={fresh(node.prompt)}
        stage={!phone}
        busy={busy}
        clockHeld={clockHeld}
        onSend={onSend}
      />
    );
  }

  if (node && w.kind === 'node_artefact' && node.form) {
    const form = node.form;
    return (
      <div className="max-h-[55dvh] overflow-y-auto p-1">
        {fresh(node.prompt) && <Prompt>{node.prompt}</Prompt>}
        <ToonButton
          className="mt-1"
          size="sm"
          leftIcon={<FilePenLine size={16} />}
          disabled={busy}
          data-autoplay="open-node"
          onClick={() => onOpenNode(node)}
        >
          Mở {form.title}
        </ToonButton>
      </div>
    );
  }

  if (w.kind === 'last_word') {
    return (
      <TextReply
        key={`last-word-${w.to}`}
        label={w.prompt}
        placeholder="Viết lời nhắn…"
        busy={busy}
        phone={phone}
        onSend={(text) => onSend({ kind: 'say', text })}
        extra={
          <ToonButton
            variant="secondary"
            size="sm"
            onClick={() => onSend({ kind: 'end_conversation' })}
            disabled={busy}
          >
            Bỏ qua
          </ToonButton>
        }
      />
    );
  }

  if (w.kind === 'node_reply' || w.kind === 'probe_answer') {
    const review = scene.mode === 'review';
    // Nút chọn đã hỏi bằng chính câu `prompt` rồi (kể cả khi hết giờ); lượt nói
    // thêm là đáp lời nhân vật vừa phản ứng, không phải câu hỏi đó.
    const answeredChoice =
      node?.format === 'timed_choice' || node?.format === 'choice';
    return (
      <TextReply
        key={`${w.kind}-${node?.id ?? 'review'}`}
        label={
          review
            ? 'Nhìn lại ca'
            : answeredChoice
              ? undefined
              : fresh(node?.prompt)
        }
        placeholder={review ? 'Trả lời người hỏi…' : 'Bạn trả lời thế nào?'}
        busy={busy}
        phone={phone}
        onSend={(text) => onSend({ kind: 'say', text })}
      />
    );
  }

  return null;
}

function TextReply({
  label,
  placeholder,
  note,
  timer,
  busy,
  phone = false,
  stageReply = false,
  onSend,
  extra,
}: {
  label?: string;
  placeholder: string;
  note?: ReactNode;
  timer?: ReactNode;
  busy: boolean;
  phone?: boolean;
  stageReply?: boolean;
  onSend: (text: string) => Promise<boolean>;
  extra?: ReactNode;
}) {
  const [text, setText] = useState('');
  const ref = useRef<HTMLTextAreaElement>(null);
  useEffect(() => {
    const input = ref.current;
    const focused = document.activeElement;
    if (
      stageReply &&
      focused &&
      focused !== document.body &&
      !input?.closest('section')?.contains(focused)
    )
      return;
    input?.focus();
  }, [stageReply]);
  const submit = (e?: FormEvent) => {
    e?.preventDefault();
    if (!text.trim() || busy) return;
    // Chỉ xoá ô nhập khi lượt đã được nhận; lỗi thì giữ để gửi lại.
    void onSend(text.trim()).then((ok) => ok && setText(''));
  };
  return (
    <form
      onSubmit={submit}
      className={cn(
        'flex flex-col',
        phone ? 'gap-1' : 'gap-2 [@media(max-height:760px)]:gap-1',
      )}
    >
      {label && <Prompt>{label}</Prompt>}
      {timer}
      <div
        className={cn(
          'flex gap-2',
          stageReply ? 'flex-col' : phone ? 'items-center' : 'items-stretch',
        )}
      >
        <label className="visually-hidden" htmlFor="composer">
          {label ?? 'Câu trả lời'}
        </label>
        <span id="composer-keys" className="sr-only">
          Enter để gửi, Shift + Enter để xuống dòng.
        </span>
        <ToonTextarea
          readOnly={busy}
          id="composer"
          aria-describedby="composer-keys"
          ref={ref}
          value={text}
          maxLength={4000}
          placeholder={placeholder}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
              e.preventDefault();
              submit();
            }
          }}
          size="sm"
          resizable={false}
          className={cn(
            'min-w-0',
            !stageReply && 'flex-1',
            phone
              ? 'h-10! min-h-10! rounded-2xl! border-2! px-3! py-2! text-sm! leading-5!'
              : stageReply
                ? 'min-h-0! max-h-32 w-full py-2! leading-5! [field-sizing:content]'
                : 'min-h-11 py-2',
          )}
          rows={phone || stageReply ? 1 : 2}
        />
        {phone ? (
          <button
            type="submit"
            disabled={!text.trim() || busy}
            aria-busy={busy || undefined}
            aria-label="Gửi"
            className="grid size-10 shrink-0 place-items-center rounded-full border-2 border-toon-ink bg-toon-mustard text-toon-ink shadow-toon-sm transition-[translate,box-shadow,background-color] duration-150 hover:shadow-toon active:translate-y-0.5 focus-visible:outline-none focus-visible:shadow-toon-focus disabled:pointer-events-none disabled:bg-toon-shade disabled:text-toon-ink-faint disabled:shadow-none"
          >
            {busy ? (
              <span
                aria-hidden
                className="size-4 animate-spin rounded-full border-2 border-toon-ink border-t-transparent motion-reduce:animate-none"
              />
            ) : (
              <Send size={16} strokeWidth={2.6} aria-hidden />
            )}
            <span className="sr-only">Gửi</span>
          </button>
        ) : (
          <ToonButton
            type="submit"
            size="sm"
            className={cn('min-h-11', stageReply ? 'w-full' : 'self-end')}
            loading={busy}
            disabled={!text.trim()}
            aria-label="Gửi"
            rightIcon={<Send size={18} strokeWidth={2.6} />}
          >
            <span
              className={
                stageReply ? 'block text-lg leading-none' : 'hidden @md:inline'
              }
            >
              Gửi
            </span>
          </ToonButton>
        )}
      </div>
      {(note || extra) && (
        <div
          className={cn(
            'flex flex-wrap items-center justify-between gap-2 font-semibold text-toon-ink-faint',
            phone ? 'px-1 text-[11px] leading-tight' : 'text-xs',
          )}
        >
          {note ?? <span />}
          {extra}
        </div>
      )}
    </form>
  );
}

/** Chọn phương án; có `timeLimitSeconds` thì đếm ngược, đo thời gian trên máy (D-83). */
function Choices({
  node,
  prompt,
  stage,
  busy,
  clockHeld,
  onSend,
}: {
  node: NonNullable<SceneView['node']>;
  prompt?: string;
  stage: boolean;
  busy: boolean;
  clockHeld: boolean;
  onSend: (input: TurnInput) => Promise<boolean>;
}) {
  const limit = node.timeLimitSeconds ?? (stage ? LIVE_REPLY_SECONDS : null);
  const [left, setLeft] = useState(limit ?? 0);
  const [deadline, setDeadline] = useState<number | null>(null);
  const sent = useRef(false);
  const [timeoutFailed, setTimeoutFailed] = useState(false);

  // Thời gian đã trôi, không tính lúc người trình bày giữ đồng hồ.
  const held = useRef(clockHeld);
  const lapse = useRef({ ms: 0, at: performance.now() });
  const elapsed = useCallback(() => {
    const now = performance.now();
    if (!held.current) lapse.current.ms += now - lapse.current.at;
    lapse.current.at = now;
    return lapse.current.ms;
  }, []);
  useEffect(() => {
    const elapsedMs = elapsed();
    held.current = clockHeld;
    if (stage && limit !== null) {
      const remainingMs = Math.max(0, limit * 1000 - elapsedMs);
      setLeft(remainingMs / 1000);
      setDeadline(clockHeld ? null : lapse.current.at + remainingMs);
    }
  }, [clockHeld, elapsed, limit, stage]);

  useEffect(() => {
    if (!limit) return;
    const id = window.setInterval(() => {
      const remain = Math.max(0, limit - elapsed() / 1000);
      setLeft(remain);
      if (remain <= 0 && !sent.current) {
        sent.current = true;
        window.clearInterval(id);
        // Hết giờ là không trả lời: mức 0, không trừ (D-86).
        void onSend({ kind: 'timeout' }).then((ok) => {
          if (!ok) setTimeoutFailed(true);
        });
      }
    }, 100);
    return () => window.clearInterval(id);
  }, [limit, onSend, elapsed]);

  const choose = (key: string) => {
    if (sent.current) return;
    const elapsedMs = elapsed();
    if (limit !== null && elapsedMs >= limit * 1000) return;
    sent.current = true;
    // Thời gian đo lúc bấm (D-83); gửi lỗi thì mở lại để chọn lần nữa.
    void onSend({
      kind: 'choose',
      option: key,
      elapsedMs: Math.round(elapsedMs),
    }).then((ok) => {
      if (!ok) sent.current = false;
    });
  };

  const urgent = limit !== null && left < 8;
  return (
    <div className={cn('flex flex-col', stage ? 'gap-2' : 'gap-2.5')}>
      {(!stage || prompt || !limit) && (
        <div className="flex items-center gap-3">
          {prompt ? (
            <Prompt className="flex-1">{prompt}</Prompt>
          ) : (
            <span className="flex-1 font-toon text-base font-extrabold text-toon-ink-soft">
              {stage ? 'Chọn hành động' : 'Chọn một cách trả lời'}
            </span>
          )}
          {!stage && limit && (
            <span
              role="timer"
              aria-label={`Còn ${Math.ceil(left)} giây`}
              className={cn(
                'tabular inline-flex shrink-0 items-center gap-1.5 rounded-full border-[3px] border-toon-ink px-3 py-1 font-toon text-lg font-extrabold text-toon-ink shadow-toon-sm',
                urgent ? 'animate-toon-shake bg-toon-coral' : 'bg-toon-paper',
              )}
            >
              <Timer size={17} strokeWidth={2.8} aria-hidden />{' '}
              {Math.ceil(left)}s
            </span>
          )}
        </div>
      )}
      {stage && limit && (
        <LiveReplyTimer
          seconds={left}
          deadline={clockHeld ? null : deadline}
          durationSeconds={limit}
          stage
        />
      )}
      {!stage && limit && (
        <div
          aria-hidden
          className="h-3.5 overflow-hidden rounded-full border-[2.5px] border-toon-ink bg-toon-sand"
        >
          <div
            className={cn(
              'h-full border-r-[2.5px] border-toon-ink motion-safe:transition-[width] motion-safe:duration-100 motion-safe:ease-linear',
              urgent ? 'bg-toon-coral' : 'bg-toon-mustard',
            )}
            style={{ width: `${(left / limit) * 100}%` }}
          />
        </div>
      )}
      {timeoutFailed && (
        <div className="rounded-xl border-2 border-toon-ink bg-toon-paper p-3">
          <p role="alert" className="mb-2 text-sm font-bold text-toon-maroon">
            Chưa ghi nhận được lượt hết giờ. Bạn thử gửi lại nhé.
          </p>
          <ToonButton
            size="sm"
            loading={busy}
            onClick={() => {
              setTimeoutFailed(false);
              void onSend({ kind: 'timeout' }).then((ok) =>
                setTimeoutFailed(!ok),
              );
            }}
          >
            Gửi lại lượt hết giờ
          </ToonButton>
        </div>
      )}
      <ul
        aria-label={stage ? 'Hành động' : undefined}
        className={cn('grid gap-2.5', !stage && '@xl:grid-cols-2')}
      >
        {node.options.map((o, i) => (
          <li
            key={o.key}
            className={cn(
              !stage &&
                node.options.length % 2 === 1 &&
                i === node.options.length - 1 &&
                '@xl:col-span-2',
            )}
          >
            <button
              type="button"
              disabled={busy || (limit !== null && left <= 0)}
              data-option-key={o.key}
              onClick={() => choose(o.key)}
              className={cn(
                'flex size-full gap-3 rounded-2xl border-[3px] border-toon-ink bg-toon-paper text-left font-toon-body text-[15px] font-bold leading-snug text-toon-ink shadow-toon transition-[translate,box-shadow,background-color] duration-150 hover:bg-[#fff1c9] hover:shadow-toon-lg active:translate-y-0.5 active:shadow-toon-press focus-visible:outline-none focus-visible:shadow-toon-focus disabled:opacity-60',
                stage
                  ? 'min-h-11 items-center justify-between px-3 py-2'
                  : 'items-start p-3',
              )}
            >
              {!stage && (
                <span
                  aria-hidden
                  className="grid size-9 shrink-0 place-items-center rounded-xl border-[2.5px] border-toon-ink font-toon text-lg font-extrabold"
                  style={{
                    backgroundColor: OPTION_COLORS[i % OPTION_COLORS.length],
                  }}
                >
                  {String.fromCharCode(65 + i)}
                </span>
              )}
              <span className={stage ? undefined : 'pt-1'}>{o.text}</span>
              {stage && (
                <ChevronRight
                  size={17}
                  strokeWidth={2.6}
                  aria-hidden
                  className="shrink-0"
                />
              )}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

const OPTION_COLORS = ['#a6d2ea', '#a8dbb9', '#eea7b4', '#f6b496'];

/** Câu hỏi của nút tình huống, kiểu băng giấy dán trên khung trả lời. */
function Prompt({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <p
      className={cn(
        'w-fit max-w-full rounded-xl border-[2.5px] border-toon-ink bg-[#ffe4a3] px-3 py-1.5 font-toon text-base font-bold leading-snug text-toon-ink shadow-toon-sm',
        className,
      )}
    >
      {children}
    </p>
  );
}
