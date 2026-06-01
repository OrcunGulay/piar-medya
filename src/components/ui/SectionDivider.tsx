"use client";

import { motion } from "framer-motion";
import { lineExpand } from "@/lib/animations";

interface SectionDividerProps {
  className?: string;
}

export default function SectionDivider({ className = "" }: SectionDividerProps) {
  return (
    <motion.div
      variants={lineExpand}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-50px" }}
      className={`h-px bg-border origin-left ${className}`}
    />
  );
}
