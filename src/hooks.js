import { useEffect, useRef, useState } from "react";

export const prefersReducedMotion = () =>
  typeof matchMedia !== "undefined" && matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Returns [ref, inView]; inView flips to true once, the first time the element scrolls into view. */
export function useInView(threshold = 0.15) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          io.disconnect();
        }
      },
      { threshold }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);
  return [ref, inView];
}

/** Types and deletes each phrase in turn. */
export function useTyped(phrases) {
  const [text, setText] = useState(prefersReducedMotion() ? phrases[0] : "");
  useEffect(() => {
    if (prefersReducedMotion()) return;
    let p = 0, i = 0, deleting = false, timer;
    const tick = () => {
      const word = phrases[p];
      i += deleting ? -1 : 1;
      setText(word.slice(0, i));
      let wait = deleting ? 35 : 70;
      if (!deleting && i === word.length) { deleting = true; wait = 1800; }
      else if (deleting && i === 0) { deleting = false; p = (p + 1) % phrases.length; wait = 400; }
      timer = setTimeout(tick, wait);
    };
    timer = setTimeout(tick, 400);
    return () => clearTimeout(timer);
  }, [phrases]);
  return text;
}

/** Counts from 0 up to `end` once `start` becomes true. Keeps one decimal for non-integers. */
export function useCountUp(end, start, duration = 1400) {
  const digits = Number.isInteger(end) ? 0 : 1;
  const [value, setValue] = useState(0);
  useEffect(() => {
    if (!start) return;
    if (prefersReducedMotion()) { setValue(end); return; }
    let raf;
    const t0 = performance.now();
    const step = (t) => {
      const k = Math.min((t - t0) / duration, 1);
      setValue(end * (1 - Math.pow(1 - k, 3)));
      if (k < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [end, start, duration]);
  return value.toFixed(digits);
}
