import type { MenuItem } from "@/data/cafe-data";

export function TypeIndicator({ type }: { type: MenuItem["type"] }) {
  const vegDot = (
    <span className="inline-block w-2.5 h-2.5 border border-green-500 rounded-sm relative">
      <span className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full bg-green-500" />
    </span>
  );
  const nonVegDot = (
    <span className="inline-block w-2.5 h-2.5 border border-red-500 rounded-sm relative">
      <span className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full bg-red-500" />
    </span>
  );

  if (type === "veg") return vegDot;
  if (type === "non-veg") return nonVegDot;
  return (
    <span className="inline-flex gap-0.5">
      {vegDot}
      {nonVegDot}
    </span>
  );
}
