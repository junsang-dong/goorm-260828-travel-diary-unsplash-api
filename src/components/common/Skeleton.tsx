type SkeletonProps = {
  width?: string;
  height?: string;
  className?: string;
};

export function Skeleton({ width = '100%', height = '1rem', className = '' }: SkeletonProps) {
  return (
    <div
      className={`skeleton ${className}`}
      style={{ width, height }}
      aria-hidden="true"
    />
  );
}

export function PhotoGridSkeleton() {
  return (
    <div className="photo-grid">
      {Array.from({ length: 6 }).map((_, i) => (
        <Skeleton key={i} height="120px" />
      ))}
    </div>
  );
}
