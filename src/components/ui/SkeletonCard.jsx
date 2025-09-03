"use client";
import { Skeleton } from "../../app/components/skeleton";

export function SkeletonCard() {
  return (
    <div className="flex flex-col space-y-2 w-48">
      <Skeleton className="h-32 w-full rounded-lg" />
      <Skeleton className="h-3 w-3/4 rounded" />
      <Skeleton className="h-3 w-1/2 rounded" />
    </div>
  );
}
