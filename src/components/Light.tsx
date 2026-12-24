/** Text that is lit word by word as it is scrolled into view. Plain, fully visible text without JavaScript. */
export function Light({ children }: { children: string }) {
  const words = children.split(" ");
  return (
    <span data-scrub className="light" style={{ "--n": words.length } as React.CSSProperties}>
      {words.map((w, i) => (
        <span key={i} style={{ "--i": i } as React.CSSProperties}>
          {w}
          {i < words.length - 1 && " "}
        </span>
      ))}
    </span>
  );
}
