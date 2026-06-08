import { cn } from "@/lib/utils";

const variants = {
  default: "bg-muted text-foreground",
  stock: "bg-stock-bg text-stock ring-1 ring-stock/10",
  limited: "bg-amber-50 text-amber-800 ring-1 ring-amber-200/60",
  preorder: "bg-slate-100 text-slate-600 ring-1 ring-slate-200/80",
} as const;

export function Badge({
  variant = "default",
  className,
  children,
}: {
  variant?: keyof typeof variants;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wide",
        variants[variant],
        className,
      )}
    >
      {children}
    </span>
  );
}
