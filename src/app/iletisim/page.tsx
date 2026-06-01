"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { fadeInUp } from "@/lib/animations";
import PageTransition from "@/components/layout/PageTransition";
import AnimatedText from "@/components/ui/AnimatedText";
import SectionDivider from "@/components/ui/SectionDivider";

export default function IletisimPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    console.log("Form submitted:", formData);
  };

  return (
    <PageTransition>
      <section className="pt-32 lg:pt-40 pb-section px-6 lg:px-12">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="mb-20">
            <AnimatedText
              text="İletişim"
              as="h1"
              mode="letter"
              className="text-display-xl font-extralight tracking-[-0.03em] text-foreground"
            />
            <AnimatedText
              text="Projenizi konuşalım."
              as="p"
              mode="line"
              delay={0.3}
              className="text-muted text-body-lg mt-6 font-light"
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
            {/* Left — Contact Info */}
            <div>
              <motion.div
                variants={fadeInUp}
                initial="hidden"
                animate="visible"
                className="space-y-10"
              >
                <div>
                  <p className="text-muted text-[11px] tracking-[0.35em] uppercase mb-3 font-medium">
                    E-posta
                  </p>
                  <a
                    href="mailto:info@piarmedya.com"
                    className="text-foreground text-lg font-light hover:opacity-60 transition-opacity duration-400"
                  >
                    info@piarmedya.com
                  </a>
                </div>

                <div>
                  <p className="text-muted text-[11px] tracking-[0.35em] uppercase mb-3 font-medium">
                    Telefon
                  </p>
                  <a
                    href="tel:+905551234567"
                    className="text-foreground text-lg font-light hover:opacity-60 transition-opacity duration-400"
                  >
                    +90 555 123 45 67
                  </a>
                </div>

                <div>
                  <p className="text-muted text-[11px] tracking-[0.35em] uppercase mb-3 font-medium">
                    Konum
                  </p>
                  <p className="text-foreground text-lg font-light">
                    İstanbul, Türkiye
                  </p>
                </div>

                <SectionDivider />

                <div>
                  <p className="text-muted text-[11px] tracking-[0.35em] uppercase mb-4 font-medium">
                    Sosyal Medya
                  </p>
                  <div className="flex gap-6">
                    {["Instagram", "LinkedIn", "Behance"].map((social) => (
                      <a
                        key={social}
                        href="#"
                        className="text-muted text-[13px] tracking-[0.1em] uppercase hover:text-foreground transition-colors duration-400"
                      >
                        {social}
                      </a>
                    ))}
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Right — Form */}
            <motion.form
              variants={fadeInUp}
              initial="hidden"
              animate="visible"
              onSubmit={handleSubmit}
              className="space-y-8"
            >
              <div>
                <label
                  htmlFor="name"
                  className="block text-muted text-[11px] tracking-[0.35em] uppercase mb-3 font-medium"
                >
                  İsim
                </label>
                <input
                  id="name"
                  type="text"
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  className="w-full bg-transparent border-b border-border py-3 text-foreground text-body font-light focus:outline-none focus:border-foreground transition-colors duration-400 placeholder:text-muted/40"
                  placeholder="Adınız Soyadınız"
                  required
                />
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="block text-muted text-[11px] tracking-[0.35em] uppercase mb-3 font-medium"
                >
                  E-posta
                </label>
                <input
                  id="email"
                  type="email"
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                  className="w-full bg-transparent border-b border-border py-3 text-foreground text-body font-light focus:outline-none focus:border-foreground transition-colors duration-400 placeholder:text-muted/40"
                  placeholder="email@ornek.com"
                  required
                />
              </div>

              <div>
                <label
                  htmlFor="subject"
                  className="block text-muted text-[11px] tracking-[0.35em] uppercase mb-3 font-medium"
                >
                  Konu
                </label>
                <input
                  id="subject"
                  type="text"
                  value={formData.subject}
                  onChange={(e) =>
                    setFormData({ ...formData, subject: e.target.value })
                  }
                  className="w-full bg-transparent border-b border-border py-3 text-foreground text-body font-light focus:outline-none focus:border-foreground transition-colors duration-400 placeholder:text-muted/40"
                  placeholder="Proje konusu"
                />
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="block text-muted text-[11px] tracking-[0.35em] uppercase mb-3 font-medium"
                >
                  Mesaj
                </label>
                <textarea
                  id="message"
                  rows={5}
                  value={formData.message}
                  onChange={(e) =>
                    setFormData({ ...formData, message: e.target.value })
                  }
                  className="w-full bg-transparent border-b border-border py-3 text-foreground text-body font-light focus:outline-none focus:border-foreground transition-colors duration-400 resize-none placeholder:text-muted/40"
                  placeholder="Projeniz hakkında kısa bilgi verin..."
                  required
                />
              </div>

              <button
                type="submit"
                className="text-foreground text-[13px] font-medium tracking-[0.15em] uppercase border-b border-foreground pb-1 hover:opacity-60 transition-opacity duration-400 mt-4"
              >
                Gönder
              </button>
            </motion.form>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
