"use client";

import { motion } from "framer-motion";
import { fadeInUp, slideInFromRight } from "@/lib/animations";
import AnimatedText from "@/components/ui/AnimatedText";
import SectionDivider from "@/components/ui/SectionDivider";
import Image from "next/image";

export default function About() {
  return (
    <section className="py-section px-6 lg:px-12 bg-off-white">
      <div className="max-w-7xl mx-auto">
        <SectionDivider className="mb-16" />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Left — Text */}
          <div>
            <motion.p
              variants={fadeInUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="text-muted text-[11px] tracking-[0.35em] uppercase mb-6 font-medium"
            >
              Hakkımızda
            </motion.p>

            <AnimatedText
              text="Tasarımda Sadelik, İçerikte Derinlik"
              as="h2"
              mode="word"
              className="text-display-md font-extralight tracking-[-0.02em] text-foreground mb-8"
            />

            <motion.p
              variants={fadeInUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="text-muted text-body leading-[1.85] mb-6"
            >
              Dijital pazarlama, web tasarımı ve sosyal medya yönetimi
              alanlarında deneyime sahibiz. Çeşitli reklam ajanslarında
              edindiğimiz tecrübelerle, işletmelerin dijital dünyada başarılı
              bir şekilde varlık göstermelerine yardımcı oluyoruz.
            </motion.p>

            <motion.p
              variants={fadeInUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="text-muted text-body leading-[1.85] mb-10"
            >
              Her projede minimalist bir yaklaşım benimsiyor, gereksiz
              detaylardan arındırılmış, işlevsel ve estetik çözümler
              üretiyoruz.
            </motion.p>

            <motion.a
              variants={fadeInUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              href="/hakkimda"
              className="inline-block text-foreground text-[13px] font-medium tracking-[0.15em] uppercase border-b border-foreground pb-1 hover:opacity-60 transition-opacity duration-400"
            >
              Daha Fazla
            </motion.a>
          </div>

          {/* Right — Image */}
          <motion.div
            variants={slideInFromRight}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="relative aspect-[3/4] bg-background overflow-hidden"
          >
            <Image
              src="/images/about.jpg"
              alt="Piar Medya studio"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
