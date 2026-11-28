import { useEffect, useRef } from 'react';
import { Bot, Hash } from 'lucide-react';
import type { TranscriptLine } from '../../../../api/types';
import { botArt } from '../../../../lib/presentation';
import { BotAvatar } from '../../stage/Avatar';
import { GlossaryText } from '../../stage/GlossaryText';
import { clockTimeOf } from '../../stage/form';
import {
  EditorField,
  EditorTicks,
  type ChannelFeed,
  type EditorLayoutProps,
  type EditorView,
} from './EditorForm';

export function ChannelComposer({
  form,
  view,
  busy,
  draft,
  selects,
  channelFeed,
}: EditorLayoutProps<EditorView<'channel'>>) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const channel = view.channel.startsWith('#')
    ? view.channel
    : `#${view.channel}`;
  const feedLines = channelFeed?.lines ?? [];
  const hasInlineField = form.fields.length === 1;
  const hasExtras =
    (!hasInlineField && form.fields.length > 0) ||
    form.ticks.length > 0 ||
    !!selects;

  useEffect(() => {
    const el = scrollRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [feedLines.length]);

  return (
    <div
      ref={scrollRef}
      className="flex min-h-0 flex-1 flex-col overflow-y-auto bg-toon-cream/70 px-4 py-5 text-toon-ink"
      style={{
        backgroundImage:
          'radial-gradient(rgba(30, 26, 22, 0.08) 1px, transparent 1px)',
        backgroundSize: '14px 14px',
      }}
    >
      <div className="mt-auto space-y-2.5">
        <div className="space-y-1.5 px-0.5">
          <span
            aria-hidden
            className="grid size-10 place-items-center rounded-2xl bg-[#e3dcf8] text-toon-ink"
          >
            <Hash size={20} strokeWidth={2.6} />
          </span>
          <p className="font-toon text-base font-extrabold leading-tight text-toon-ink">
            Bắt đầu tin nhắn trong {channel}
          </p>
          {form.title && (
            <p className="text-xs font-semibold leading-relaxed text-toon-ink-soft">
              {form.title}
            </p>
          )}
        </div>

        {channelFeed && feedLines.length > 0 && (
          <ol
            aria-label={`Tin nhắn ${channel}`}
            className="mt-3 flex flex-col gap-2.5"
          >
            {feedLines.map((line) => (
              <li key={line.seq} className="animate-toon-slide">
                <ChannelMessage line={line} feed={channelFeed} />
              </li>
            ))}
          </ol>
        )}

        {hasExtras && (
          <div className="space-y-3 rounded-2xl bg-toon-paper/90 p-3">
            {!hasInlineField &&
              form.fields.map((field, index) => (
                <EditorField
                  key={field.id}
                  id={index === 0 ? 'composer' : undefined}
                  field={{
                    ...field,
                    placeholder: field.placeholder ?? `Nhắn vào ${channel}`,
                  }}
                  draft={draft}
                  busy={busy}
                  rows={2}
                />
              ))}
            <EditorTicks ticks={form.ticks} draft={draft} busy={busy} />
            {selects}
          </div>
        )}
      </div>
    </div>
  );
}

function ChannelMessage({
  line,
  feed,
}: {
  line: TranscriptLine;
  feed: ChannelFeed;
}) {
  const time = clockTimeOf(feed.clock, line.at);
  if (line.kind === 'player') {
    return (
      <div className="ml-auto flex max-w-[85%] flex-col items-end">
        <div className="break-words rounded-2xl rounded-br-sm border-2 border-toon-ink bg-toon-mustard px-3.5 py-2 text-sm font-semibold leading-relaxed text-toon-ink shadow-toon-sm">
          {line.text}
        </div>
        <span className="mr-1 mt-1 text-[11px] font-bold text-toon-ink-soft">
          Bạn
          {time && (
            <>
              {' · '}
              <time className="tabular-nums">{time}</time>
            </>
          )}
        </span>
      </div>
    );
  }
  if (line.kind === 'system') {
    const name = feed.botNames.get(line.speaker) ?? line.speaker;
    const art = botArt(line.speaker);
    return (
      <div className="flex items-start gap-2 rounded-xl border-2 border-toon-ink bg-[#e2eeef] px-3 py-2 text-toon-ink shadow-toon-sm">
        {art ? (
          <BotAvatar src={art} size={28} />
        ) : (
          <Bot
            size={20}
            className="mt-0.5 shrink-0 text-[#28596a]"
            aria-hidden
          />
        )}
        <div className="min-w-0 flex-1">
          <div className="flex items-baseline justify-between gap-2">
            <p className="font-toon text-sm font-extrabold">{name}</p>
            {time && (
              <time className="shrink-0 text-[11px] font-bold tabular-nums text-toon-ink-soft">
                {time}
              </time>
            )}
          </div>
          <p className="break-words text-sm font-semibold">
            <GlossaryText text={line.text} glossary={feed.glossary} />
          </p>
        </div>
      </div>
    );
  }
  return null;
}
