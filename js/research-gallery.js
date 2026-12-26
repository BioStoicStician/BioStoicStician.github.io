import { galleries, sizes } from "./research-figures.js?v=20261226e";

const motion = matchMedia("(prefers-reduced-motion: reduce)");
const dialog = document.querySelector(".ri-dialog");
const scroll = dialog.querySelector(".ri-scroll");
const detail = dialog.querySelector(".ri-detail");
const context = dialog.querySelector(".ri-context");
const zoom = dialog.querySelector(".ri-zoom");
const root = "assets/research/";
let opened;
let fullPlate = false;

function make(tag, className, text) {
  const el = document.createElement(tag);
  if (className) el.className = className;
  if (text) el.textContent = text;
  return el;
}

function link(text, url) {
  const el = make(url ? "a" : "span", "", text);
  if (url) Object.assign(el, { href: url, target: "_blank", rel: "noopener noreferrer" });
  return el;
}

function credit({ source, panel }, expanded = false) {
  const line = make("span", "ri-source");
  if (expanded) line.append(source.credit + " · ");
  line.append(link(source.name + (panel ? " · Fig. " + panel : ""), source.url));
  if (expanded && source.licence) line.append(" · ", link(...source.licence));
  return line;
}

function image(file, expanded) {
  const img = new Image();
  img.alt = "";
  img.loading = expanded ? "eager" : "lazy";
  img.decoding = expanded ? "sync" : "async";
  img.draggable = false;
  const widths = sizes[file.split("/").pop()];
  const path = root + file;
  if (widths && !expanded) {
    img.sizes = "(max-width: 640px) min(440px, 90vw), (max-width: 980px) 45vw, 345px";
    img.srcset = path + "-small.webp " + widths[0] + "w, " + path + ".webp " + widths[1] + "w";
    img.src = path + "-small.webp";
  } else {
    img.src = file.endsWith(".svg") ? path : path + ".webp";
  }
  return img;
}

// Shared renderer for cards and the lightbox. Focus is a view onto the complete plate.
function render(slide, canvasHost, expanded = false) {
  const art = make("div", "ri-art");
  if (!slide.file) {
    art.classList.add("ri-concept");
    if (expanded) {
      const still = new Image();
      still.src = canvasHost.querySelector("canvas").toDataURL();
      art.append(still);
    } else art.append(canvasHost);
  } else if (Array.isArray(slide.file)) {
    art.classList.add("ri-stack");
    slide.file.forEach(file => art.append(image(file, expanded)));
  } else {
    const img = image(slide.file, expanded);
    if (slide.inspect && !expanded) art.classList.add("ri-inspect");
    if (slide.focus && !(expanded && fullPlate)) {
      const [x, y, w, h] = slide.focus;
      const frame = make("div", "ri-focus");
      const scale = 100 / w;
      frame.style.aspectRatio = w + "/" + h;
      if (slide.clip) frame.style.clipPath = slide.clip;
      frame.style.width = "min(100cqw, " + (100 * w / h) + "cqh)";
      // Focus is in pixels of the full-size plate, whose width is listed in sizes.
      img.style.width = sizes[slide.file.split("/").pop()][1] * scale + "%";
      img.style.left = -x * scale + "%";
      img.style.top = -100 * y / h + "%";
      frame.append(img);
      art.append(frame);
    } else art.append(img);
    // Keep the preview visible while a larger publication image is in transit.
    if (expanded && sizes[slide.file.split("/").pop()]) {
      const preview = img.cloneNode();
      preview.src = root + slide.file + "-small.webp";
      if (!slide.focus || fullPlate) preview.style.gridArea = img.style.gridArea = "1 / 1";
      img.before(preview);
      img.decode().then(() => preview.remove()).catch(() => img.remove());
    }
  }
  return art;
}

function swipe(el, step) {
  let start;
  el.addEventListener("touchstart", e => {
    start = e.touches.length === 1 && !el.classList.contains("is-zoomed") ? e.touches[0] : null;
  }, { passive: true });
  el.addEventListener("touchend", e => {
    if (!start) return;
    const dx = e.changedTouches[0].clientX - start.clientX;
    const dy = e.changedTouches[0].clientY - start.clientY;
    start = null;
    if (Math.abs(dx) < 36 || Math.abs(dx) < Math.abs(dy) * 1.5) return;
    if (e.cancelable) e.preventDefault();
    step(dx < 0 ? 1 : -1);
  }, { passive: false });
}

