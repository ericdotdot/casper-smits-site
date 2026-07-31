import { isPlaceholder } from "@/data/profile";

/**
 * Renders a value from data/profile.ts.
 *
 * If the value is still a placeholder (wrapped in square brackets) it is
 * marked visibly, and announced to screen readers, so unfinished content can
 * never pass for a real fact.
 */
export function Placeholder({ value }: { value: string }) {
  if (!isPlaceholder(value)) return <>{value}</>;

  return (
    <span className="ph">
      {value}
      <span className="sr-only"> (placeholder — still to be completed)</span>
    </span>
  );
}
