"use client";

import Image from "next/image";
import React, { useRef, useState } from "react";
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";

interface TooltipItem {
  id: number;
  name: string;
  designation: string;
  image: string;
}

interface AnimatedTooltipProps {
  items: TooltipItem[];
}

export const AnimatedTooltip = ({
  items,
}: AnimatedTooltipProps) => {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const x = useMotionValue(0);

  const springConfig = {
    stiffness: 100,
    damping: 15,
  };

  const rotate = useSpring(
    useTransform(x, [-100, 100], [-45, 45]),
    springConfig
  );

  const translateX = useSpring(
    useTransform(x, [-100, 100], [-50, 50]),
    springConfig
  );

  const animationFrameRef = useRef<number | null>(null);

  const handleMouseMove = (
    event: React.MouseEvent<HTMLImageElement>
  ) => {
    if (animationFrameRef.current) {
      cancelAnimationFrame(animationFrameRef.current);
    }

    animationFrameRef.current = requestAnimationFrame(() => {
      const target = event.currentTarget;
      const halfWidth = target.offsetWidth / 2;

      x.set(event.nativeEvent.offsetX - halfWidth);
    });
  };

  return (
    <div className="flex items-center">
      {items.map((item) => (
        <div
          key={item.id}
          className="group relative -mr-4"
          onMouseEnter={() => setHoveredIndex(item.id)}
          onMouseLeave={() => setHoveredIndex(null)}
        >
          <AnimatePresence mode="wait">
            {hoveredIndex === item.id && (
              <motion.div
                initial={{
                  opacity: 0,
                  y: 20,
                  scale: 0.6,
                }}
                animate={{
                  opacity: 1,
                  y: 0,
                  scale: 1,
                  transition: {
                    type: "spring",
                    stiffness: 260,
                    damping: 10,
                  },
                }}
                exit={{
                  opacity: 0,
                  y: 20,
                  scale: 0.6,
                }}
                style={{
                  translateX,
                  rotate,
                  whiteSpace: "nowrap",
                }}
                className="absolute -top-20 left-1/2 z-50 flex -translate-x-1/2 flex-col items-center rounded-xl border border-white/10 bg-black px-4 py-2 shadow-2xl"
              >
                {/* Gradient Lines */}
                <div className="absolute inset-x-10 -bottom-px h-px w-[20%] bg-gradient-to-r from-transparent via-emerald-500 to-transparent" />

                <div className="absolute left-10 -bottom-px h-px w-[40%] bg-gradient-to-r from-transparent via-sky-500 to-transparent" />

                {/* Content */}
                <div className="relative z-30 text-sm font-semibold text-white">
                  {item.name}
                </div>

                <div className="relative z-30 text-xs text-neutral-300">
                  {item.designation}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <Image
            src={item.image}
            alt={item.name}
            width={100}
            height={100}
            onMouseMove={handleMouseMove}
            className="relative h-14 w-14 rounded-full border-2 border-white object-cover object-top transition-transform duration-300 group-hover:z-30 group-hover:scale-105"
          />
        </div>
      ))}
    </div>
  );
};