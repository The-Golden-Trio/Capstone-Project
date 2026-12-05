import { cn } from '@datn/ui';
import { characterArt, type ToonCharacter } from '../../../lib/toon';

/** Ảnh tròn của bot có ảnh riêng. */
export function BotAvatar({
  src,
  size,
  className,
}: {
  src: string;
  size: number;
  className?: string;
}) {
  return (
    <img
      src={src}
      alt=""
      draggable={false}
      width={size}
      height={size}
      className={cn(
        'shrink-0 select-none rounded-full border-[2.5px] border-toon-ink bg-toon-paper object-cover shadow-toon-sm',
        className,
      )}
    />
  );
}

/** Mặt nhân vật cắt tròn từ tranh đứng. */
export function Avatar({
  src,
  color,
  size = 40,
  className,
  fullPortrait = false,
}: {
  src: string;
  color: string;
  size?: number;
  className?: string;
  fullPortrait?: boolean;
}) {
  return (
    <span
      aria-hidden
      className={cn(
        'relative block shrink-0 overflow-hidden rounded-full border-[2.5px] border-toon-ink shadow-toon-sm',
        className,
      )}
      style={{ width: size, height: size, backgroundColor: color }}
    >
      <img
        src={src}
        alt=""
        draggable={false}
        className={cn(
          'absolute select-none',
          fullPortrait
            ? 'inset-0 size-full object-cover'
            : 'left-1/2 top-[2%] h-[260%] w-auto max-w-none -translate-x-1/2',
        )}
      />
    </span>
  );
}

export function NpcAvatar({
  look,
  expression,
  size,
  className,
}: {
  look: ToonCharacter;
  expression?: string | null;
  size?: number;
  className?: string;
}) {
  return (
    <Avatar
      src={look.portrait ?? characterArt(look, expression)}
      color={look.color}
      size={size}
      className={className}
      fullPortrait={Boolean(look.portrait)}
    />
  );
}
