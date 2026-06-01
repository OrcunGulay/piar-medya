import type { Metadata } from "next";
import PageTransition from "@/components/layout/PageTransition";
import ProjectGrid from "@/components/portfolio/ProjectGrid";
import AnimatedText from "@/components/ui/AnimatedText";

export const metadata: Metadata = {
  title: "Portfolyo",
  description:
    "Piar Medya tarafından gerçekleştirilen dijital tasarım, web geliştirme ve marka kimliği projelerini keşfedin.",
};

export default function PortfolioPage() {
  return (
    <PageTransition>
      <section className="pt-32 lg:pt-40 pb-section px-6 lg:px-12">
        <div className="max-w-7xl mx-auto">
          {/* Page Header */}
          <div className="mb-20">
            <AnimatedText
              text="Portfolyo"
              as="h1"
              mode="letter"
              className="text-display-xl font-extralight tracking-[-0.03em] text-foreground"
            />
            <AnimatedText
              text="Seçilmiş projeler ve çalışmalar."
              as="p"
              mode="line"
              delay={0.3}
              className="text-muted text-body-lg mt-6 font-light"
            />
          </div>

          {/* Grid */}
          <ProjectGrid />
        </div>
      </section>
    </PageTransition>
  );
}
