import {
  AlarmClock,
  Bot,
  MessageCircle,
  PhoneIncoming,
  type LucideIcon,
} from 'lucide-react';
import { cn } from '@datn/ui';
import type { ShiftReminder } from '../workbench/useShiftReminders';
import { BotAvatar } from './Avatar';

export function BotNotice({
  name,
  text,
  art,
  label = 'Thông báo',
  channel,
  icon,
  className,
  alignLeft = false,
}: {
  name: string;
  text: string;
  art?: string;
  label?: string;
  channel?: 'chat' | 'call' | 'meet' | 'group';
  icon?: LucideIcon;
  className?: string;
  alignLeft?: boolean;
}) {
  const Icon =
    icon ??
    (channel === 'call' ? PhoneIncoming : channel ? MessageCircle : Bot);
  return (
    <div
      className={cn(
        'pointer-events-none absolute',
        className ?? 'left-[9.5rem] right-[4.5rem] top-3 z-30 @md:right-24',
      )}
    >
      <div
        role="status"
        className={cn(
          'flex w-full max-w-sm motion-safe:animate-[stage-notice-drop_320ms_ease-out_both] items-center gap-1.5 rounded-xl border-[3px] border-toon-ink bg-[#e2eeef] px-2 py-1.5 text-toon-ink shadow-toon-sm @md:gap-2.5 @md:px-3',
          !alignLeft && 'mx-auto',
        )}
      >
        {art ? (
          <span className="hidden shrink-0 @md:block">
            <BotAvatar src={art} size={30} />
          </span>
        ) : (
          <Icon size={22} className="shrink-0 text-[#28596a]" aria-hidden />
        )}
        <div className="min-w-0">
          <p className="font-toon text-xs font-extrabold @md:text-sm">
            {label} · {name}
          </p>
          <p className="line-clamp-2 break-words text-xs font-semibold @md:text-sm">
            {text}
          </p>
        </div>
      </div>
    </div>
  );
}

export function ReminderNotice({
  reminder,
  workbenchOnMobile,
}: {
  reminder: ShiftReminder;
  workbenchOnMobile: boolean;
}) {
  return (
    <BotNotice
      key={reminder.id}
      label="Đến giờ hẹn"
      name={reminder.time}
      text={reminder.title}
      icon={AlarmClock}
      alignLeft
      className={cn(
        '@container right-3 top-3 z-50 lg:left-44 lg:top-[1.625rem]',
        workbenchOnMobile ? 'left-3' : 'left-40',
      )}
    />
  );
}
