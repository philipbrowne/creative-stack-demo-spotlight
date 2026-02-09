interface SeparatorProps {
  className?: string;
}

export function Separator({ className = "" }: SeparatorProps) {
  return (
    <div className={`flex items-center justify-center gap-3 ${className}`}>
      <div className="h-px w-12 bg-gradient-to-r from-transparent to-[var(--primary)]/40" />
      <div className="h-1 w-1 rounded-full bg-[var(--primary)]/60" />
      <div className="h-px w-12 bg-gradient-to-l from-transparent to-[var(--primary)]/40" />
    </div>
  );
}

export function GoldSeparator({ className = "" }: SeparatorProps) {
  return (
    <div className={`flex items-center justify-center ${className}`}>
      <div className="h-px flex-1 max-w-24 bg-gradient-to-r from-transparent via-[var(--primary)]/30 to-[var(--primary)]/60" />
      <div className="mx-3 flex items-center gap-1.5">
        <div className="h-1 w-1 rounded-full bg-[var(--primary)]/40" />
        <div className="h-1.5 w-1.5 rounded-full bg-[var(--primary)]" />
        <div className="h-1 w-1 rounded-full bg-[var(--primary)]/40" />
      </div>
      <div className="h-px flex-1 max-w-24 bg-gradient-to-l from-transparent via-[var(--primary)]/30 to-[var(--primary)]/60" />
    </div>
  );
}
