"use client";
import { useEffect, useState } from "react";

export default function StationScroll() {
  const [labels, setLabels] = useState<string[]>([]);
  const [active, setActive] = useState(0);

  const stations = () => Array.from(document.querySelectorAll<HTMLElement>("main > section"));
  const navHeight = () => document.querySelector("header")?.offsetHeight ?? 0;
  const top = (el: HTMLElement) => el.getBoundingClientRect().top + window.scrollY - navHeight();

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const desktop = window.matchMedia("(min-width: 900px) and (pointer: fine)");
    let frame = 0;
    let gliding = false;
    let lastWheel = 0;
    let lastSize = 0;

    const setup = requestAnimationFrame(() =>
      setLabels(stations().map((s, i) => s.querySelector("h1, h2, h3")?.textContent ?? `Section ${i + 1}`)),
    );

    const glide = (to: number) => {
      const from = window.scrollY;
      const start = performance.now();
      gliding = true;
      const step = (now: number) => {
        const t = Math.min(1, (now - start) / 900);
        const ease = t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2;
        window.scrollTo({ top: from + (to - from) * ease, behavior: "instant" });
        if (t < 1) frame = requestAnimationFrame(step);
        else gliding = false;
      };
      frame = requestAnimationFrame(step);
    };

    const onWheel = (e: WheelEvent) => {
      if (reduce.matches || !desktop.matches || e.ctrlKey) return;
      if (Math.abs(e.deltaY) <= Math.abs(e.deltaX)) return;
      const now = performance.now();
      const size = Math.abs(e.deltaY);
      // Stops one trackpad swipe from skipping several stations.
      const fresh = now - lastWheel > 160 || size > lastSize * 1.5;
      lastWheel = now;
      lastSize = size;
      if (gliding) return e.preventDefault();

      const list = stations();
      const y = window.scrollY;
      const view = window.innerHeight - navHeight();
      let i = 0;
      list.forEach((el, n) => { if (top(el) <= y + 2) i = n; });
      const here = list[i];
      if (!here) return;

      const slack = view * 0.2;
      const bottom = top(here) + here.offsetHeight;
      let target: number | null = null;
      if (e.deltaY > 0 && y + view >= bottom - slack && list[i + 1]) target = top(list[i + 1]);
      else if (e.deltaY < 0 && y <= top(here) + slack && list[i - 1])
        target = Math.max(top(list[i - 1]), top(here) - view);
      if (target === null) return; // tall section or page end: scroll normally
      e.preventDefault();
      if (fresh) glide(target);
    };

    const onScroll = () => {
      let i = 0;
      stations().forEach((el, n) => { if (top(el) <= window.scrollY + window.innerHeight / 2) i = n; });
      setActive(i);
    };

    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(setup);
      cancelAnimationFrame(frame);
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <div className="yp-dots">
      {labels.map((label, i) => (
        <button key={i} type="button" aria-label={label} aria-current={i === active}
          onClick={() => window.scrollTo({ top: top(stations()[i]), behavior: "smooth" })} />
      ))}
    </div>
  );
}