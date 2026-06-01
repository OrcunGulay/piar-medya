"use client";

import { motion } from "framer-motion";
import { fadeInUp, staggerContainer } from "@/lib/animations";
import SectionDivider from "@/components/ui/SectionDivider";
import Link from "next/link";

const socialLinks = [
  { label: "Instagram", href: "https://instagram.com" },
  { label: "LinkedIn", href: "https://linkedin.com" },
  { label: "Behance", href: "https://behance.net" },
];

export default function Footer() {
  return (
    <footer className="pt-section-sm pb-12 px-6 lg:px-12">
      <div className="max-w-7xl mx-auto">
        <SectionDivider className="mb-12" />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="flex flex-col md:flex-row items-start md:items-end justify-between gap-8"
        >
          {/* Left — Branding */}
          <motion.div variants={fadeInUp}>
            <p className="text-foreground font-light text-lg tracking-[0.2em] uppercase mb-3">
              Piar Medya
            </p>
            <p className="text-muted text-sm leading-relaxed max-w-xs">
              Dijital dünyada minimalist ve etkili çözümler.
            </p>
          </motion.div>

          {/* Center — Nav */}
          <motion.nav variants={fadeInUp} className="flex gap-6">
            <Link
              href="/portfolio"
              className="text-muted text-xs tracking-[0.15em] uppercase hover:text-foreground transition-colors duration-400"
            >
              Portfolyo
            </Link>
            <Link
              href="/hakkimda"
              className="text-muted text-xs tracking-[0.15em] uppercase hover:text-foreground transition-colors duration-400"
            >
              Hakkımda
            </Link>
            <Link
              href="/iletisim"
              className="text-muted text-xs tracking-[0.15em] uppercase hover:text-foreground transition-colors duration-400"
            >
              İletişim
            </Link>
          </motion.nav>

          {/* Right — Social */}
          <motion.div variants={fadeInUp} className="flex gap-5">
            {socialLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted text-xs tracking-[0.1em] uppercase hover:text-foreground transition-colors duration-400"
              >
                {link.label}
              </a>
            ))}
          </motion.div>
        </motion.div>

        {/* Copyright */}
        <motion.p
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="text-muted/50 text-xs text-center mt-16 tracking-wider"
        >
          © {new Date().getFullYear()} Piar Medya. Tüm hakları saklıdır.
        </motion.p>
      </div>
    </footer>
  );
}
