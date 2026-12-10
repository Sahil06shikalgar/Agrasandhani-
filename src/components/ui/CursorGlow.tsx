"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValue, useSpring } from "motion/react";

const INTERACTIVE_SELECTOR =
  'a, button, [role="button"], [role="tab"], input, select, textarea, summary, label[for], [contenteditable="true"]';

interface Ripple {
  id: number;
  x: number;
  y: number;
}

export function CursorGlow() {
  const [visible, setVisible] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [pressed, setPressed] = useState(false);
  const [ripples, setRipples] = useState<Ripple[]>([]);
  const visibleRef = useRef(false);
  const hoveringRef = useRef(false);
  const rippleIdRef = useRef(0);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const smoothX = useSpring(mouseX, { stiffness: 650, damping: 38, mass: 0.2 });
  const smoothY = useSpring(mouseY, { stiffness: 650, damping: 38, mass: 0.2 });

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
      const id = ++rippleIdRef.current;
      setRipples((prev) => [...prev.slice(-3), { id, x: e.clientX, y: e.clientY }]);
      window.setTimeout(() => {
        setRipples((prev) => prev.filter((r) => r.id !== id));
      }, 480);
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
      {/* Morphing editorial cursor reticle */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-[70] -translate-x-1/2 -translate-y-1/2 border"
        style={{
          x: smoothX,
          y: smoothY,
          width: 20,
          height: 20,
        }}
        animate={{
          scale: pressed ? 0.78 : hovering ? 1.65 : 1,
          rotate: hovering ? 45 : 0,
          borderRadius: hovering ? "6px" : "999px",
          borderColor: "var(--accent)",
          backgroundColor: hovering ? "rgba(197, 164, 116, 0.14)" : "rgba(197, 164, 116, 0.04)",
        }}
        transition={{ type: "spring", stiffness: 420, damping: 28 }}
      />

      {/* Click ripple rings */}
      <AnimatePresence>
        {ripples.map((r) => (
          <motion.div
            key={r.id}
            aria-hidden="true"
            className="pointer-events-none fixed top-0 left-0 z-[69] -translate-x-1/2 -translate-y-1/2 rounded-full border border-accent"
            style={{ left: r.x, top: r.y, width: 22, height: 22 }}
            initial={{ scale: 0.6, opacity: 0.65 }}
            animate={{ scale: 2.1, opacity: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          />
        ))}
      </AnimatePresence>
    </>
  );
}
