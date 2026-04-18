import { cn } from "@/lib/utils";

interface SectionLabelProps {
  children: React.ReactNode;
  className?: string;
}

export default function SectionLabel({ children, className }: SectionLabelProps) {
  return (
    <div
      className={cn(
        "inline-flex items-center gap-2 rounded-full border border-[var(--accent-muted)] bg-[var(--accent-muted)] px-3 py-1",
        className
      )}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" aria-hidden />
      <span className="text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">
        {children}
      </span>
    </div>
  );
}
