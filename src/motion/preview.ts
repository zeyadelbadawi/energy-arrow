/**
 * Hover preview for lists (home divisions, projects schedule): each row carries its own lazy
 * image (`.pv-img`); this only moves the list's `--x` / `--y` toward the pointer, eased in one
 * rAF loop that stops when it settles. CSS shows the hovered row's image at that point.
 * Loaded only for a fine pointer that can hover.
 */
export function initPreview(root: HTMLElement): () => void {
  const lists = Array.from(root.querySelectorAll<HTMLElement>("[data-preview]"));
  const offs: (() => void)[] = [];

  lists.forEach((list) => {
    let tx = 0,
      ty = 0,
      x = 0,
      y = 0,
      raf = 0,
      first = true;
    const step = () => {
      x += (tx - x) * 0.18;
      y += (ty - y) * 0.18;
      list.style.setProperty("--x", `${x.toFixed(1)}px`);
      list.style.setProperty("--y", `${y.toFixed(1)}px`);
      raf = Math.abs(tx - x) + Math.abs(ty - y) > 0.5 ? requestAnimationFrame(step) : 0;
    };
    const move = (e: PointerEvent) => {
      const r = list.getBoundingClientRect();
      tx = e.clientX - r.left;
      ty = e.clientY - r.top;
      if (first) {
        x = tx;
        y = ty;
        first = false;
      }
      if (!raf) raf = requestAnimationFrame(step);
    };
    const leave = () => (first = true);
    list.dataset.pv = "on";
    list.addEventListener("pointermove", move);
    list.addEventListener("pointerleave", leave);
    offs.push(() => {
      cancelAnimationFrame(raf);
      list.removeEventListener("pointermove", move);
      list.removeEventListener("pointerleave", leave);
      delete list.dataset.pv;
    });
  });

  return () => offs.forEach((o) => o());
}
