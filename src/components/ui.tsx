import type { ReactNode } from "react";

export function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto max-w-6xl px-4 sm:px-6 ${className}`}>{children}</div>;
}

export function Section({
  id,
  title,
  intro,
  eyebrow,
  action,
  children,
}: {
  id?: string;
  title: string;
  intro?: string;
  eyebrow?: string;
  action?: ReactNode;
  children: ReactNode;
}) {
  const headingId = id ? `${id}-title` : undefined;
  return (
    <section id={id} aria-labelledby={headingId} className="py-14 sm:py-20">
      <Container>
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            {eyebrow ? (
              <p className="font-mono text-xs font-semibold uppercase tracking-widest text-accent">{eyebrow}</p>
            ) : null}
            <h2 id={headingId} className="mt-1 text-2xl font-bold tracking-tight sm:text-3xl">
              {title}
            </h2>
            {intro ? <p className="mt-2.5 max-w-3xl text-muted">{intro}</p> : null}
          </div>
          {action ? <div className="shrink-0">{action}</div> : null}
        </div>
        <div className="mt-8">{children}</div>
      </Container>
    </section>
  );
}

export function StackBadge({ name }: { name: string }) {
  return (
    <li className="rounded-full border border-border bg-background px-2.5 py-0.5 font-mono text-xs text-muted">
      {name}
    </li>
  );
}

export function StackList({ items, label }: { items: string[]; label: string }) {
  return (
    <ul className="flex flex-wrap gap-1.5" aria-label={label}>
      {items.map((s) => (
        <StackBadge key={s} name={s} />
      ))}
    </ul>
  );
}

export function StatTile({ value, label }: { value: string; label: string }) {
  return (
    <div className="group relative flex flex-col-reverse overflow-hidden rounded-2xl border border-border bg-surface p-5 shadow-xs transition duration-200 hover:-translate-y-0.5 hover:border-accent">
      <span
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-0.5 bg-accent/25 transition group-hover:bg-accent"
      />
      <dt className="mt-1.5 text-sm leading-snug text-muted">{label}</dt>
      <dd className="font-mono text-3xl font-bold tracking-tight text-accent sm:text-4xl">{value}</dd>
    </div>
  );
}

export function BulletList({ items }: { items: string[] }) {
  return (
    <ul className="space-y-2.5">
      {items.map((item) => (
        <li key={item} className="flex gap-3">
          <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}
