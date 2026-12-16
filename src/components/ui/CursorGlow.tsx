"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValue, useSpring } from "motion/react";

const INTERACTIVE_SELECTOR =
  'a, button, [role="button"], [role="tab"], input, select, textarea, summary, label[for], [contenteditable="true"]';

interface ClickBurst {
  id: number;
  x: number;
  y: number;
}

export function CursorGlow() {
  const [visible, setVisible] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [pressed, setPressed] = useState(false);
  const [bursts, setBursts] = useState<ClickBurst[]>([]);
  const visibleRef = useRef(false);
  const hoveringRef = useRef(false);
  const burstIdRef = useRef(0);

  const mouseX = useMotionValue(-120);
  const mouseY = useMotionValue(-120);

  const smoothX = useSpring(mouseX, { stiffness: 700, damping: 40, mass: 0.18 });
  const smoothY = useSpring(mouseY, { stiffness: 700, damping: 40, mass: 0.18 });

  useEffect(() => {
    if (typeof window === "undefined") return;
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!finePointer || reducedMotion) return;

    const handleMove = (e: PointerEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      if (!visibleRef.current) {
        visibleRef.current = true;
        setVisible(true);
      }
      const target = e.target as HTMLElement | null;
      const isInteractive = Boolean(target?.closest(INTERACTIVE_SELECTOR));
      if (isInteractive !== hoveringRef.current) {
        hoveringRef.current = isInteractive;
        setHovering(isInteractive);
      }
    };

    const handleDown = (e: PointerEvent) => {
      setPressed(true);
      const id = ++burstIdRef.current;
      setBursts((prev) => [...prev.slice(-3), { id, x: e.clientX, y: e.clientY }]);
      window.setTimeout(() => {
        setBursts((prev) => prev.filter((b) => b.id !== id));
      }, 420);
    };

    const handleUp = () => setPressed(false);

    const handleLeave = () => {
      visibleRef.current = false;
      hoveringRef.current = false;
      setVisible(false);
      setHovering(false);
      setPressed(false);
    };

    window.addEventListener("pointermove", handleMove, { passive: true });
    window.addEventListener("pointerdown", handleDown, { passive: true });
    window.addEventListener("pointerup", handleUp, { passive: true });
    document.addEventListener("mouseleave", handleLeave);

    return () => {
      window.removeEventListener("pointermove", handleMove);
      window.removeEventListener("pointerdown", handleDown);
      window.removeEventListener("pointerup", handleUp);
      document.removeEventListener("mouseleave", handleLeave);
    };
  }, [mouseX, mouseY]);

  if (!visible) return null;

  return (
    <>
      {/* Subtle warm radial sheen */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-30 -translate-x-1/2 -translate-y-1/2 rounded-full"
        style={{
          x: smoothX,
          y: smoothY,
          width: 150,
          height: 150,
          background:
            "radial-gradient(circle, rgba(197, 164, 116, 0.11) 0%, rgba(197, 164, 116, 0.02) 50%, transparent 75%)",
        }}
      />

      {/* Precision 4-corner bracket reticle */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-[70] -translate-x-1/2 -translate-y-1/2 flex items-center justify-center"
        style={{ x: smoothX, y: smoothY }}
        animate={{
          width: pressed ? 18 : hovering ? 34 : 22,
          height: pressed ? 18 : hovering ? 34 : 22,
          opacity: hovering ? 0.95 : 0.72,
        }}
        transition={{ type: "spring", stiffness: 520, damping: 32 }}
      >
        <span className="absolute top-0 left-0 w-2 h-2 border-t-[1.5px] border-l-[1.5px] border-accent rounded-tl-[2px]" />
        <span className="absolute top-0 right-0 w-2 h-2 border-t-[1.5px] border-r-[1.5px] border-accent rounded-tr-[2px]" />
        <span className="absolute bottom-0 left-0 w-2 h-2 border-b-[1.5px] border-l-[1.5px] border-accent rounded-bl-[2px]" />
        <span className="absolute bottom-0 right-0 w-2 h-2 border-b-[1.5px] border-r-[1.5px] border-accent rounded-br-[2px]" />
        <motion.span
          className="w-1 h-1 rounded-full bg-accent"
          animate={{ scale: hovering ? 0 : pressed ? 1.5 : 1, opacity: hovering ? 0 : 0.9 }}
          transition={{ duration: 0.14 }}
        />
      </motion.div>

      {/* Click pulse */}
      <AnimatePresence>
        {bursts.map((b) => (
          <motion.div
            key={b.id}
            aria-hidden="true"
            className="pointer-events-none fixed top-0 left-0 z-[69] -translate-x-1/2 -translate-y-1/2 rounded-[6px] border border-accent/70"
            style={{ left: b.x, top: b.y, width: 18, height: 18 }}
            initial={{ scale: 0.8, opacity: 0.75 }}
            animate={{ scale: 2, opacity: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          />
        ))}
      </AnimatePresence>
    </>
  );
}
