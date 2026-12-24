import Image from "next/image";
import { LINKS } from "../lib/config";

export default function Landing() {
  return (
    <div className="relative z-10 mx-auto flex min-h-[100svh] max-w-6xl flex-col px-6 py-7 md:px-10">
      <header className="flex items-center justify-between text-[15px]">
        <span className="flex items-center gap-3 font-medium">
          <Image src="/lotus-mark.png" alt="" width={206} height={156} className="h-9 w-auto md:h-11" priority unoptimized />
          Lotus Protocol Labs
        </span>
        <a className="py-2 text-white/80 underline-offset-4 hover:text-white hover:underline" href={LINKS.founder}>
          Founder
        </a>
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
        <a
          className="mt-10 inline-flex items-center gap-3 self-start rounded-full border border-[#c6a05c]/70 bg-[#0a0b10]/60 px-6 py-3.5 text-lg font-medium transition-colors hover:border-[#e0bd7c] hover:bg-[#c6a05c]/15 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#e0bd7c]"
          href={LINKS.github}
        >
          <svg aria-hidden viewBox="0 0 16 16" className="h-5 w-5 fill-current">
            <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8Z" />
          </svg>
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
