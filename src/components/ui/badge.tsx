import * as React from "react";
import { cn } from "../../utils/cn";

export interface BadgeProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "default" | "secondary" | "outline" | "glow";
}

export function Badge({ className, variant = "default", ...props }: BadgeProps) {
  const variantStyles = {
    default: "border-teal-500/20 bg-teal-500/10 text-teal-400 hover:bg-teal-500/20",
    secondary: "border-purple-500/20 bg-purple-500/10 text-purple-400 hover:bg-purple-500/20",
    outline: "border-neutral-700 text-neutral-300 hover:bg-neutral-800",
    glow: "border-teal-500/30 bg-teal-500/20 text-teal-300 shadow-[0_0_12px_rgba(20,184,166,0.3)]",
  };

  return (
    <div
      className={cn(
        "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2",
        variantStyles[variant],
        className
      )}
      {...props}
    />
  );
}
