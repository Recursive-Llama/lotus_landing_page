import Image from "next/image";
import { LINKS } from "../lib/config";

export default function Landing() {
  return (
    <div className="relative z-10 mx-auto flex min-h-[100svh] max-w-6xl flex-col px-6 py-7 md:px-10">
      <header className="flex items-center justify-between text-[15px]">
        <Image src="/lotus-protocol-labs-teal.png" alt="Lotus Protocol Labs" width={480} height={368} className="h-12 w-auto md:h-16" priority unoptimized />
        <a className="py-2 text-white/80 underline-offset-4 hover:text-white hover:underline" href={LINKS.founder}>
          Founder
        </a>
      </header>

      <main className="flex flex-1 flex-col justify-center py-20">
        <h1 className="max-w-3xl text-[clamp(2.6rem,6.4vw,5.2rem)] font-medium leading-[1.02] tracking-[-0.035em]">
          Exploring the architecture of intelligence.
        </h1>
        <p className="mt-7 max-w-xl text-lg leading-relaxed text-white/85">
          An independent AI research lab investigating how intelligence can become more capable as
          knowledge, experience and complexity accumulate. We explore these questions by designing,
          building and using intelligent systems.
        </p>
        <a
          className="mt-12 self-start py-2 text-lg font-medium text-[#5fe6d3] underline decoration-1 underline-offset-[6px] hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#5fe6d3]"
          href={LINKS.github}
        >
          Explore our research on GitHub
        </a>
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
