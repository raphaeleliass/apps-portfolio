import { ArrowUpRight } from "lucide-react";

export function MotionArrow() {
  return (
    <span className="motion-arrow" aria-hidden="true">
      <ArrowUpRight />
      <ArrowUpRight />
    </span>
  );
}
