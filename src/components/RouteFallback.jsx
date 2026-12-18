/** Shown while a lazy route chunk loads — a single pulsing seed of light. */
export default function RouteFallback() {
  return (
    <div className="loader" role="status" aria-label="Loading">
      <span className="loader__seed" />
    </div>
  );
}