function arrowKeys(el, step) {
  el.addEventListener("keydown", e => {
    if (e.altKey || e.ctrlKey || e.metaKey || !["ArrowLeft", "ArrowRight"].includes(e.key)) return;
    e.preventDefault();
    step(e.key === "ArrowRight" ? 1 : -1);
  });
}

const paths = {
  play: "M7 4l12 8-12 8z", pause: "M8 5v14M16 5v14",
  previous: "M15 5l-7 7 7 7", next: "M9 5l7 7-7 7",
  expand: "M4 10V4h6M14 4h6v6M20 14v6h-6M10 20H4v-6"
};

function icon(el, name, label) {
  el.title = label;
  el.setAttribute("aria-label", label);
  el.innerHTML = '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="' + paths[name] + '"/></svg>';
}

function setup(card, order) {
  const slides = galleries[card.dataset.domain];
  const host = card.querySelector(".ri-viz");
  const area = make("div", "ri-window");
  const caption = make("figcaption", "ri-caption");
  const bar = make("div", "ri-tools");
  const dots = make("div", "ri-dots");
  const readout = make("span", "sr-only");
  readout.setAttribute("aria-live", "polite");
  const frames = [];
  let index = 0;
  let visible = false;
  let hovering = false;
  let paused = false;
  let timer;
  let remaining = 5000 + order * 400;
  let deadline;

  const control = (name, label, fn) => {
    const button = make("button", "ri-" + name);
    button.type = "button";
    icon(button, name, label);
    button.addEventListener("click", fn);
    return button;
  };
  const open = control("expand", "Enlarge figure", () => {
    opened = { slides, host, index, show };
    fullPlate = false;
    showDetail();
    dialog.showModal();
    refresh();
  });
  const pause = control("pause", "Pause slideshow", () => {
    paused = !paused;
    icon(pause, paused ? "play" : "pause", paused ? "Resume slideshow" : "Pause slideshow");
    sync();
  });

  // Browsers can skip lazy images that a zoomed view positions far outside its frame,
  // so a card on screen requests its images directly.
  function fetchNow() {
    area.querySelectorAll("img").forEach(img => { img.loading = "eager"; });
  }

  function load(i) {
    if (!frames[i]) {
      const frame = render(slides[i], host);
      frame.setAttribute("aria-hidden", "true");
      area.prepend(frame);
      frames[i] = frame;
      if (visible) fetchNow();
    }
    return frames[i];
  }

  function sync() {
    pause.hidden = motion.matches;
    const running = visible && !paused && !hovering && !motion.matches &&
      !card.querySelector(":focus-visible") && !document.hidden && !document.querySelector("dialog[open]");
    card.toggleAttribute("data-running", running);
    if (host) {
      host.toggleAttribute("data-playing", running && !slides[index].file);
      host.dispatchEvent(new Event("ri-playback"));
    }
    if (!running && timer) {
      remaining = Math.max(0, deadline - performance.now());
      clearTimeout(timer);
      timer = null;
    }
    if (!running || timer || slides.length < 2) return;
    // Preserve each card's stagger when the tab or a dialog suspends playback.
    deadline = performance.now() + remaining;
    timer = setTimeout(() => {
      timer = null;
      remaining = 6000;
      show(index + 1);
    }, remaining);
  }

  function show(next, manual = false) {
    index = (next + slides.length) % slides.length;
    const slide = slides[index];
    const active = load(index);
    frames.forEach(frame => frame.classList.toggle("is-current", frame === active));
    [...dots.children].forEach((button, i) => button.setAttribute("aria-current", String(i === index)));
    caption.replaceChildren(make("span", "ri-label", slide.title), credit(slide));
    open.setAttribute("aria-label", "Enlarge " + slide.title + ". " + slide.description);
    if (manual) {
      clearTimeout(timer);
      timer = null;
      remaining = 6000;
      readout.textContent = (index + 1) + " of " + slides.length + ". " + slide.title;
    }
    if (visible && !motion.matches) load((index + 1) % slides.length);
    sync();
  }

  const step = delta => show(index + delta, true);
  slides.forEach((slide, i) => {
    const dot = make("button", "ri-dot");
    dot.type = "button";
    dot.setAttribute("aria-label", "Show " + (i + 1) + ". " + slide.title);
    dot.addEventListener("click", () => show(i, true));
    dots.append(dot);
  });
  bar.append(control("previous", "Previous figure", () => step(-1)), dots,
    control("next", "Next figure", () => step(1)), pause);
  area.append(open);
  card.setAttribute("role", "group");
  card.setAttribute("aria-roledescription", "carousel");
  card.setAttribute("aria-label", card.parentElement.querySelector("h3").textContent);
  card.replaceChildren(area, bar, caption, readout);
  card.classList.add("is-ready");
  card.classList.toggle("is-single", slides.length < 2);
  swipe(area, step);
  arrowKeys(card, step);
  card.addEventListener("pointerenter", e => {
    if (e.pointerType === "mouse") { hovering = true; sync(); }
  });
  card.addEventListener("pointerleave", () => { hovering = false; sync(); });
  card.addEventListener("focusin", sync);
  card.addEventListener("focusout", () => queueMicrotask(sync));

  if (host) load(slides.findIndex(slide => !slide.file));
  show(0);
  return {
    sync,
    observe(onScreen) {
      visible = onScreen;
      if (visible) fetchNow();
      if (visible && !motion.matches) load((index + 1) % slides.length);
      sync();
    }
  };
}

