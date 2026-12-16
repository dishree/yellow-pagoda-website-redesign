import type { ReactNode } from "react";

type Tone = "oxblood" | "gold" | "ink";

const tones: Record<Tone, string> = {
  oxblood: "text-oxblood",
  gold: "text-gold",
  ink: "text-heritage",
};

export function Eyebrow({ children, tone = "oxblood", className = "" }: { children: ReactNode; tone?: Tone; className?: string }) {
  return (
    <p className={`font-sans text-[11px] font-medium uppercase tracking-[0.2em] ${tones[tone]} ${className}`}>
      {children}
    </p>
  );
}
