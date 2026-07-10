export function StackTags({
  stack,
  limit,
}: {
  stack: string[];
  limit?: number;
}) {
  const shown = limit ? stack.slice(0, limit) : stack;
  const rest = limit ? stack.length - shown.length : 0;

  return (
    <div className="flex flex-wrap gap-2">
      {shown.map((tag) => (
        <span
          key={tag}
          className="rounded-full bg-[#eef3f8] px-3 py-1 text-xs font-medium text-linkedin-dark"
        >
          {tag}
        </span>
      ))}
      {rest > 0 && (
        <span className="rounded-full bg-[#f0efeb] px-3 py-1 text-xs font-medium text-muted">
          +{rest} more
        </span>
      )}
    </div>
  );
}
