"use client";

import {
  animate,
  motion,
  useMotionValue,
  useReducedMotion,
  type HTMLMotionProps,
  type PanInfo,
} from "motion/react";
import { cn } from "@/lib/utils";

/** 離したあと、投げた勢いを残したまま定位置へ戻るばね */
const settle = { type: "spring", stiffness: 140, damping: 13, mass: 1 } as const;

/**
 * つかんで自由に動かせて、離すと慣性つきで定位置へ戻る span。
 * つかみ直すと、戻っている途中のアニメーションは Motion の drag が止める。
 */
export function DragBack({
  className,
  style,
  ...rest
}: Omit<HTMLMotionProps<"span">, "drag" | "dragMomentum" | "onDragEnd">) {
  const reduce = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const onDragEnd = (_: PointerEvent | MouseEvent | TouchEvent, info: PanInfo) => {
    const opts = (velocity: number) => (reduce ? { duration: 0 } : { ...settle, velocity });
    animate(x, 0, opts(info.velocity.x));
    animate(y, 0, opts(info.velocity.y));
  };

  return (
    <motion.span
      {...rest}
      drag
      dragMomentum={false}
      onDragEnd={onDragEnd}
      style={{ ...style, x, y }}
      className={cn("cursor-grab touch-none active:cursor-grabbing", className)}
    />
  );
}
