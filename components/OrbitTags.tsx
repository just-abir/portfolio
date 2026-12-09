"use client";
import { useEffect, useRef, useState } from "react";

const INITIAL = ["const ai = true;", "Building with AI & LLMs", "Ideas into Reality ↗", "Learn • Build • Innovate"];
const INCOMING = ["RAG Powered", "AI Driven", "Dev Mode", "Keep Learning"];
const ANGLES = [-45, 45, 135, 225]; // 4 evenly spaced slots on the orbit
const FADE_MS = 700; // must match duration-700 in .orbit-tag
const TICK_MS = 3600; // one slot swaps every 3.6s

export default function OrbitTags() {
  const slotsRef = useRef<string[]>([...INITIAL]);
  const [slots, setSlots] = useState<string[]>(INITIAL);
  const [hidden, setHidden] = useState<boolean[]>([false, false, false, false]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const queue = [...INCOMING];
    const timers: number[] = [];
    let tick = 0;

    const interval = window.setInterval(() => {
      const slot = tick++ % ANGLES.length;
      // 1) fade the old text out
      setHidden((h) => h.map((v, k) => (k === slot ? true : v)));
      // 2) swap the text, then fade the new one in
      timers.push(
        window.setTimeout(() => {
          const next = queue.shift()!;
          queue.push(slotsRef.current[slot]); // old text goes back into the pool
          slotsRef.current[slot] = next;
          setSlots([...slotsRef.current]);
          setHidden((h) => h.map((v, k) => (k === slot ? false : v)));
        }, FADE_MS)
      );
    }, TICK_MS);

    return () => {
      window.clearInterval(interval);
      timers.forEach((t) => window.clearTimeout(t));
    };
  }, []);

  return (
    <div aria-hidden className="orbit-spin pointer-events-none absolute inset-[8%]">
      {ANGLES.map((deg, i) => {
        const r = (deg * Math.PI) / 180;
        return (
          <div
            key={i}
            className="absolute -translate-x-1/2 -translate-y-1/2"
            style={{ left: `${50 + 50 * Math.cos(r)}%`, top: `${50 + 50 * Math.sin(r)}%` }}
          >
            {/* counter-rotation keeps the text upright while the orbit spins */}
            <div className="orbit-counter">
              <div className="orbit-float" style={{ animationDelay: `${-i * 1.3}s` }}>
                <span
                  className={`orbit-tag ${i === 2 ? "text-accent" : ""} ${
                    hidden[i] ? "scale-90 opacity-0 blur-[2px]" : "scale-100 opacity-100 blur-0"
                  }`}
                >
                  {slots[i]}
                </span>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
