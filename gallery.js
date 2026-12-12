(() => {
  const gallery = document.querySelector(".app-gallery");
  const choices = gallery.querySelector(".app-choices");
  const buttons = [...choices.querySelectorAll("button")];
  const viewer = document.getElementById("app-viewer");
  const title = document.getElementById("viewer-title");
  const zoom = document.getElementById("viewer-zoom");
  const frame = document.getElementById("viewer-image");

  function selectScreen(selected) {
    for (const button of buttons) {
      const active = button === selected;
      button.setAttribute("aria-pressed", String(active));
      document.getElementById(button.getAttribute("aria-controls")).hidden = !active;
    }
  }

  for (const button of buttons) {
    button.addEventListener("click", () => selectScreen(button));
  }
  selectScreen(buttons[0]);
  choices.hidden = false;

  // Links still open the original PNG without dialog support.
  if (!viewer.showModal) return;

  const normalLabel = zoom.textContent.trim();
  function setZoom(enlarged) {
    zoom.textContent = enlarged ? zoom.dataset.reset : normalLabel;
    frame.classList.toggle("enlarged", enlarged);
  }

  for (const link of gallery.querySelectorAll("figure a")) {
    link.addEventListener("click", (event) => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      // Do not show the previous screenshot while the new image loads.
      const image = link.querySelector("img").cloneNode();
      image.loading = "eager";
      frame.replaceChildren(image);
      title.textContent = choices.querySelector('[aria-pressed="true"] span').textContent;
      link.focus({ preventScroll: true });
      setZoom(false);
      viewer.showModal();
      frame.scrollTo(0, 0);
    });
  }

  zoom.addEventListener("click", () => {
    // Keep the detail at the centre of the viewport in view.
    const image = frame.querySelector("img");
    const before = image.getBoundingClientRect();
    const view = frame.getBoundingClientRect();
    const x = (view.left + frame.clientWidth / 2 - before.left) / before.width;
    const y = (view.top + frame.clientHeight / 2 - before.top) / before.height;
    setZoom(!frame.classList.contains("enlarged"));
    frame.scrollTo(x * image.clientWidth - frame.clientWidth / 2,
      y * image.clientHeight - frame.clientHeight / 2);
  });

  viewer.addEventListener("click", (event) => {
    if (event.target === viewer) viewer.close();
  });
})();
