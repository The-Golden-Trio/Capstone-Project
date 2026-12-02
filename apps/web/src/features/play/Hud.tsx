import { useState, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Lightbulb, Sparkles, Target, Zap } from 'lucide-react';
import { Dialog, ToonButton, ToonTurnsBar, Tooltip } from '@datn/ui';
import type { SceneView } from '../../api/types';
import { WORKBENCH_DESKTOP_WIDTH } from './workbench/model';

export function Hud({
  title,
  goal,
  scene,
  backTo,
  onHint,
  hintDisabled,
  aiLabel,
  actions,
}: {
  title: string;
  goal?: string;
  scene: SceneView | null;
  backTo: string;
  onHint: () => void;
  hintDisabled: boolean;
  /** Nhãn thường trực: lời nhân vật do AI viết (NFR-07). */
  aiLabel?: string;
  actions?: ReactNode;
}) {
  const [helpOpen, setHelpOpen] = useState(false);

  return (
    <header className="relative z-30 shrink-0 border-b-[3px] border-toon-ink bg-toon-paper">
      <div className="mx-auto flex max-w-[1600px] items-center gap-2.5 px-2.5 pt-2 pb-3 sm:gap-3.5 sm:px-4 lg:px-3">
        <Tooltip content="Thoát. Tiến độ được lưu, quay lại chơi tiếp lúc nào cũng được.">
          <Link
            to={backTo}
            aria-label="Thoát ca làm, tiến độ được lưu"
            className="grid size-11 shrink-0 place-items-center rounded-full border-[2.5px] border-toon-ink bg-toon-cream text-toon-ink shadow-toon-sm transition-shadow hover:shadow-toon focus-visible:outline-none focus-visible:shadow-toon-focus"
          >
            <ArrowLeft size={19} strokeWidth={2.8} />
          </Link>
        </Tooltip>
        <div className="flex min-w-0 flex-1 flex-col justify-center gap-0.5">
          <div className="flex min-w-0 items-center gap-2">
            <h1
              title={title}
              className="truncate font-toon text-base font-extrabold leading-tight text-toon-ink sm:text-lg"
            >
              {title}
            </h1>
            {aiLabel && (
              <span
                title={aiLabel}
                className="inline-flex shrink-0 items-center gap-1 rounded-full border-2 border-toon-ink bg-toon-lilac px-2 py-0.5 text-[11px] font-extrabold text-toon-ink"
              >
                <Sparkles size={11} strokeWidth={2.6} aria-hidden />
                <span aria-hidden className="xl:hidden">
                  AI
                </span>
                <span className="max-xl:sr-only">{aiLabel}</span>
              </span>
            )}
          </div>
          {goal && (
            <p
              title={goal}
              className="flex min-w-0 items-start gap-1.5 text-xs font-semibold leading-snug text-toon-ink-soft sm:items-center sm:text-[13px]"
            >
              <Target
                size={13}
                strokeWidth={2.6}
                aria-hidden
                className="mt-0.5 shrink-0 text-toon-coral sm:mt-0"
              />
              <strong className="shrink-0 font-toon font-extrabold text-toon-ink">
                Mục tiêu
              </strong>
              <span className="line-clamp-2 min-w-0 sm:truncate">{goal}</span>
            </p>
          )}
        </div>
        <div
          className={`flex shrink-0 items-center justify-end gap-2 sm:gap-3 ${WORKBENCH_DESKTOP_WIDTH}`}
        >
          {scene && (
            <div
              role="group"
              aria-label={`còn ${scene.clock.remaining}/${scene.clock.budget} lượt`}
              className="flex min-w-0 items-center gap-2 lg:flex-1"
            >
              <p className="inline-flex items-center gap-1 rounded-full border-2 border-toon-ink bg-toon-cream px-2 py-0.5 text-xs font-extrabold tabular-nums text-toon-ink sm:hidden">
                <Zap
                  size={13}
                  strokeWidth={2.6}
                  className="fill-toon-mustard text-toon-ink"
                  aria-hidden
                />
                <span className="sr-only">còn </span>
                {scene.clock.remaining}/{scene.clock.budget}
                <span className="sr-only"> lượt</span>
              </p>
              <ToonTurnsBar
                remaining={scene.clock.remaining}
                budget={scene.clock.budget}
                minutesPerPoint={scene.clock.minutesPerPoint}
                className="max-sm:hidden lg:flex-1"
              />
            </div>
          )}
          <ToonButton
            variant="secondary"
            size="sm"
            aria-haspopup="dialog"
            className="min-h-11 shrink-0 gap-1 px-2.5"
            leftIcon={<Lightbulb size={17} strokeWidth={2.6} />}
            onClick={() => setHelpOpen(true)}
          >
            Trợ giúp
          </ToonButton>
          {actions}
        </div>
      </div>
      <Dialog
        open={helpOpen}
        onClose={() => setHelpOpen(false)}
        theme="toon"
        title="Trợ giúp"
        size="sm"
        description="Câu trả lời có dùng gợi ý sẽ được đánh giá thấp hơn."
        className="[&>footer]:bg-toon-star-soft"
        footer={
          <div className="flex w-full items-center justify-between gap-3">
            <span className="text-sm font-semibold tabular-nums text-toon-ink">
              Đã dùng {scene?.hintsUsed ?? 0} lượt gợi ý
            </span>
            <ToonButton
              size="sm"
              disabled={hintDisabled}
              onClick={() => {
                setHelpOpen(false);
                onHint();
              }}
            >
              Xem gợi ý
            </ToonButton>
          </div>
        }
      />
    </header>
  );
}
