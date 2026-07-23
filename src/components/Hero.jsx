import { useState, useEffect, useRef, Suspense, lazy } from "react";
import { motion, AnimatePresence, useInView } from "framer-motion";
import { profile, socials } from "../data/content";
import Icon from "./ui/Icons";
import ErrorBoundary from "./ui/ErrorBoundary";

const HeroScene = lazy(() => import("./three/HeroScene"));

export default function Hero() {
  const [wordIndex, setWordIndex] = useState(0);
  const words = profile.rotatingWords;

  const sceneRef = useRef(null);
  // Only run the 3D render loop while the hero is on screen.
  const sceneInView = useInView(sceneRef, { amount: 0.05 });

  useEffect(() => {
    const id = setInterval(() => setWordIndex((i) => (i + 1) % words.length), 2600);
    return () => clearInterval(id);
  }, [words.length]);

  return (
    <section
      id="top"
      className="relative flex min-h-[100svh] items-center overflow-hidden bg-radial"
    >
      {/* 3D backdrop */}
      <div ref={sceneRef} className="pointer-events-none absolute inset-0 opacity-90">
        <ErrorBoundary fallback={<div className="absolute inset-0 bg-grid opacity-40" />}>
          <Suspense fallback={null}>
            <HeroScene active={sceneInView} />
          </Suspense>
        </ErrorBoundary>
      </div>

      {/* fade so text stays readable */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[var(--color-bg)]/30 via-transparent to-[var(--color-bg)]" />

      {/* content */}
      <div className="container-x pointer-events-none relative z-10 pt-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="pointer-events-auto inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-sm"
        >
          <span className="relative flex h-2 w-2">
            <span className="pulse-dot absolute inline-flex h-full w-full rounded-full bg-emerald-400" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
          </span>
          <span className="text-[var(--color-muted)]">{profile.status}</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="font-display mt-6 max-w-4xl text-5xl font-bold leading-[1.05] tracking-tight sm:text-6xl md:text-7xl"
        >
          Hi, I'm {profile.name}.
          <br />
          <span className="text-[var(--color-muted)]">I build </span>
          <span className="relative inline-block align-top">
            <AnimatePresence mode="wait">
              <motion.span
                key={words[wordIndex]}
                initial={{ opacity: 0, y: 20, rotateX: -40 }}
                animate={{ opacity: 1, y: 0, rotateX: 0 }}
                exit={{ opacity: 0, y: -20, rotateX: 40 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="gradient-text glow-text inline-block"
              >
                {words[wordIndex]}
              </motion.span>
            </AnimatePresence>
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.5 }}
          className="mt-6 max-w-xl text-lg leading-relaxed text-[var(--color-muted)]"
        >
          {profile.tagline}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.65 }}
          className="pointer-events-auto mt-9 flex flex-wrap items-center gap-4"
        >
          <a href="#work" className="btn btn-primary">
            View my work
            <Icon name="arrowRight" size={18} />
          </a>
          <a href="#contact" className="btn btn-ghost">
            Get in touch
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.8 }}
          className="pointer-events-auto mt-10 flex items-center gap-5"
        >
          {socials.map((s) => (
            <a
              key={s.name}
              href={s.url}
              target="_blank"
              rel="noreferrer"
              aria-label={s.name}
              className="text-[var(--color-muted)] transition-all hover:-translate-y-0.5 hover:text-[var(--accent)]"
            >
              <Icon name={s.icon} size={22} />
            </a>
          ))}
          <span className="ml-1 flex items-center gap-1.5 text-sm text-[var(--color-muted)]">
            <Icon name="location" size={16} />
            {profile.location}
          </span>
        </motion.div>
      </div>

      {/* scroll cue */}
      <motion.a
        href="#about"
        aria-label="Scroll down"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.1 }}
        className="pointer-events-auto absolute bottom-7 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-[var(--color-muted)] sm:flex"
      >
        <span className="font-mono text-[0.7rem] uppercase tracking-[0.3em]">Scroll</span>
        <motion.span
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
        >
          <Icon name="arrowDown" size={18} />
        </motion.span>
      </motion.a>
    </section>
  );
}
