import { SiteHeader } from './SiteHeader';
import { SiteFooter } from './SiteFooter';

/** Shared shell for About, Privacy and Terms: same header, footer and type as the homepage. */
export function InfoPage({
  label,
  title,
  intro,
  updated,
  children,
}: {
  label: string;
  title: string;
  intro: React.ReactNode;
  updated?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-tc-cream font-body text-tc-ink">
      <SiteHeader />
      <main className="mx-auto max-w-3xl px-5 pb-20 pt-14 sm:pt-20">
        <p className="tc-label">{label}</p>
        <h1 className="mt-4 font-display text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">
          {title}
        </h1>
        <div className="mt-5 max-w-2xl text-lg leading-relaxed text-tc-muted">{intro}</div>
        {updated && <p className="mt-4 text-sm text-tc-muted">Last updated {updated}</p>}
        <div className="mt-12 space-y-10">{children}</div>
      </main>
      <SiteFooter />
    </div>
  );
}

/** A titled section with the honey left rule used across the homepage. */
export function InfoSection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="border-l-2 border-tc-honey pl-5">
      <h2 className="font-display text-2xl font-semibold">{title}</h2>
      <div className="mt-3 space-y-3 text-[15px] leading-relaxed text-tc-muted [&_strong]:text-tc-ink [&_a]:font-semibold [&_a]:text-tc-ink [&_a]:underline [&_a]:underline-offset-4 [&_ul]:list-disc [&_ul]:space-y-1.5 [&_ul]:pl-5">
        {children}
      </div>
    </section>
  );
}

/** Cream card with an accent bar, for the short-version summary at the top. */
export function InfoCard({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="tc-card p-6 pl-8 sm:p-7 sm:pl-9">
      <span className="tc-bar bg-tc-sage" aria-hidden="true" />
      <p className="tc-label">{label}</p>
      <div className="mt-3 space-y-2 text-[15px] leading-relaxed text-tc-ink [&_ul]:list-disc [&_ul]:space-y-1.5 [&_ul]:pl-5">
        {children}
      </div>
    </div>
  );
}
