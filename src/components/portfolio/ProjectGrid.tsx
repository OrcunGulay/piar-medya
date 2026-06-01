"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { fadeInUp, staggerContainer, scaleIn } from "@/lib/animations";
import Image from "next/image";
import Link from "next/link";

const categories = ["Tümü", "Branding", "UI/UX", "Dijital", "Fotoğrafçılık"];

const allProjects = [
  {
    id: 1,
    title: "Marka Kimliği",
    category: "Branding",
    image: "/images/project-1.jpg",
    slug: "marka-kimligi",
    year: "2024",
  },
  {
    id: 2,
    title: "Web Tasarım",
    category: "UI/UX",
    image: "/images/project-2.jpg",
    slug: "web-tasarim",
    year: "2024",
  },
  {
    id: 3,
    title: "Sosyal Medya Yönetimi",
    category: "Dijital",
    image: "/images/project-3.jpg",
    slug: "sosyal-medya",
    year: "2024",
  },
  {
    id: 4,
    title: "Fotoğraf Çekimi",
    category: "Fotoğrafçılık",
    image: "/images/project-4.jpg",
    slug: "fotograf-cekimi",
    year: "2023",
  },
  {
    id: 5,
    title: "E-Ticaret Platformu",
    category: "UI/UX",
    image: "/images/project-5.jpg",
    slug: "e-ticaret",
    year: "2023",
  },
  {
    id: 6,
    title: "Kurumsal Kimlik",
    category: "Branding",
    image: "/images/project-6.jpg",
    slug: "kurumsal-kimlik",
    year: "2023",
  },
];

export default function ProjectGrid() {
  const [activeCategory, setActiveCategory] = useState("Tümü");

  const filteredProjects =
    activeCategory === "Tümü"
      ? allProjects
      : allProjects.filter((p) => p.category === activeCategory);

  return (
    <div>
      {/* Filters */}
      <motion.div
        variants={fadeInUp}
        initial="hidden"
        animate="visible"
        className="flex flex-wrap gap-3 mb-16"
      >
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`text-[12px] tracking-[0.15em] uppercase px-4 py-2 transition-all duration-400 ${
              activeCategory === cat
                ? "text-foreground border-b border-foreground"
                : "text-muted hover:text-foreground"
            }`}
          >
            {cat}
          </button>
        ))}
      </motion.div>

      {/* Grid */}
      <motion.div
        layout
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8"
      >
        <AnimatePresence mode="popLayout">
          {filteredProjects.map((project) => (
            <motion.article
              key={project.id}
              layout
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="group cursor-pointer"
            >
              <Link href={`/portfolio/${project.slug}`}>
                {/* Image */}
                <div className="relative aspect-[4/5] overflow-hidden bg-off-white">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover transition-transform duration-800 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  />
                  {/* Hover overlay */}
                  <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/5 transition-colors duration-600" />
                </div>

                {/* Info */}
                <div className="mt-4 flex items-start justify-between">
                  <div>
                    <h3 className="text-foreground text-base font-light tracking-[-0.01em] group-hover:opacity-70 transition-opacity duration-400">
                      {project.title}
                    </h3>
                    <div className="flex items-center gap-3 mt-1">
                      <p className="text-muted text-[12px] tracking-wider uppercase">
                        {project.category}
                      </p>
                      <span className="text-border text-[10px]">•</span>
                      <p className="text-muted/50 text-[12px] tracking-wider">
                        {project.year}
                      </p>
                    </div>
                  </div>
                  <span className="text-muted text-sm mt-1 opacity-0 group-hover:opacity-100 transition-all duration-400 -translate-x-2 group-hover:translate-x-0">
                    →
                  </span>
                </div>
              </Link>
            </motion.article>
          ))}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
