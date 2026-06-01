"use client";

import { motion } from "framer-motion";
import AnimatedText from "@/components/ui/AnimatedText";

export default function Hero() {
  return (
    <section className="relative h-screen flex flex-col items-center justify-center px-6 overflow-hidden">
      {/* Background subtle gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-off-white to-background" />

      {/* Content */}
      <div className="relative z-10 text-center max-w-5xl mx-auto">
        {/* Small label */}
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="text-muted text-[11px] tracking-[0.35em] uppercase mb-8 font-medium"
        >
          Dijital Tasarım & Medya
        </motion.p>

        {/* Main title — large display */}
        <AnimatedText
          text="Hikayenizi Görsel Bir"
          as="h1"
          mode="word"
          className="text-[clamp(2.5rem,7vw,6rem)] font-extralight tracking-[-0.03em] leading-[0.95] text-foreground"
        />
        <AnimatedText
          text="Deneyime Dönüştürüyoruz"
          as="h1"
          mode="word"
          delay={0.3}
          className="text-[clamp(2.5rem,7vw,6rem)] font-extralight tracking-[-0.03em] leading-[0.95] text-foreground mt-1"
        />

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="text-muted text-body-lg max-w-lg mx-auto mt-10 leading-relaxed font-light"
        >
          Minimalist yaklaşım, güçlü içerik. Markanızı dijital dünyada
          öne çıkaracak tasarım çözümleri sunuyoruz.
        </motion.p>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="mt-12 flex items-center justify-center gap-6"
        >
          <a
            href="/portfolio"
            className="text-foreground text-[13px] font-medium tracking-[0.15em] uppercase border-b border-foreground pb-1 hover:opacity-60 transition-opacity duration-400"
          >
            Çalışmalarımız
          </a>
          <span className="text-border">—</span>
          <a
            href="/iletisim"
            className="text-muted text-[13px] font-medium tracking-[0.15em] uppercase hover:text-foreground transition-colors duration-400"
          >
            İletişim
          </a>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 0.6 }}
        className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3"
      >
        <span className="text-muted text-[10px] tracking-[0.3em] uppercase">
          Keşfet
        </span>
        <div className="scroll-indicator">
          <svg
            width="20"
            height="30"
            viewBox="0 0 20 30"
            fill="none"
            className="text-muted"
          >
            <rect
              x="1"
              y="1"
              width="18"
              height="28"
              rx="9"
              stroke="currentColor"
              strokeWidth="1"
            />
            <motion.circle
              cx="10"
              cy="10"
              r="2"
              fill="currentColor"
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            />
          </svg>
        </div>
      </motion.div>
    </section>
  );
}
