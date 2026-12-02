// Scrambles an element's text into `target`: letters resolve left to right while the rest
// flicker through random lowercase characters. Returns a cancel function.

const CHARS = "abcdefghijklmnopqrstuvwxyz_";

export function scramble(
  el: HTMLElement,
  target: string,
  seconds = 0.4,
): () => void {
  const from = el.textContent ?? "";
  const length = Math.max(from.length, target.length);
  const start = performance.now();
  let frame = 0;

  const tick = (now: number) => {
    const progress =
      seconds <= 0 ? 1 : Math.min(1, (now - start) / (seconds * 1000));
    const resolved = Math.floor(progress * length);
    let out = "";
    for (let i = 0; i < length; i++) {
      if (i < resolved) out += target[i] ?? "";
      else if (i < target.length || i < from.length * (1 - progress))
        out += CHARS[Math.floor(Math.random() * CHARS.length)];
    }
    el.textContent = progress >= 1 ? target : out;
    if (progress < 1) frame = requestAnimationFrame(tick);
  };

  frame = requestAnimationFrame(tick);
  return () => cancelAnimationFrame(frame);
}
