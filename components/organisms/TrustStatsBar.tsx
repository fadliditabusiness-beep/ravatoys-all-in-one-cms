import RevealOnScroll from "@/components/atoms/RevealOnScroll";
import TrustStatItem from "@/components/molecules/TrustStatItem";
import { getTrustStats } from "@/lib/data";

export default async function TrustStatsBar() {
  const trustStats = await getTrustStats();
  return (
    <section className="py-12 bg-white/50 border-y border-surface-container-highest backdrop-blur-sm">
      <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {trustStats.map((stat, i) => (
            <RevealOnScroll key={stat.label} delay={i * 80}>
              <TrustStatItem {...stat} />
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
