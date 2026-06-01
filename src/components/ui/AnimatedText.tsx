"use client";

import { motion } from "framer-motion";
import { letterStagger, letterItem, fadeInUp } from "@/lib/animations";

interface AnimatedTextProps {
  text: string;
  className?: string;
  as?: "h1" | "h2" | "h3" | "p" | "span";
  mode?: "letter" | "word" | "line";
  delay?: number;
}

export default function AnimatedText({
  text,
  className = "",
  as: Tag = "h2",
  mode = "word",
  delay = 0,
}: AnimatedTextProps) {
  if (mode === "letter") {
    const letters = text.split("");
    return (
      <Tag className={className}>
        <motion.span
          variants={{
            ...letterStagger,
            visible: {
              ...letterStagger.visible,
              transition: {
                ...letterStagger.visible.transition,
                delayChildren: delay,
              },
            },
          }}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="inline-block"
        >
          {letters.map((letter, i) => (
            <motion.span
              key={i}
              variants={letterItem}
              className="inline-block"
              style={{ whiteSpace: letter === " " ? "pre" : undefined }}
            >
              {letter === " " ? "\u00A0" : letter}
            </motion.span>
          ))}
        </motion.span>
      </Tag>
    );
  }

  if (mode === "word") {
    const words = text.split(" ");
    return (
      <Tag className={className}>
        <motion.span
          variants={{
            hidden: {},
            visible: {
              transition: { staggerChildren: 0.08, delayChildren: delay },
            },
          }}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="inline"
        >
          {words.map((word, i) => (
            <motion.span
              key={i}
              variants={{
                hidden: { opacity: 0, y: 20 },
                visible: {
                  opacity: 1,
                  y: 0,
                  transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] },
                },
              }}
              className="inline-block mr-[0.3em]"
            >
              {word}
            </motion.span>
          ))}
        </motion.span>
      </Tag>
    );
  }

  // Line mode
  return (
    <Tag className={className}>
      <motion.span
        variants={{
          ...fadeInUp,
          visible: {
            ...fadeInUp.visible,
            transition: {
              ...fadeInUp.visible.transition,
              delay,
            },
          },
        }}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-50px" }}
        className="inline-block"
      >
        {text}
      </motion.span>
    </Tag>
  );
}