const cards = new Map();
const refresh = () => cards.forEach(controller => controller.sync());
const viewer = new IntersectionObserver(entries => {
  entries.forEach(entry => cards.get(entry.target).observe(entry.isIntersecting));
});
document.querySelectorAll("#research .ri-gallery").forEach((card, i) => {
  cards.set(card, setup(card, i));
  viewer.observe(card);
});
document.addEventListener("visibilitychange", refresh);
motion.addEventListener("change", refresh);
document.addEventListener("toggle", e => {
  if (e.target.matches("dialog")) refresh();
}, true);

function showDetail() {
  const { slides, index, host } = opened;
  const slide = slides[index];
  scroll.classList.remove("is-zoomed");
  zoom.textContent = "Zoom in";
  dialog.classList.toggle("is-single", slides.length < 2);
  context.hidden = !slide.focus;
  context.textContent = fullPlate ? "Panel view" : "Full figure";
  detail.replaceChildren(render(slide, host, true));
  dialog.querySelector(".ri-index").textContent = (index + 1) + " / " + slides.length;
  dialog.querySelector("#ri-heading").textContent = slide.title;
  dialog.querySelector(".ri-explanation").textContent = slide.description;
  dialog.querySelector(".ri-attribution").replaceChildren(credit(slide, true));
}

function advance(delta) {
  opened.index = (opened.index + delta + opened.slides.length) % opened.slides.length;
  fullPlate = false;
  opened.show(opened.index, true); // Keep the card in step with the viewer.
  showDetail();
}

function magnify(e) {
  const rect = detail.getBoundingClientRect();
  const x = e.currentTarget === scroll ? (e.clientX - rect.left) / rect.width : 0.5;
  const y = e.currentTarget === scroll ? (e.clientY - rect.top) / rect.height : 0.5;
  const big = scroll.classList.toggle("is-zoomed");
  zoom.textContent = big ? "Fit to screen" : "Zoom in";
  scroll.scrollLeft = detail.offsetWidth * x - scroll.clientWidth / 2;
  scroll.scrollTop = detail.offsetHeight * y - scroll.clientHeight / 2;
}
zoom.addEventListener("click", magnify);
scroll.addEventListener("click", magnify);
context.addEventListener("click", () => { fullPlate = !fullPlate; showDetail(); });
arrowKeys(dialog, advance);
swipe(scroll, advance);
dialog.querySelector(".ri-back").addEventListener("click", () => advance(-1));
dialog.querySelector(".ri-forward").addEventListener("click", () => advance(1));
dialog.querySelector(".ri-close").addEventListener("click", () => dialog.close());
dialog.addEventListener("click", e => {
  if (e.target === dialog) dialog.close();
});
// The close event arrives late, so ignore it if another figure is already open.
dialog.addEventListener("close", () => {
  if (dialog.open) return;
  opened = null;
  detail.replaceChildren();
  refresh();
});
