import type { Metadata } from "next";
import PageTransition from "@/components/layout/PageTransition";
import AnimatedText from "@/components/ui/AnimatedText";
import SectionDivider from "@/components/ui/SectionDivider";
import Image from "next/image";

export const metadata: Metadata = {
  title: "Hakkımda",
  description:
    "Dijital pazarlama, web tasarımı ve sosyal medya yönetimi alanlarında deneyimli ekibimizi tanıyın.",
};

const skills = [
  { label: "Web Tasarım", level: "İleri" },
  { label: "UI/UX Design", level: "İleri" },
  { label: "Marka Kimliği", level: "İleri" },
  { label: "Sosyal Medya", level: "Uzman" },
  { label: "Dijital Pazarlama", level: "Uzman" },
  { label: "Fotoğrafçılık", level: "Orta-İleri" },
];

const experience = [
  {
    year: "2022 — Günümüz",
    role: "Kurucu & Kreatif Direktör",
    company: "Piar Medya",
  },
  {
    year: "2020 — 2022",
    role: "Kıdemli Dijital Pazarlama Uzmanı",
    company: "Ajans İstanbul",
  },
  {
    year: "2018 — 2020",
    role: "Web Tasarımcı",
    company: "Creative Studio",
  },
];

export default function HakkimdaPage() {
  return (
    <PageTransition>
      <section className="pt-32 lg:pt-40 pb-section px-6 lg:px-12">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 mb-section">
            <div>
              <AnimatedText
                text="Hakkımda"
                as="h1"
                mode="letter"
                className="text-display-xl font-extralight tracking-[-0.03em] text-foreground mb-8"
              />
              <AnimatedText
                text="Dijital dünyada markaların hikayelerini en etkili şekilde anlatan tasarım çözümleri üretiyorum."
                as="p"
                mode="line"
                delay={0.3}
                className="text-muted text-body-lg leading-relaxed font-light"
              />
            </div>
            <div className="relative aspect-[4/5] overflow-hidden bg-off-white">
              <Image
                src="/images/about.jpg"
                alt="Piar Medya - Hakkımda"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
                priority
              />
            </div>
          </div>

          <SectionDivider className="mb-section" />

          {/* Experience */}
          <div className="mb-section">
            <AnimatedText
              text="Deneyim"
              as="h2"
              mode="word"
              className="text-display-md font-extralight tracking-[-0.02em] text-foreground mb-12"
            />
            <div className="space-y-0">
              {experience.map((item, i) => (
                <div
                  key={i}
                  className="grid grid-cols-1 md:grid-cols-3 gap-4 py-8 border-b border-border group hover:bg-off-white/50 transition-colors duration-400 -mx-4 px-4"
                >
                  <p className="text-muted text-caption tracking-wider uppercase font-medium">
                    {item.year}
                  </p>
                  <p className="text-foreground text-body font-light">
                    {item.role}
                  </p>
                  <p className="text-muted text-body font-light">
                    {item.company}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <SectionDivider className="mb-section" />

          {/* Skills */}
          <div>
            <AnimatedText
              text="Yetenekler"
              as="h2"
              mode="word"
              className="text-display-md font-extralight tracking-[-0.02em] text-foreground mb-12"
            />
            <div className="grid grid-cols-2 md:grid-cols-3 gap-x-8 gap-y-6">
              {skills.map((skill, i) => (
                <div key={i} className="py-4 border-b border-border">
                  <p className="text-foreground text-body font-light mb-1">
                    {skill.label}
                  </p>
                  <p className="text-muted text-caption tracking-wider uppercase">
                    {skill.level}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
