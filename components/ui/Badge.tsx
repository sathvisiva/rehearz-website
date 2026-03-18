import { HTMLAttributes } from "react";

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: "gradient" | "muted";
}

export default function Badge({
  variant = "gradient",
  className = "",
  children,
  ...props
}: BadgeProps) {
  const styles = {
    gradient:
      "border border-[#2A2F42] bg-[#111318] gradient-text font-mono text-xs font-medium uppercase tracking-widest",
    muted:
      "bg-[#1A1D26] text-[#8B92A9] font-mono text-xs font-medium uppercase tracking-widest",
  };

  return (
    <span
      className={`inline-flex items-center gap-2 px-4 py-2 rounded-full ${styles[variant]} ${className}`}
      {...props}
    >
      {children}
    </span>
  );
}
