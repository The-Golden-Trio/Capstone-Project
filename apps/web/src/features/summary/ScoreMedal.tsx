import { InkStar, ToonBadge, cn, type ToonTone } from '@datn/ui';

const RATINGS = [
  {
    minimum: 95,
    label: 'Brilliant!',
    tone: 'mustard',
    fill: 'bg-toon-mustard',
  },
  { minimum: 85, label: 'Excellent!', tone: 'sky', fill: 'bg-toon-mustard' },
  { minimum: 70, label: 'Good job!', tone: 'mint', fill: 'bg-toon-mint' },
  { minimum: 50, label: 'Keep going!', tone: 'sky', fill: 'bg-toon-sky' },
  {
    minimum: 0,
    label: 'Keep practicing!',
    tone: 'paper',
    fill: 'bg-toon-sand',
  },
] as const satisfies readonly {
  minimum: number;
  label: string;
  tone: ToonTone;
  fill: string;
}[];

const CONFETTI = [
  [9, -6, -24, 'h-2.5 w-1.5 rounded-sm bg-toon-rose'],
  [27, -13, 24, 'size-1.5 rounded-full bg-toon-mint'],
  [75, -13, -31, 'h-2.5 w-1.5 rounded-sm bg-toon-sky'],
  [91, -3, 20, 'size-1.5 rounded-full bg-toon-coral'],
  [4, 40, -31, 'h-2.5 w-1.5 rounded-sm bg-toon-mint'],
  [95, 47, 28, 'h-2.5 w-1.5 rounded-sm bg-toon-lilac'],
  [10, 70, 45, 'size-1.5 rounded-sm bg-toon-coral'],
  [87, 77, -25, 'size-1.5 rounded-full bg-toon-sky-deep'],
  [19, 101, 25, 'size-1.5 rounded-full bg-toon-lilac'],
  [81, 101, 39, 'h-2.5 w-1.5 rounded-sm bg-toon-rose'],
] as const;

export function ScoreMedal({ score }: { score: number | null }) {
  const rating =
    score === null
      ? undefined
      : RATINGS.find(({ minimum }) => score >= minimum);
  const celebrate = !!rating && rating.minimum >= 85;

  return (
    <div className="mx-auto grid min-h-52 w-full max-w-52 grid-rows-[minmax(3.25rem,1fr)_auto_minmax(3.25rem,1fr)] place-items-center">
      {celebrate && (
        <div
          aria-hidden
          className="row-start-1 mb-5 flex items-end gap-1.5 self-end motion-safe:animate-toon-pop"
        >
          <InkStar
            size={16}
            className="-rotate-12"
            fill="var(--color-toon-sky)"
          />
          <InkStar size={30} variant="round5" />
          <InkStar
            size={16}
            className="rotate-12"
            fill="var(--color-toon-rose)"
          />
        </div>
      )}
      <div className="relative isolate row-start-2 grid w-full place-items-center">
        <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
          <span className="absolute top-1/2 left-1/2 size-32 -translate-1/2 rounded-full border-2 border-dashed border-toon-ink/20 bg-toon-cream sm:size-36" />
          {rating && (
            <>
              <InkStar
                className="absolute top-1/4 left-0 -rotate-12"
                size={celebrate ? 30 : 20}
                fill={celebrate ? undefined : 'var(--color-toon-sky)'}
              />
              <InkStar
                className="absolute right-0 bottom-[15%] rotate-12"
                variant={celebrate ? 'round5' : 'sparkle'}
                size={celebrate ? 27 : 16}
                fill={
                  celebrate ? 'var(--color-toon-mint)' : 'var(--color-toon-sky)'
                }
              />
            </>
          )}
          {celebrate &&
            CONFETTI.map(([left, top, angle, shape], index) => (
              <span
                key={left}
                className={cn('absolute motion-safe:animate-toon-pop', shape)}
                style={{
                  left: `${left}%`,
                  top: `${top}%`,
                  rotate: `${angle}deg`,
                  animationDelay: `${index * 22}ms`,
                }}
              />
            ))}
        </div>
        <div
          role="img"
          aria-label={`Điểm màn: ${score ?? 'chưa có'} trên 100`}
          className={cn(
            'grid size-24 place-items-center rounded-full border-[5px] border-toon-ink shadow-toon sm:size-28',
            rating?.fill ?? 'bg-toon-sand',
          )}
        >
          <span className="text-center">
            <span className="block font-toon text-4xl leading-none font-extrabold text-toon-ink sm:text-5xl">
              {score ?? '–'}
            </span>
            <span className="text-sm font-extrabold text-toon-ink-soft">
              / 100
            </span>
          </span>
        </div>
      </div>
      {rating && (
        <ToonBadge
          lang="en"
          tone={rating.tone}
          className={cn(
            'row-start-3 mt-4 self-start px-3 py-1 font-toon text-sm font-extrabold',
            celebrate && '-rotate-2',
          )}
        >
          {rating.label}
        </ToonBadge>
      )}
    </div>
  );
}
