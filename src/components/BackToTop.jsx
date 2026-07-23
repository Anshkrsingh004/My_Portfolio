import { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Icon from "./ui/Icons";

export default function BackToTop() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 700);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.a
          href="#top"
          aria-label="Back to top"
          initial={{ opacity: 0, scale: 0.6, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.6, y: 10 }}
          transition={{ duration: 0.25 }}
          className="glow fixed bottom-6 left-6 z-40 grid h-12 w-12 place-items-center rounded-full glass text-[var(--accent)] transition-colors hover:text-[var(--color-ink)]"
        >
          <Icon name="arrowUp" size={20} />
        </motion.a>
      )}
    </AnimatePresence>
  );
}
