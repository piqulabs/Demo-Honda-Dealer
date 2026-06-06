import { cn } from "@/lib/utils";

const variants = {
  default: "bg-muted text-foreground",
  stock: "bg-stock-bg text-stock",
  limited: "bg-amber-50 text-amber-800",
  preorder: "bg-slate-100 text-slate-600",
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
        "inline-flex items-center rounded px-2 py-0.5 text-xs font-medium",
        variants[variant],
        className,
      )}
    >
      {children}
    </span>
  );
}
