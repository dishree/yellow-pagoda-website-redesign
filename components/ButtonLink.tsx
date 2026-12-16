import { Link } from "../i18n/navigation";

const VARIANTS = {
  gold: "bg-gold text-heritage hover:bg-ivory",
  dark: "bg-heritage text-ivory hover:bg-oxblood",
};

type Props = {
  href: string;
  variant?: keyof typeof VARIANTS;
  className?: string;
  children: React.ReactNode;
};

export default function ButtonLink({ href, variant = "dark", className = "", children }: Props) {
  return (
    <Link
      href={href}
      className={`inline-flex min-h-11 items-center px-6 text-sm font-medium transition-colors ${VARIANTS[variant]} ${className}`}
    >
      {children}
    </Link>
  );
}