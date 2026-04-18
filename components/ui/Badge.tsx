import { cn } from "@/lib/utils";

interface BadgeProps {
  children: React.ReactNode;
  className?: string;
  variant?: "default" | "accent" | "muted" | "success";
}

const variants = {
  default: "bg-[var(--surface)] border-[var(--border)] text-[var(--foreground)]",
  accent: "bg-[var(--accent-muted)] border-[var(--accent-muted)] text-[var(--accent-hover)]",
  muted: "bg-[var(--surface-raised)] border-[var(--border)] text-[var(--muted)]",
  success: "bg-emerald-950/50 border-emerald-800/40 text-emerald-400",
};

export default function Badge({
  children,
  className,
  variant = "default",
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-md border px-2 py-0.5 text-xs font-medium",
        variants[variant],
        className
      )}
    >
      {children}
    </span>
  );
}
