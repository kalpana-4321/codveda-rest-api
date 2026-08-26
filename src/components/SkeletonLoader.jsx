export default function SkeletonLoader({ type = "repos" }) {
  if (type === "user") {
    return <div className="skeleton skeleton-user" />;
  }

  return (
    <div className="repos-grid">
      {Array.from({ length: 6 }).map((_, i) => (
        <div key={i} className="skeleton skeleton-card" />
      ))}
    </div>
  );
}
