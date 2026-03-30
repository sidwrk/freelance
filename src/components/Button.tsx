import Link from "next/link";
import { cn } from "@/lib/cn";

type Props = {
  href?: string;
  onClick?: () => void;
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "ghost";
  className?: string;
  type?: "button" | "submit";
};

const base =
  "inline-flex items-center justify-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-300/60 focus-visible:ring-offset-2 focus-visible:ring-offset-transparent";

const styles: Record<NonNullable<Props["variant"]>, string> = {
  primary:
    "bg-gradient-to-r from-brand-200 via-brand-300 to-cyan-200 text-slate-950 shadow-[0_12px_35px_rgba(103,232,249,0.28)] ring-1 ring-white/20 hover:brightness-105",
  secondary:
    "glass-strong text-slate-50 hover:bg-white/10 shadow-soft ring-1 ring-white/10",
  ghost: "text-slate-100/80 hover:text-slate-50 hover:bg-white/[0.08]",
};

export function Button({
  href,
  onClick,
  children,
  variant = "secondary",
  className,
  type = "button",
}: Props) {
  const cls = cn(base, styles[variant], className);

  if (href) {
    return (
      <Link className={cls} href={href}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} onClick={onClick} className={cls}>
      {children}
    </button>
  );
}
