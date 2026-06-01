"use client";

import { motion } from "framer-motion";
import { imageReveal } from "@/lib/animations";
import Image from "next/image";

interface ImageRevealProps {
  src: string;
  alt: string;
  width?: number;
  height?: number;
  fill?: boolean;
  className?: string;
  containerClassName?: string;
  priority?: boolean;
  delay?: number;
}

export default function ImageReveal({
  src,
  alt,
  width,
  height,
  fill = false,
  className = "",
  containerClassName = "",
  priority = false,
  delay = 0,
}: ImageRevealProps) {
  return (
    <motion.div
      variants={{
        hidden: imageReveal.hidden,
        visible: {
          ...imageReveal.visible,
          transition: {
            ...imageReveal.visible.transition,
            delay,
          },
        },
      }}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-100px" }}
      className={`img-zoom-container ${containerClassName}`}
    >
      {fill ? (
        <Image
          src={src}
          alt={alt}
          fill
          className={`object-cover ${className}`}
          priority={priority}
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
      ) : (
        <Image
          src={src}
          alt={alt}
          width={width || 800}
          height={height || 600}
          className={`object-cover ${className}`}
          priority={priority}
        />
      )}
    </motion.div>
  );
}
