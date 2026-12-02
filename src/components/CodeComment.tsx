// Wraps a label in /* … */ like a code comment. The markers are rendered here rather than with
// CSS `content`, because a comment opener inside a CSS string makes the production CSS
// minifier loop until it runs out of memory.
export default function CodeComment({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <span className={className}>
      <span aria-hidden="true">{"/* "}</span>
      {children}
      <span aria-hidden="true">{" */"}</span>
    </span>
  );
}
