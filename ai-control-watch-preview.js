(() => {
  "use strict";
  const section = document.getElementById("ai-control-watch");
  const link = section?.querySelector("[data-watch-link]");
  const line = section?.querySelector("[data-watch-preview]");
  const label = section?.querySelector("[data-watch-title]");
  const date = section?.querySelector("[data-watch-date]");
  if (!link || !line || !label || !date || location.protocol === "file:") return;
  const allowed = {ja: "ai-control-watch-ja.html", en: "ai-control-watch.html"};
  const file = allowed[document.documentElement.lang];
  if (!file || link.getAttribute("href") !== file) return;
  const url = new URL(file, location.href);
  if (url.origin !== location.origin) return;
  fetch(url, {mode: "same-origin", credentials: "omit", redirect: "error"})
    .then(response => {
      if (!response.ok) throw new Error("Preview unavailable");
      return response.text();
    })
    .then(body => {
      const page = new DOMParser().parseFromString(body, "text/html");
      const title = page.querySelector("#latest-heading")?.textContent.trim();
      const sourceDate = page.querySelector("time#latest-date");
      const iso = sourceDate?.getAttribute("datetime") || "";
      const display = sourceDate?.textContent.trim() || "";
      if (page.documentElement.lang !== document.documentElement.lang ||
          !title || title.length > 180 || !display || display.length > 64 ||
          !/^\d{4}-\d{2}-\d{2}$/.test(iso)) return;
      label.textContent = title;
      date.textContent = display;
      date.setAttribute("datetime", iso);
      line.hidden = false;
    })
    .catch(() => {});
})();
