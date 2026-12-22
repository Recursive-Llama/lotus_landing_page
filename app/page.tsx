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
        style={{ background: "linear-gradient(90deg, rgba(10,11,16,.88) 0%, rgba(10,11,16,.66) 50%, rgba(10,11,16,.15) 100%)" }}
      />
      <Landing />
    </div>
  );
}
