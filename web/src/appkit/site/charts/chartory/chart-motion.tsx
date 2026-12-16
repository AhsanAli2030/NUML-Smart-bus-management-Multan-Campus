"use client";

import { Children, useEffect, useRef, useState, type ReactNode } from "react";
import { morph, useEntranceHover } from "./motion-client";

export function ChartMotion({ children, states, interval, controls }: { children: ReactNode; states?: ReactNode; interval?: number; controls?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const store = useRef<HTMLDivElement>(null);
  const [step, setStep] = useState(0);
  const count = Children.count(states) + 1;
  useEntranceHover(ref);

  useEffect(() => {
    if (!interval || count < 2) return;
    const root = ref.current!;
    let visible = false;
    const io = new IntersectionObserver((e) => { visible = e.some((x) => x.isIntersecting); });
    io.observe(root);
    const t = setInterval(() => { if (visible && document.visibilityState === "visible") setStep((s) => s + 1); }, interval);
    return () => { clearInterval(t); io.disconnect(); };
  }, [interval, count]);

  useEffect(() => {
    if (step === 0 || !ref.current || !store.current) return;
    const idx = step % count;
    const cur = ref.current.querySelector(":scope > svg") as SVGSVGElement | null;
    const target = store.current.children[idx === 0 ? count - 1 : idx - 1]?.querySelector("svg") as SVGSVGElement | null;
    if (cur && target) morph(cur, target, matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, [step, count]);

  return (
    <>
      <div ref={ref} className="cm-root">
        {children}
      </div>
      {count > 1 && (
        <>
          <div ref={store} hidden>
            {Children.map(states, (s, i) => <div key={i}>{s}</div>)}
            <div>{children}</div>
          </div>
          {controls && !interval && (
            <button type="button" onClick={() => setStep((s) => s + 1)} className="type-label-sm mt-2 rounded-md border border-(--chartory-stroke-input) px-3 py-1 text-(--chartory-text-primary)">
              Update data
            </button>
          )}
        </>
      )}
    </>
  );
}
