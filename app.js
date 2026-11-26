(function () {
  "use strict";

  var THEME_STORAGE_KEY = "linktree-theme";

  var ICONS = {
    instagram:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2.5" y="2.5" width="19" height="19" rx="5.5"/><circle cx="12" cy="12" r="4.2"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg>',
    facebook:
      '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M13.5 21v-7.6h2.55l.38-2.96H13.5V8.55c0-.86.24-1.44 1.47-1.44h1.57V4.46c-.27-.04-1.2-.12-2.29-.12-2.26 0-3.81 1.38-3.81 3.92v2.18H7.88v2.96h2.56V21h3.06Z"/></svg>',
    gmail:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2.5" y="4.5" width="19" height="15" rx="2.5"/><path d="M3.5 6.5 12 13l8.5-6.5"/></svg>',
    telegram:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 4.5 3.3 11.4c-.9.35-.88 1.63.03 1.95l4.47 1.56 1.73 5.2c.29.88 1.41 1.07 1.97.33l2.63-3.44 4.52 3.32c.77.56 1.85.15 2.06-.78L22.5 5.9c.22-.98-.72-1.78-1.5-1.4Z"/><path d="M8.1 14.9 18.8 7.6"/></svg>',
    discord:
      '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M19.54 5.33A16.3 16.3 0 0 0 15.5 4.08a11.3 11.3 0 0 0-.52 1.06 15.1 15.1 0 0 0-5.96 0A11.3 11.3 0 0 0 8.5 4.08a16.3 16.3 0 0 0-4.05 1.25C1.89 9.15 1.2 12.88 1.54 16.56a16.5 16.5 0 0 0 4.98 2.52c.4-.55.76-1.13 1.07-1.74-.59-.22-1.15-.5-1.69-.82.14-.1.28-.21.41-.32 3.25 1.5 6.78 1.5 10 0 .14.11.27.22.41.32-.54.32-1.1.6-1.69.82.31.61.67 1.19 1.07 1.74a16.4 16.4 0 0 0 4.98-2.52c.41-4.26-.7-7.95-2.54-11.23ZM8.68 14.31c-.97 0-1.77-.89-1.77-1.99s.78-1.99 1.77-1.99c1 0 1.79.9 1.77 1.99 0 1.1-.78 1.99-1.77 1.99Zm6.64 0c-.97 0-1.77-.89-1.77-1.99s.78-1.99 1.77-1.99c1 0 1.79.9 1.77 1.99 0 1.1-.77 1.99-1.77 1.99Z"/></svg>',
    phone:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92Z"/></svg>',
    link:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 13a5 5 0 0 0 7.07 0l2.83-2.83a5 5 0 0 0-7.07-7.07L11.2 4.7"/><path d="M14 11a5 5 0 0 0-7.07 0L4.1 13.83a5 5 0 1 0 7.07 7.07l1.62-1.62"/></svg>',
    arrow:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17 17 7"/><path d="M8 7h9v9"/></svg>',
    copy:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>',
    check:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>',
    share:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="18" cy="5" r="2.75"/><circle cx="6" cy="12" r="2.75"/><circle cx="18" cy="19" r="2.75"/><path d="m8.4 10.7 7.2-4.2M8.4 13.3l7.2 4.2"/></svg>',
    sun:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32 1.41 1.41M2 12h2m16 0h2M4.93 19.07l1.41-1.41m11.32-11.32 1.41-1.41"/></svg>',
    moon:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.5 14.5A8.5 8.5 0 0 1 9.5 3.5a8.5 8.5 0 1 0 11 11Z"/></svg>',
  };

  var toastTimer = null;

  function showToast(message) {
    var toastEl = document.getElementById("toast");
    if (!toastEl) return;

    toastEl.textContent = message;
    toastEl.classList.add("is-visible");

    if (toastTimer) {
      clearTimeout(toastTimer);
    }
    toastTimer = setTimeout(function () {
      toastEl.classList.remove("is-visible");
    }, 2200);
  }

  function copyText(text) {
    if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
      return navigator.clipboard.writeText(text).catch(function () {
        return fallbackCopy(text);
      });
    }
    return fallbackCopy(text);
  }

  function fallbackCopy(text) {
    return new Promise(function (resolve, reject) {
      try {
        var textarea = document.createElement("textarea");
        textarea.value = text;
        textarea.setAttribute("readonly", "");
        textarea.style.position = "fixed";
        textarea.style.top = "-9999px";
        textarea.style.left = "-9999px";
        document.body.appendChild(textarea);
        textarea.select();
        var copied = document.execCommand("copy");
        document.body.removeChild(textarea);
        if (copied) {
          resolve();
        } else {
          reject(new Error("Copy command failed"));
        }
      } catch (err) {
        reject(err);
      }
    });
  }

  function readStoredTheme() {
    try {
      var saved = localStorage.getItem(THEME_STORAGE_KEY);
      if (saved === "light" || saved === "dark") {
        return saved;
      }
    } catch (_err) {
      // Ignore storage access restrictions
    }
    return null;
  }

  function saveStoredTheme(theme) {
    try {
      localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch (_err) {
      // Ignore storage access restrictions
    }
  }

  function applyTheme(theme) {
    var normalized = theme === "light" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", normalized);

    var toggleBtn = document.getElementById("theme-toggle");
    if (toggleBtn) {
      var isLight = normalized === "light";
      toggleBtn.innerHTML = isLight ? ICONS.moon : ICONS.sun;
      toggleBtn.setAttribute(
        "aria-label",
        isLight ? "Switch to dark theme" : "Switch to light theme"
      );
      toggleBtn.setAttribute(
        "title",
        isLight ? "Switch to dark theme" : "Switch to light theme"
      );
    }
    return normalized;
  }

  function renderAvatar(profile) {
    var avatarEl = document.getElementById("avatar");
    if (!avatarEl) return;

    var inner = document.createElement("div");
    inner.className = "avatar__inner";

    var initials = (profile.initials || deriveInitials(profile.name) || "ME").slice(0, 3);

    function showInitials() {
      inner.innerHTML = "";
      inner.textContent = initials;
    }

    if (profile.avatarUrl) {
      var img = document.createElement("img");
      img.className = "avatar__img";
      img.src = profile.avatarUrl;
      img.alt = profile.name ? profile.name + " avatar" : "Profile avatar";
      img.addEventListener("error", showInitials);
      inner.appendChild(img);
    } else {
      showInitials();
    }

    avatarEl.innerHTML = "";
    avatarEl.appendChild(inner);
  }

  function deriveInitials(name) {
    if (!name) return "";
    return name
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map(function (part) {
        return part.charAt(0).toUpperCase();
      })
      .join("");
  }

  function renderProfile(profile) {
    var name = profile.name || "Your Name";
    document.title = name + " — Links";

    renderAvatar(profile);

    var statusPill = document.getElementById("status-pill");
    var statusText = document.getElementById("status-text");
    if (statusPill && statusText) {
      if (profile.status && profile.status.trim()) {
        statusText.textContent = profile.status.trim();
        statusPill.hidden = false;
      } else {
        statusPill.hidden = true;
      }
    }

    var nameEl = document.getElementById("profile-name");
    if (nameEl) nameEl.textContent = name;

    var handleEl = document.getElementById("profile-handle");
    if (handleEl) {
      handleEl.textContent = profile.handle || "";
      handleEl.hidden = !profile.handle;
    }

    var bioEl = document.getElementById("profile-bio");
    if (bioEl) {
      bioEl.textContent = profile.bio || "";
      bioEl.hidden = !profile.bio;
    }
  }

  function isWebUrl(url) {
    return /^https?:/i.test(url || "");
  }

  function isMobileDevice() {
    return /Android|iPhone|iPad|iPod|IEMobile|Opera Mini/i.test(navigator.userAgent || "");
  }

  function attachCopyHandler(triggerEl, iconEl, value, restIcon) {
    var resetTimer = null;
    triggerEl.addEventListener("click", function () {
      copyText(value)
        .then(function () {
          iconEl.innerHTML = ICONS.check;
          iconEl.classList.add("is-copied");
          showToast("Copied " + value);
          if (resetTimer) clearTimeout(resetTimer);
          resetTimer = setTimeout(function () {
            iconEl.innerHTML = restIcon;
            iconEl.classList.remove("is-copied");
          }, 1600);
        })
        .catch(function () {
          showToast("Could not copy automatically");
        });
    });
  }

  function createCard(item, staggerIndex) {
    var card = document.createElement("div");
    card.className = "link-card";
    card.style.setProperty("--stagger", String(staggerIndex));
    if (item.accent) {
      card.style.setProperty("--accent", item.accent);
    }

    var resolvedUrl = !isMobileDevice() && item.desktopUrl ? item.desktopUrl : item.url || "";
    var hasUrl = Boolean(resolvedUrl);
    var main = document.createElement(hasUrl ? "a" : "button");
    main.className = hasUrl ? "link-card__main" : "link-card__main link-card__main--button";

    if (hasUrl) {
      main.href = resolvedUrl;
      if (isWebUrl(resolvedUrl)) {
        main.target = "_blank";
        main.rel = "noopener noreferrer";
      }
    } else {
      main.type = "button";
      main.setAttribute("aria-label", "Copy " + (item.label || "value"));
      if (item.copyValue) {
        main.setAttribute("title", "Copy " + item.copyValue);
      }
    }

    var iconWrap = document.createElement("span");
    iconWrap.className = "link-card__icon";
    iconWrap.innerHTML = ICONS[item.id] || ICONS.link;

    var content = document.createElement("span");
    content.className = "link-card__content";

    var label = document.createElement("span");
    label.className = "link-card__label";
    label.textContent = item.label || item.id || "Link";

    content.appendChild(label);
    if (item.subtitle) {
      var subtitle = document.createElement("span");
      subtitle.className = "link-card__subtitle";
      subtitle.textContent = item.subtitle;
      content.appendChild(subtitle);
    }

    var rightIcon = document.createElement("span");
    rightIcon.className = "link-card__arrow";
    rightIcon.innerHTML = hasUrl ? ICONS.arrow : ICONS.copy;

    main.appendChild(iconWrap);
    main.appendChild(content);
    main.appendChild(rightIcon);
    card.appendChild(main);

    if (hasUrl && item.copyValue) {
      var copyBtn = document.createElement("button");
      copyBtn.type = "button";
      copyBtn.className = "link-card__copy";
      copyBtn.setAttribute("aria-label", "Copy " + (item.label || "value"));
      copyBtn.setAttribute("title", "Copy " + item.copyValue);
      copyBtn.innerHTML = ICONS.copy;
      attachCopyHandler(copyBtn, copyBtn, item.copyValue, ICONS.copy);
      card.appendChild(copyBtn);
    } else if (!hasUrl && item.copyValue) {
      attachCopyHandler(main, rightIcon, item.copyValue, ICONS.copy);
    }

    return card;
  }

  function renderCardList(containerId, items, startIndex) {
    var container = document.getElementById(containerId);
    if (!container) return;
    container.innerHTML = "";
    items.forEach(function (item, index) {
      container.appendChild(createCard(item, startIndex + index));
    });
  }

  function setupTopBar(profile, defaultTheme) {
    var currentTheme = applyTheme(readStoredTheme() || defaultTheme || "dark");

    var themeToggle = document.getElementById("theme-toggle");
    if (themeToggle) {
      themeToggle.addEventListener("click", function () {
        currentTheme = currentTheme === "light" ? "dark" : "light";
        applyTheme(currentTheme);
        saveStoredTheme(currentTheme);
      });
    }

    var shareBtn = document.getElementById("share-btn");
    if (shareBtn) {
      shareBtn.innerHTML = ICONS.share;
      shareBtn.addEventListener("click", function () {
        var isHttp = isWebUrl(window.location.href);
        var shareTitle = (profile.name || "Personal") + " — Links";

        if (isHttp && navigator.share) {
          navigator
            .share({
              title: shareTitle,
              text: profile.bio || "Check out my links",
              url: window.location.href,
            })
            .catch(function (err) {
              if (err && err.name !== "AbortError") {
                copyText(window.location.href).then(function () {
                  showToast("Page link copied");
                });
              }
            });
          return;
        }

        var valueToCopy = isHttp
          ? window.location.href
          : profile.handle || profile.name || window.location.href;
        var toastMsg = isHttp ? "Page link copied" : "Copied " + valueToCopy;

        copyText(valueToCopy)
          .then(function () {
            showToast(toastMsg);
          })
          .catch(function () {
            showToast("Could not copy link");
          });
      });
    }
  }

  function init() {
    var config = window.LINKTREE_CONFIG || {};
    var profile = config.profile || {};
    var links = Array.isArray(config.links) ? config.links : [];
    var phones = Array.isArray(config.phones) ? config.phones : [];

    setupTopBar(profile, profile.defaultTheme);
    renderProfile(profile);
    renderCardList("links-list", links, 0);

    var phoneSection = document.getElementById("phone-section");
    if (phoneSection) {
      phoneSection.hidden = phones.length === 0;
    }
    renderCardList("phones-list", phones, links.length);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
