/* Theme and copy buttons for ai/index.html. All content works without this file. */
(() => {
  document.getElementById("theme-toggle").addEventListener("click", () => {
    window.setTheme(document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark");
  });

  const button = document.getElementById("ai-copy");
  const status = document.getElementById("ai-status");
  const label = button.textContent;
  // Fetched up front: some browsers refuse clipboard access after waiting for a download.
  const load = () => fetch(button.dataset.source).then((r) => (r.ok ? r.text() : Promise.reject(r.status)));
  let markdown = null;
  let timer;
  load().then((text) => (markdown = text)).catch(() => {});

  button.hidden = false;
  button.addEventListener("click", async () => {
    let message = "Copied";
    try {
      markdown = markdown || (await load());
      await navigator.clipboard.writeText(markdown);
    } catch (_) {
      message = "Copy failed";
    }
    button.textContent = message;
    status.textContent = message === "Copied" ? "Markdown copied" : "Copy failed. Use Download Markdown instead.";
    clearTimeout(timer);
    timer = setTimeout(() => {
      button.textContent = label;
      status.textContent = "";
    }, 1800);
  });
})();
