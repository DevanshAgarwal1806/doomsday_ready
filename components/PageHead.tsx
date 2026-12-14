/** Shared page header: kicker, giant title, lead, soft green glow. */
export function PageHead({ kicker, title, lead, children }: { kicker: string; title: string; lead?: string; children?: React.ReactNode }) {
  return (
    <header className="relative overflow-hidden pb-12 pt-36 md:pt-44">
      <div className="pointer-events-none absolute left-1/2 top-0 h-[520px] w-[1100px] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(79_191_126/.22),transparent)] blur-2xl" aria-hidden="true" />
      <div className="relative mx-auto max-w-[1320px] px-6">
        <p className="mono text-[12px] tracking-[0.25em] text-doom-bright">{kicker}</p>
        <h1 className="display mt-3 text-7xl md:text-9xl">{title}</h1>
        {lead && <p className="mt-5 max-w-[60ch] text-lg leading-relaxed text-muted">{lead}</p>}
        {children}
      </div>
    </header>
  );
}
