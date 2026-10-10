"use client";

import { cn } from "../../utils/cn";
import React, { useEffect, useState } from "react";

export const Meteors = ({
  number = 16,
  className,
}: {
  number?: number;
  className?: string;
}) => {
  const [meteorStyles, setMeteorStyles] = useState<Array<React.CSSProperties>>([]);
  const [starStyles, setStarStyles] = useState<Array<React.CSSProperties>>([]);

  useEffect(() => {
    // Generate shooting meteors distributed across card percentages
    const mStyles: Array<React.CSSProperties> = [];
    for (let i = 0; i < number; i++) {
      mStyles.push({
        top: Math.floor(Math.random() * 100 - 30) + "%",
        left: Math.floor(Math.random() * 120 - 20) + "%",
        animationDelay: (Math.random() * 1.5).toFixed(2) + "s",
        animationDuration: (Math.random() * 4 + 2).toFixed(2) + "s",
      });
    }
    setMeteorStyles(mStyles);

    // Generate twinkling background stars inside card canvas
    const sStyles: Array<React.CSSProperties> = [];
    for (let i = 0; i < 12; i++) {
      sStyles.push({
        top: Math.floor(Math.random() * 85 + 5) + "%",
        left: Math.floor(Math.random() * 90 + 5) + "%",
        opacity: (Math.random() * 0.7 + 0.3).toFixed(2),
        animationDelay: (Math.random() * 2).toFixed(2) + "s",
        animationDuration: (Math.random() * 3 + 1.5).toFixed(2) + "s",
      });
    }
    setStarStyles(sStyles);
  }, [number]);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none select-none z-0">
      {/* Twinkling Background Stars */}
      {starStyles.map((style, idx) => (
        <span
          key={"star-" + idx}
          className="absolute h-1 w-1 rounded-full bg-white shadow-[0_0_8px_#ffffff] animate-pulse pointer-events-none"
          style={style}
        />
      ))}

      {/* Streaking Shooting Meteors */}
      {meteorStyles.map((style, idx) => (
        <span
          key={"meteor-" + idx}
          className={cn(
            "animate-meteor-effect absolute h-1 w-1 rounded-full bg-cyan-200 shadow-[0_0_12px_#06b6d4,0_0_20px_#2dd4bf,0_0_4px_#ffffff] rotate-[215deg] pointer-events-none z-0",
            "before:content-[''] before:absolute before:top-1/2 before:transform before:-translate-y-[50%] before:w-[85px] before:h-[1.5px] before:bg-gradient-to-r before:from-cyan-300 before:via-teal-400/80 before:to-transparent before:shadow-[0_0_8px_#06b6d4]",
            className
          )}
          style={style}
        />
      ))}
    </div>
  );
};


