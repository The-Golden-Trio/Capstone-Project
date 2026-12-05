import {
  BriefcaseBusiness,
  ClipboardList,
  GraduationCap,
  MoveRight,
} from 'lucide-react';
import { useRef, useState } from 'react';
import { Dialog, ToonTabs, cn, toonButtonClasses } from '@datn/ui';
import { Link } from 'react-router-dom';
import type { IslandMap } from '../../api/types';
import { SkillTiles } from './SkillTiles';

export function WorkDossier({
  data,
  onboard,
  open,
  onClose,
}: {
  data: IslandMap;
  onboard: string;
  open: boolean;
  onClose: () => void;
}) {
  const rules =
    data.onboard.slides.find((slide) => slide.frame === 'Compliance')?.lines ??
    [];
  const skills = data.level.outputKeywords;
  const [section, setSection] = useState<'work' | 'skills'>('work');
  const body = useRef<HTMLDivElement>(null);

  function closeDossier() {
    setSection('work');
    body.current?.scrollTo({ top: 0 });
    onClose();
  }

  return (
    <Dialog
      open={open}
      onClose={closeDossier}
      theme="toon"
      size="lg"
      title="Hồ sơ công việc"
      description={`${data.company.name} · Cấp ${data.level.levelNo}`}
      className="max-h-[94dvh]! w-[calc(100%-1rem)]! max-w-6xl! flex-col overflow-hidden! bg-toon-paper text-toon-ink open:flex sm:w-[92vw]! lg:min-h-[min(37rem,88dvh)] max-lg:h-[92dvh] [&>header]:shrink-0 [&>header]:bg-toon-cream [&>header]:py-4 [&>header>h2]:sm:text-3xl [&>div:last-child]:flex [&>div:last-child]:min-h-0 [&>div:last-child]:flex-1 [&>div:last-child]:flex-col [&>div:last-child]:p-0"
    >
      {skills.length > 0 && (
        <ToonTabs
          idBase="dossier"
          label="Nội dung hồ sơ"
          items={[
            { key: 'work', label: 'Vai trò & quy định' },
            { key: 'skills', label: 'Kỹ năng' },
          ]}
          value={section}
          onChange={(value) => {
            setSection(value);
            body.current?.scrollTo({ top: 0 });
          }}
          variant="quiet"
          className="shrink-0 border-b border-toon-ink/15 bg-toon-paper px-3 py-2 lg:hidden"
        />
      )}
      <div
        ref={body}
        className="min-h-0 min-w-0 flex-1 overflow-y-auto overscroll-contain"
      >
        <div
          className={cn(
            'grid min-w-0 items-start gap-5 p-4 sm:p-6',
            skills.length > 0
              ? 'lg:grid-cols-[minmax(16rem,5fr)_minmax(0,8fr)] lg:gap-7'
              : 'mx-auto max-w-2xl',
          )}
        >
          <section
            id="dossier-panel-work"
            role={skills.length ? 'tabpanel' : undefined}
            aria-label="Vai trò và quy định"
            className={cn(
              'min-w-0 lg:border-r lg:border-toon-ink/15 lg:pr-7',
              skills.length > 0 && section !== 'work' && 'max-lg:hidden',
            )}
          >
            <h3 className="flex items-center gap-2 font-toon text-xl font-extrabold">
              <BriefcaseBusiness size={20} className="shrink-0" aria-hidden />{' '}
              Vai trò của bạn
            </h3>
            <p className="mt-3 text-lg font-extrabold">{data.level.title}</p>
            {data.level.coreOutput && (
              <p className="mt-2 max-w-prose text-sm leading-relaxed">
                {data.level.coreOutput}
              </p>
            )}
            {rules.length > 0 && (
              <section className="mt-5 border-t border-toon-ink/20 pt-4">
                <h4 className="flex items-center gap-2 font-toon text-base font-extrabold">
                  <ClipboardList size={18} aria-hidden /> Quy định ở nơi làm
                </h4>
                <ol className="mt-3 space-y-2.5">
                  {rules.map((rule, index) => (
                    <li
                      key={index}
                      className="flex gap-2.5 text-sm leading-relaxed"
                    >
                      <span className="grid size-6 shrink-0 place-items-center rounded-md border border-toon-ink bg-toon-mustard font-extrabold tabular-nums">
                        {index + 1}
                      </span>
                      {rule}
                    </li>
                  ))}
                </ol>
              </section>
            )}
            <Link
              to={onboard}
              className={toonButtonClasses({
                variant: 'secondary',
                className: 'mt-5 max-w-full whitespace-normal! text-left',
              })}
            >
              {data.onboard.seen
                ? 'Xem lại ngày đầu nhận việc'
                : 'Ngày đầu nhận việc'}
              <MoveRight size={17} className="shrink-0" aria-hidden />
            </Link>
          </section>

          {skills.length > 0 && (
            <section
              id="dossier-panel-skills"
              role="tabpanel"
              aria-label="Kỹ năng"
              className={cn('min-w-0', section !== 'skills' && 'max-lg:hidden')}
            >
              <h3 className="flex items-center gap-2 font-toon text-xl font-extrabold">
                <GraduationCap size={23} className="shrink-0" aria-hidden /> Kỹ
                năng khi hoàn thành cấp
              </h3>
              <SkillTiles skills={skills} className="mt-3" />
            </section>
          )}
        </div>
        {data.sideQuests.length > 0 && (
          <section className="mx-4 mb-4 border-t border-toon-ink/20 pt-4 sm:mx-6 sm:mb-6">
            <h3 className="font-toon text-lg font-extrabold">Nhiệm vụ phụ</h3>
            <ul className="mt-2 space-y-3">
              {data.sideQuests.map((quest) => (
                <li key={quest.id}>
                  <p className="text-sm font-bold">
                    {quest.title}
                    {quest.done ? ' · Đã hoàn thành' : ''}
                  </p>
                  <p className="text-sm leading-relaxed">{quest.prompt}</p>
                </li>
              ))}
            </ul>
          </section>
        )}
      </div>
    </Dialog>
  );
}
