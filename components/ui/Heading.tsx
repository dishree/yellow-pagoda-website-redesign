import type { ReactNode } from "react";

type Props = { children: ReactNode; className?: string; as?: "h1" | "h2" | "h3" };

/** Serif display heading. Wrap italic words in <Em>. */
export function Heading({ children, className = "", as: Tag = "h2" }: Props) {
  return (
    <Tag className={`font-serif font-light leading-[1.05] tracking-[-0.01em] ${className}`}>{children}</Tag>
  );
}

export function Em({ children }: { children: ReactNode }) {
  return <em className="font-normal italic">{children}</em>;
}
