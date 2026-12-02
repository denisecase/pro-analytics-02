// Show Me JavaScript
// Adds a Hide help / Show help switch to pages with "Show me" blocks.
// The choice is remembered in the browser.
//
// It is added to the page by including it in the zensical.toml configuration.

(() => {
  const STORAGE_KEY = "hide-help";

  function readPreference() {
    try {
      return localStorage.getItem(STORAGE_KEY) === "true";
    } catch {
      return false;
    }
  }

  function savePreference(hide) {
    try {
      localStorage.setItem(STORAGE_KEY, String(hide));
    } catch {
      // Storage unavailable: the choice applies to this page only.
    }
  }

  function initialize() {
    const article = document.querySelector("article") || document.querySelector("main");

    if (!article || article.querySelector(".show-me-controls")) {
      return;
    }

    const blocks = article.querySelectorAll("details.show-me");

    if (blocks.length === 0) {
      return;
    }

    let hide = readPreference();

    const controls = document.createElement("div");
    controls.className = "show-me-controls";
    controls.style.marginBottom = "1rem";

    const button = document.createElement("button");
    button.type = "button";

    function apply() {
      blocks.forEach((block) => {
        block.style.display = hide ? "none" : "";
      });
      button.textContent = hide ? "Show help" : "Hide help";
    }

    button.addEventListener("click", () => {
      hide = !hide;
      savePreference(hide);
      apply();
    });

    controls.append(button);
    article.prepend(controls);
    apply();
  }

  if (typeof document$ !== "undefined") {
    document$.subscribe(initialize);
  } else {
    initialize();
  }
})();
