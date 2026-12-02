(() => {
  const scene = document.querySelector(".listening-scene svg");
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const paths = [...scene.querySelectorAll("path")].map(path => {
    const original = path.getAttribute("d");
    // Only points near the feeler tips move. Apply the same bend to the
    // red disc's cut-out and the white silhouette so their edges stay joined.
    const parts = [];
    let end = 0;
    for (const pair of original.matchAll(/(-?\d+\.\d+)\s+(-?\d+\.\d+)/g)) {
      const x = Number(pair[1]), y = Number(pair[2]);
      const offset = 50 * (Math.exp(-(((x-625)/72)**2 + ((y-515)/91)**2)) +
                           Math.exp(-(((x-884)/58)**2 + ((y-499)/88)**2)));
      if (offset < .04) continue;
      parts.push(original.slice(end, pair.index), {x, y:pair[2], offset});
      end = pair.index + pair[0].length;
    }
    parts.push(original.slice(end));
    return {path, original, parts};
  });
  let frame = null;
  let visible = !("IntersectionObserver" in window);
  let start = 0;

  function draw(now) {
    const t = ((now - start) % 2600) / 2600;
    const bend = Math.sin(2 * Math.PI * t) * Math.sin(Math.PI * t) ** 2;
    for (const {path, parts} of paths) {
      if (parts.length === 1) continue;
      const outline = parts.map(part => typeof part === "string" ? part :
        (part.x + part.offset * bend).toFixed(2) + " " + part.y).join("");
      path.setAttribute("d", outline);
    }
    frame = requestAnimationFrame(draw);
  }

  function update() {
    if (visible && !document.hidden && !reduced.matches) {
      if (frame === null) {
        start = performance.now();
        frame = requestAnimationFrame(draw);
      }
    } else if (frame !== null) {
      cancelAnimationFrame(frame);
      frame = null;
      for (const {path, original} of paths) path.setAttribute("d", original);
    }
  }

  if ("IntersectionObserver" in window) {
    new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      update();
    }).observe(scene);
  }
  reduced.addEventListener("change", update);
  document.addEventListener("visibilitychange", update);
  update();
})();
