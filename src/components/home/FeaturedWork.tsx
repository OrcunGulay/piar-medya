"use client";

import { motion } from "framer-motion";
import { fadeInUp, staggerContainer, scaleIn } from "@/lib/animations";
import AnimatedText from "@/components/ui/AnimatedText";
import SectionDivider from "@/components/ui/SectionDivider";
import Image from "next/image";
import Link from "next/link";

const projects = [
  {
    id: 1,
    title: "Marka Kimliği",
    category: "Branding",
    image: "/images/project-1.jpg",
    slug: "marka-kimligi",
    aspect: "aspect-[4/5]",
  },
  {
    id: 2,
    title: "Web Tasarım",
    category: "UI/UX",
    image: "/images/project-2.jpg",
    slug: "web-tasarim",
    aspect: "aspect-[3/4]",
  },
  {
    id: 3,
    title: "Sosyal Medya",
    category: "Dijital",
    image: "/images/project-3.jpg",
    slug: "sosyal-medya",
    aspect: "aspect-[4/5]",
  },
  {
    id: 4,
    title: "Fotoğraf Çekimi",
    category: "Fotoğrafçılık",
    image: "/images/project-4.jpg",
    slug: "fotograf-cekimi",
    aspect: "aspect-[3/4]",
  },
];

export default function FeaturedWork() {
  return (
    <section className="py-section px-6 lg:px-12">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between mb-16 gap-6">
          <div>
            <motion.p
              variants={fadeInUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="text-muted text-[11px] tracking-[0.35em] uppercase mb-4 font-medium"
            >
              Seçili Projeler
            </motion.p>
            <AnimatedText
              text="Öne Çıkan Çalışmalar"
              as="h2"
              mode="word"
              className="text-display-lg font-extralight tracking-[-0.025em] text-foreground"
            />
          </div>
          <motion.div
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <Link
              href="/portfolio"
              className="text-muted text-[13px] font-medium tracking-[0.15em] uppercase hover:text-foreground transition-colors duration-400 border-b border-muted/30 pb-1 hover:border-foreground"
            >
              Tümünü Gör
            </Link>
          </motion.div>
        </div>

        <SectionDivider className="mb-16" />

        {/* Project Grid — Masonry-like layout */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8"
        >
          {projects.map((project, index) => (
            <motion.article
              key={project.id}
              variants={scaleIn}
              className={`group cursor-pointer ${
                index % 3 === 0 ? "md:mt-0" : "md:mt-12"
              }`}
            >
              <Link href={`/portfolio/${project.slug}`}>
                {/* Image */}
                <div
                  className={`relative ${project.aspect} overflow-hidden bg-off-white`}
                >
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover transition-transform duration-800 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                  {/* Hover overlay */}
                  <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/5 transition-colors duration-600" />
                </div>

                {/* Text */}
                <div className="mt-5 flex items-start justify-between">
                  <div>
                    <h3 className="text-foreground text-lg font-light tracking-[-0.01em] group-hover:opacity-70 transition-opacity duration-400">
                      {project.title}
                    </h3>
                    <p className="text-muted text-[13px] tracking-wider uppercase mt-1">
                      {project.category}
                    </p>
                  </div>
                  <span className="text-muted text-sm mt-1 opacity-0 group-hover:opacity-100 transition-opacity duration-400 -translate-x-2 group-hover:translate-x-0 transition-transform">
                    →
                  </span>
                </div>
              </Link>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
