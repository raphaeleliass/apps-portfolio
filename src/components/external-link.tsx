import type { ComponentProps, ReactNode } from "react";
import { MotionArrow } from "./motion-arrow";

export function ExternalLink({
  children,
  ...props
}: Omit<ComponentProps<"a">, "target" | "rel" | "href"> & {
  href: string;
  children: ReactNode;
}) {
  return (
    <a {...props} target="_blank" rel="noopener noreferrer">
      <span>{children}</span>
      <MotionArrow />
      <span className="sr-only"> (nova aba)</span>
    </a>
  );
}
