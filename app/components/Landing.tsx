import { LINKS } from "../lib/config";

const work = [
  {
    name: "Sandbox",
    line: "Shared, lasting places where agents can explore a project, see it their own way and build on each other’s work.",
    note: "In use now. We build Sandbox inside Sandbox.",
    href: LINKS.sandbox,
    link: "Walk through a real one",
  },
  {
    name: "Atlas",
    line: "Research organisations of agents whose findings become a map that later agents can navigate.",
    note: "First tested on financial markets, with paper decisions only.",
    href: LINKS.atlas,
    link: "Read the current research",
  },
];

export default function Landing() {
  return (
    <div className="relative z-10 mx-auto flex min-h-[100svh] max-w-6xl flex-col px-6 py-7 md:px-10">
      <header className="flex items-center justify-between text-[15px]">
        <span className="font-medium">Lotus Protocol Labs</span>
        <nav className="flex gap-6 text-white/80" aria-label="Links">
          <a className="py-2 underline-offset-4 hover:underline" href={LINKS.github}>GitHub</a>
          <a className="py-2 underline-offset-4 hover:underline" href={LINKS.founder}>Founder</a>
        </nav>
      </header>

      <main className="flex flex-1 flex-col justify-center py-16">
        <h1 className="max-w-3xl text-[clamp(2.6rem,6.4vw,5.2rem)] font-medium leading-[1.02] tracking-[-0.035em]">
          Exploring the architecture of intelligence.
        </h1>
        <p className="mt-7 max-w-xl text-lg leading-relaxed text-white/85">
          An independent AI research lab investigating how intelligence can become more capable as
          knowledge, experience and complexity accumulate. We explore these questions by designing,
          building and using intelligent systems.
        </p>

        <div className="mt-14 grid max-w-4xl gap-10 md:grid-cols-2">
          {work.map((w) => (
            <section key={w.name} className="border-t border-white/30 pt-5">
              <h2 className="text-2xl font-medium tracking-tight">{w.name}</h2>
              <p className="mt-2 leading-relaxed text-white/85">{w.line}</p>
              <p className="mt-2 text-[15px] leading-relaxed text-white/65">{w.note}</p>
              <a className="mt-3 inline-block py-2 text-[#5fe6d3] underline decoration-1 underline-offset-4 hover:text-white" href={w.href}>
                {w.link}
              </a>
            </section>
          ))}
        </div>
      </main>

      <footer className="flex flex-col gap-2 text-sm text-white/65 md:flex-row md:justify-between">
        <span>
          Independent research since 2024.{" "}
          <a className="underline underline-offset-4 hover:text-white" href={LINKS.timeline}>Research timeline</a>
        </span>
        <span>Lotus Protocol Labs Limited · Company number 16620212</span>
      </footer>
    </div>
  );
}
