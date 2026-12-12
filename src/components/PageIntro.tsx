export default function PageIntro({ eyebrow, title, lead }: { eyebrow?: string; title: string; lead?: string }) {
  return (
    <section className="pt-20 pb-12 md:pt-28">
      {eyebrow && <p className="font-mono text-sm text-accent">{eyebrow}</p>}
      <h1 className="mt-3 max-w-3xl text-4xl font-semibold leading-tight md:text-6xl">{title}</h1>
      {lead && <p className="mt-5 max-w-2xl text-lg text-muted">{lead}</p>}
    </section>
  );
}
