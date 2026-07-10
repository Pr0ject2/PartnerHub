import Link from "next/link";

type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description: string;
  actionHref?: string;
  actionLabel?: string;
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  actionHref,
  actionLabel,
}: SectionHeadingProps) {
  return (
    <div className="grid gap-4 md:grid-cols-[minmax(0,1fr)_auto] md:items-end">
      <div className="max-w-3xl space-y-3">
        <p className="text-xs uppercase tracking-[0.32em] text-[#f59d1a]">{eyebrow}</p>
        <h2 className="text-3xl font-semibold tracking-tight text-white md:text-4xl">
          {title}
        </h2>
        <p className="text-base leading-8 text-white/62">{description}</p>
      </div>
      {actionHref && actionLabel ? (
        <Link
          href={actionHref}
          className="inline-flex items-center justify-center self-start rounded-full border border-[#f59d1a]/25 bg-[#f59d1a]/8 px-5 py-3 text-sm font-medium text-white/92 transition-colors hover:border-[#f59d1a]/45 hover:bg-[#f59d1a]/14 md:self-end"
        >
          {actionLabel}
        </Link>
      ) : null}
    </div>
  );
}

export function Pill({ children }: { children: React.ReactNode }) {
  return (
    <span className="rounded-full border border-[#f59d1a]/18 bg-[#f59d1a]/8 px-3 py-1 text-xs text-white/72">
      {children}
    </span>
  );
}
