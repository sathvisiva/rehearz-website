import { HTMLAttributes } from "react";

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  hover?: boolean;
  glow?: boolean;
}

export default function Card({
  hover = false,
  glow = false,
  className = "",
  children,
  ...props
}: CardProps) {
  return (
    <div
      className={`bg-[#111318] border border-[#2A2F42] rounded-2xl ${
        hover
          ? "transition-all duration-150 hover:-translate-y-1 hover:border-[#7C3AED] hover:shadow-[0_0_30px_rgba(124,58,237,0.15)]"
          : ""
      } ${glow ? "shadow-[0_0_40px_rgba(124,58,237,0.1)]" : ""} ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}
