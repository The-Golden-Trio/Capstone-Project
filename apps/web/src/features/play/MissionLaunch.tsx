import type { ReactNode } from 'react';

export function MissionLaunch({
  title,
  situation,
  goal,
  children,
}: {
  title: string;
  situation: string;
  goal: string;
  children?: ReactNode;
}) {
  return (
    <article className="max-w-[35rem] text-toon-paper">
      <h1 className="font-toon text-[2rem] leading-[1.06] font-extrabold text-white sm:text-5xl lg:text-6xl">
        {title}
      </h1>
      {situation && (
        <p className="mt-3 max-w-prose text-sm leading-relaxed sm:mt-4 sm:text-base">
          {situation}
        </p>
      )}
      {goal && (
        <div className="mt-4 max-w-prose border-l-[3px] border-toon-mustard pl-3 sm:mt-5">
          <h2 className="font-toon text-xs font-extrabold tracking-wide text-toon-mustard uppercase">
            Mục tiêu ca
          </h2>
          <p className="mt-1 text-sm leading-relaxed font-bold sm:text-base">
            {goal}
          </p>
        </div>
      )}
      {children}
    </article>
  );
}
