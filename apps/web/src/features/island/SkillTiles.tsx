import { MEDAL, cn } from '@datn/ui';
import {
  Blocks,
  Bug,
  ClipboardCheck,
  Code2,
  Globe,
  LayoutTemplate,
  MessagesSquare,
  Network,
  Sparkles,
  Wrench,
  type LucideIcon,
} from 'lucide-react';
import type { KeywordRef } from '../../api/types';

const skillIcons: Record<string, LucideIcon> = {
  '21d2f96d-35f7-4e3f-9745-c533d2dd6e97': Code2,
  '2522a6ce-3202-4ac8-9f5b-b9cb5a3a83a1': Bug,
  'f84a433f-34f1-4083-b0a3-24802623509c': Globe,
  '04fe962b-4017-4eb7-9139-7d69b6922bc9': Blocks,
  'be48353d-25c7-4f86-bea9-7b9e248fbc6e': ClipboardCheck,
  '172020d1-e151-445b-8173-e2a5fb16fe51': Wrench,
  '6a899482-8bcf-40ca-ae67-579a1cc467ab': Network,
  '797a4416-0b8d-44f3-8fcd-eb10bd0be6b4': LayoutTemplate,
  '0e0c9c11-b39e-43cf-ba95-2fe646f5de64': MessagesSquare,
};

export function SkillTiles({
  skills,
  className,
}: {
  skills: readonly KeywordRef[];
  className?: string;
}) {
  return (
    <ul
      className={cn(
        'grid auto-rows-fr grid-cols-2 gap-2.5 sm:grid-cols-3',
        className,
      )}
    >
      {skills.map((skill) => {
        const Icon =
          skillIcons[skill.id.slice(skill.id.lastIndexOf('/') + 1)] ?? Sparkles;
        return (
          <li
            key={skill.id}
            className="flex min-w-0 flex-col items-center rounded-xl border border-toon-ink/25 bg-toon-cream px-2 py-3 text-center sm:px-3"
          >
            <span
              className="grid size-11 shrink-0 place-items-center rounded-xl border-2 border-toon-ink"
              style={{ backgroundColor: MEDAL[skill.level].color }}
            >
              <Icon size={23} strokeWidth={2.2} aria-hidden />
            </span>
            <span className="my-2 flex-1 text-sm leading-snug font-extrabold [overflow-wrap:anywhere]">
              {skill.name}
            </span>
            <span className="text-xs font-bold tabular-nums text-toon-ink-soft">
              Lvl. {skill.level}
            </span>
          </li>
        );
      })}
    </ul>
  );
}
