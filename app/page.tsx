import SpiralBackground from "./components/SpiralBackground";
import Landing from "./components/Landing";

export default function Home() {
  return (
    <div className="relative min-h-[100svh] overflow-hidden bg-[#0a0b10]">
      <SpiralBackground />
      {/* Quiet the spiral behind the words */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{ background: "linear-gradient(90deg, rgba(10,11,16,.84) 0%, rgba(10,11,16,.56) 45%, rgba(10,11,16,0) 85%)" }}
      />
      <Landing />
    </div>
  );
}
