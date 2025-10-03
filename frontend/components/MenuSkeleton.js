"use client";

const SkeletonCard = () => (
  <div className="border bg-white border-stone-200 shadow rounded-xl p-4 w-full mx-auto">
    <div className="animate-pulse flex flex-col h-full">
      <div className="rounded-lg bg-stone-300 h-40 w-full"></div>
      <div className="flex-1 space-y-4 py-4">
        <div className="h-4 bg-stone-300 rounded w-3/4"></div>
        <div className="space-y-2">
          <div className="h-4 bg-stone-300 rounded"></div>
          <div className="h-4 bg-stone-300 rounded w-5/6"></div>
        </div>
      </div>
    </div>
  </div>
);

export default function MenuSkeleton({ count = 12 }) {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mt-6">
      {Array.from({ length: count }).map((_, index) => (
        <SkeletonCard key={index} />
      ))}
    </div>
  );
}