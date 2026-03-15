import Hero from "@/components/Hero";
import FlowSteps from "@/components/FlowSteps";
import ProofTerminal from "@/components/ProofTerminal";
import StatsBar from "@/components/StatsBar";
import CursorTrail from "@/components/CursorTrail";

// Vaultless Core Landing Page
export default function Home() {
  return (
    <main className="min-h-screen bg-background text-foreground overflow-hidden relative">
      <CursorTrail />

      <div className="max-w-7xl mx-auto px-6 py-20 relative z-10 flex flex-col gap-32">
        <Hero />

        <StatsBar />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <FlowSteps />
          <ProofTerminal />
        </div>
      </div>
    </main>
  );
}
