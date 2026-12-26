(() => {
  "use strict";

  const DEFAULT_GAME_NAME = "Cable Untangle";
  const DEFAULT_DEVELOPER_NAME = "the game developer";
  const MAX_GAME_NAME_LENGTH = 80;
  const config = window.PRIVACY_POLICY_CONFIG || {};

  function readGameName() {
    const requestedName = new URLSearchParams(window.location.search).get("name");
    if (!requestedName) return DEFAULT_GAME_NAME;

    const name = requestedName
      .normalize("NFKC")
      .replace(/[\u0000-\u001f\u007f]/g, " ")
      .replace(/([a-z0-9])([A-Z])/g, "$1 $2")
      .replace(/\s+/g, " ")
      .trim()
      .slice(0, MAX_GAME_NAME_LENGTH);

    return name || DEFAULT_GAME_NAME;
  }

  function setText(selector, value) {
    document.querySelectorAll(selector).forEach((element) => {
      element.textContent = value;
    });
  }

  function isHttpsUrl(value) {
    try {
      return new URL(value).protocol === "https:";
    } catch {
      return false;
    }
  }

  const gameName = readGameName();
  const developerName = typeof config.developerName === "string" && config.developerName.trim()
    ? config.developerName.trim()
    : DEFAULT_DEVELOPER_NAME;

  document.title = `${gameName} Privacy Policy`;

  const description = document.querySelector('meta[name="description"]');
  if (description) {
    description.setAttribute("content", `Privacy policy for ${gameName}.`);
  }

  setText("[data-game-name]", gameName);
  setText("[data-developer-name]", developerName);

  if (config.lastUpdated) {
    setText("#last-updated", config.lastUpdated);
    const updatedTime = document.getElementById("last-updated");
    if (updatedTime && /^[A-Za-z]+ \d{1,2}, \d{4}$/.test(config.lastUpdated)) {
      const updatedDate = new Date(`${config.lastUpdated} 00:00:00 UTC`);
      if (!Number.isNaN(updatedDate.getTime())) {
        updatedTime.dateTime = updatedDate.toISOString().slice(0, 10);
      }
    }
  }

  const contactLink = document.getElementById("contact-link");
  const email = typeof config.contactEmail === "string" ? config.contactEmail.trim() : "";

  if (contactLink && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    contactLink.href = `mailto:${email}`;
    contactLink.textContent = email;
  } else if (contactLink && isHttpsUrl(config.contactUrl || "")) {
    contactLink.href = config.contactUrl;
    contactLink.textContent = "Open the privacy contact page";
    contactLink.target = "_blank";
    contactLink.rel = "noopener noreferrer";
  } else if (contactLink) {
    contactLink.removeAttribute("href");
    contactLink.textContent = "Contact the game developer";
  }

  const year = document.getElementById("copyright-year");
  if (year) year.textContent = String(new Date().getFullYear());
})();
