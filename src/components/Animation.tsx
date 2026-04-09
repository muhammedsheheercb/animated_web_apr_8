"use client";
import {
  motion,
  useScroll,
  useTransform,
  type Easing,
  type MotionValue,
} from "framer-motion";
import { useRef } from "react";

interface AnimatedContentProps {
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
  delay?: number;
  duration?: number;
}

interface TextAnimationProps {
  text: string;
  className?: string;
  delay?: number;
  duration?: number;
}

// Utility function to combine classes
const combineClasses = (...classes: (string | undefined)[]): string => {
  return classes.filter(Boolean).join(" ");
};

// heare start

// 31. Optimized Fade In Up (Standard Element Entrance)
export const FadeInUp: React.FC<
  AnimatedContentProps & {
    initialY?: number;
    initialOpacity?: number;
    once?: boolean;
    margin?: string;
    ease?: Easing | Easing[];
  }
> = ({
  children,
  className = "",
  style = {},
  delay = 0.3,
  duration = 1.5,
  initialY = 80,
  initialOpacity = 0,
  once = false,
  margin = "-10%",
  ease = [0.22, 1, 0.36, 1],
}) => {
  return (
    <motion.div
      className={className}
      style={style}
      initial={{ opacity: initialOpacity, y: initialY }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, margin }}
      transition={{ duration, ease, delay }}
    >
      {children}
    </motion.div>
  );
};

// 32. Optimized Stagger Text Reveal (Word by Word Mask)
export const StaggerTextReveal: React.FC<TextAnimationProps> = ({
  text,
  className = "",
  delay = 0,
  // duration = 0.8,
}) => {
  const words = text.split(" ");

  const container = {
    hidden: { opacity: 0 },
    visible: (i: number = 1) => ({
      opacity: 1,
      transition: { staggerChildren: 0.03, delayChildren: delay * i },
    }),
  };

  const child = {
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring" as const,
        damping: 12,
        stiffness: 100,
      },
    },
    hidden: {
      opacity: 0,
      y: 20,
      transition: {
        type: "spring" as const,
        damping: 12,
        stiffness: 100,
      },
    },
  };

  return (
    <motion.div
      style={{ overflow: "visible", display: "flex", flexWrap: "wrap" }}
      variants={container}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-10%" }}
      className={className}
    >
      {words.map((word, index) => (
        <motion.span
          variants={child}
          key={index}
          className="mr-[0.25em] inline-block"
        >
          {word}
        </motion.span>
      ))}
    </motion.div>
  );
};

export const SlideInBottom: React.FC<
  AnimatedContentProps & {
    initialY?: number;
    initialOpacity?: number;
    once?: boolean;
  }
> = ({
  children,
  className = "",
  style = {},
  delay = 0.1,
  duration = 1.2,
  initialY = 50,
  initialOpacity = 0,
  once = false,
}) => {
  return (
    <motion.div
      className={className}
      style={style}
      initial={{ opacity: initialOpacity, y: initialY }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once }}
      transition={{ duration, ease: "easeOut", delay }}
    >
      {children}
    </motion.div>
  );
};
export const SmallToRoatated: React.FC<AnimatedContentProps> = ({
  children,
  className = "",
  style = {},
  delay = 0.1,
  duration = 0.8,
}) => {
  return (
    <motion.div
      className={className}
      style={style}
      initial={{ opacity: 0, scale: 0.4, rotate: -5, y: 60 }}
      whileInView={{ opacity: 1, scale: 1, rotate: 0, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration, ease: "easeOut", delay }}
    >
      {children}
    </motion.div>
  );
};

export const SlideInBottomSpecial: React.FC<AnimatedContentProps> = ({
  children,
  className = "",
  style = {},
  delay = 0.1,
  duration = 1.2,
}) => {
  return (
    <motion.div
      className={className}
      style={style}
      initial={{ opacity: 0, y: 300 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: false }}
      transition={{ duration, ease: "easeOut", delay }}
    >
      {children}
    </motion.div>
  );
};

// 11. Image Zoom Out to Zoom In (Ken Burns effect)
export const ImageZoomOutIn: React.FC<AnimatedContentProps> = ({
  children,
  className = "",
  style = {},
  duration = 1.5,
}) => {
  return (
    <div className={combineClasses("overflow-hidden", className)}>
      <motion.div
        style={style}
        initial={{ scale: 1.2, opacity: 0 }}
        whileInView={{ scale: 1, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration, ease: "easeOut" }}
      >
        {children}
      </motion.div>
    </div>
  );
};

// 12. Image Zoom In to Zoom Out
export const ImageZoomInOut: React.FC<AnimatedContentProps> = ({
  children,
  className = "",
  style = {},
  duration = 1.2,
}) => {
  return (
    <div className={combineClasses("overflow-hidden", className)}>
      <motion.div
        style={style}
        initial={{ scale: 1.2, opacity: 0 }}
        whileInView={{ scale: 1, opacity: 1 }}
        viewport={{ once: false }}
        transition={{ duration, ease: "easeInOut" }}
      >
        {children}
      </motion.div>
    </div>
  );
};

//3.
export const ScrollZoomBg: React.FC<{
  children: React.ReactNode;
  className?: string;
  scale?: number;
  duration?: number;
}> = ({ children, className = "", scale = 1.3, duration = 0.8 }) => {
  return (
    <motion.div
      className={className}
      initial={{ scale: 1 }}
      whileInView={{ scale }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
};

//4.
export const ScrollSlideUp: React.FC<{
  children: React.ReactNode;
  className?: string;
  y?: number;
  duration?: number;
}> = ({ children, className = "", y = 150, duration = 0.5 }) => {
  return (
    <motion.div
      className={className}
      initial={{ y: y, opacity: 0 }}
      whileInView={{ y: 0, opacity: 1 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
};

export const ScrollRevealText: React.FC<TextAnimationProps> = ({
  text,
  className = "",
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 0.9", "start 0.25"],
  });

  const words = text.split(" ");

  return (
    <p
      ref={containerRef}
      className={className} // text-start / text-end fully respected
    >
      {words.map((word, i) => {
        const start = i / words.length;
        const end = start + 1 / words.length;
        return (
          <ScrollWord
            key={i}
            progress={scrollYProgress}
            range={[start, end]}
            word={word + "\u00A0"}
          />
        );
      })}
    </p>
  );
};
const ScrollWord = ({
  progress,
  range,
  word,
}: {
  progress: MotionValue<number>;
  range: number[];
  word: string;
}) => {
  const opacity = useTransform(progress, range, [0.3, 1]);
  return (
    <motion.span style={{ opacity }} className="inline-block">
      {word}
    </motion.span>
  );
};
