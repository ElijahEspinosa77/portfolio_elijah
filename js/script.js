/* ==========================================================================
   Elijah Espinosa — Portfolio interactions
   Vanilla ES6+. No dependencies.
   ========================================================================== */
"use strict";

(function () {
  const doc = document;
  const root = doc.documentElement;
  const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
  const reduceMotion = () => motionQuery.matches;

  const $ = (selector, scope = doc) => scope.querySelector(selector);
  const $$ = (selector, scope = doc) =>
    Array.from(scope.querySelectorAll(selector));

  /* ------------------------------------------------------------------------
     Theme
     ------------------------------------------------------------------------ */
  function initTheme() {
    const toggle = $("[data-theme-toggle]");
    const metaTheme = $('meta[name="theme-color"]');
    if (!toggle) return;

    const colors = { dark: "#08080c", light: "#f6f5f9" };

    function apply(theme, persist) {
      const next = theme === "light" ? "light" : "dark";
      root.dataset.theme = next;

      const label =
        next === "dark" ? "Switch to light theme" : "Switch to dark theme";
      toggle.setAttribute("aria-label", label);
      toggle.setAttribute("title", label);

      if (metaTheme) metaTheme.setAttribute("content", colors[next]);

      if (persist) {
        try {
          localStorage.setItem("portfolio-theme", next);
        } catch (error) {
          /* Storage can be unavailable in private mode — the toggle still works. */
        }
      }
    }

    apply(root.dataset.theme, false);

    toggle.addEventListener("click", () => {
      apply(root.dataset.theme === "light" ? "dark" : "light", true);
    });
  }

  /* ------------------------------------------------------------------------
     Scroll effects: sticky header, progress bar, scroll spy, back-to-top
     ------------------------------------------------------------------------ */
  function initScrollEffects() {
    const header = $("[data-header]");
    const progress = $("[data-scroll-progress]");
    const toTop = $("[data-to-top]");
    const sections = $$("[data-section]");
    const navLinks = $$("[data-nav-link]");
    const menuLinks = $$(".menu-nav__link");
    let activeId = "";
    let ticking = false;

    function setActive(id) {
      if (!id || id === activeId) return;
      activeId = id;

      navLinks.forEach((link) => {
        const isActive = link.getAttribute("href") === "#" + id;
        link.classList.toggle("is-active", isActive);
        if (isActive) link.setAttribute("aria-current", "location");
        else link.removeAttribute("aria-current");
      });

      menuLinks.forEach((link) => {
        const isActive = link.getAttribute("href") === "#" + id;
        link.classList.toggle("is-active", isActive);
        if (isActive) link.setAttribute("aria-current", "location");
        else link.removeAttribute("aria-current");
      });
    }

    function update() {
      const y = window.scrollY || window.pageYOffset;
      const max = Math.max(
        1,
        doc.documentElement.scrollHeight - window.innerHeight,
      );

      if (header) header.classList.toggle("is-scrolled", y > 12);

      if (progress) {
        progress.style.transform =
          "scaleX(" + Math.min(1, Math.max(0, y / max)) + ")";
      }

      if (toTop) toTop.classList.toggle("is-visible", y > 600);

      if (sections.length) {
        const probe = y + Math.min(window.innerHeight * 0.34, 320);
        let current = sections[0].id;

        sections.forEach((section) => {
          const top = section.getBoundingClientRect().top + y;
          if (top <= probe) current = section.id;
        });

        if (y + window.innerHeight >= doc.documentElement.scrollHeight - 4) {
          current = sections[sections.length - 1].id;
        }

        setActive(current);
      }

      ticking = false;
    }

    function requestUpdate() {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(update);
    }

    window.addEventListener("scroll", requestUpdate, { passive: true });
    window.addEventListener("resize", requestUpdate);
    update();

    if (toTop) {
      toTop.addEventListener("click", () => {
        window.scrollTo({
          top: 0,
          behavior: reduceMotion() ? "auto" : "smooth",
        });
      });
    }
  }

  /* ------------------------------------------------------------------------
     Mobile menu (native <dialog>)
     ------------------------------------------------------------------------ */
  function initMobileMenu() {
    const dialog = $("#mobile-menu");
    const openButton = $("[data-menu-open]");
    if (!dialog || !openButton) return;

    const closeButtons = $$("[data-menu-close]", dialog);
    const menuLinks = $$("[data-menu-link]", dialog);

    function open() {
      if (dialog.open) return;
      if (typeof dialog.showModal === "function") dialog.showModal();
      else dialog.setAttribute("open", "");

      doc.body.classList.add("menu-open");
      openButton.setAttribute("aria-expanded", "true");

      window.requestAnimationFrame(() => {
        const close = $("[data-menu-close]", dialog);
        if (close) close.focus();
      });
    }

    function close() {
      if (!dialog.open) return;
      if (typeof dialog.close === "function") dialog.close();
      else dialog.removeAttribute("open");
      doc.body.classList.remove("menu-open");
      openButton.setAttribute("aria-expanded", "false");
    }

    openButton.addEventListener("click", open);
    closeButtons.forEach((button) => button.addEventListener("click", close));
    menuLinks.forEach((link) => link.addEventListener("click", close));

    dialog.addEventListener("close", () => {
      doc.body.classList.remove("menu-open");
      openButton.setAttribute("aria-expanded", "false");
    });

    /* Clicking the dimmed backdrop closes the menu. */
    dialog.addEventListener("click", (event) => {
      if (event.target === dialog) close();
    });

    /* If the viewport grows past the mobile breakpoint, get out of the way. */
    const desktopQuery = window.matchMedia("(min-width: 920px)");
    const onBreakpoint = (event) => {
      if (event.matches) close();
    };

    if (typeof desktopQuery.addEventListener === "function") {
      desktopQuery.addEventListener("change", onBreakpoint);
    } else if (typeof desktopQuery.addListener === "function") {
      desktopQuery.addListener(onBreakpoint);
    }
  }

  /* ------------------------------------------------------------------------
     Scroll reveals
     ------------------------------------------------------------------------ */
  function initReveals() {
    const elements = $$(".reveal");
    if (!elements.length) return;

    if (reduceMotion() || !("IntersectionObserver" in window)) {
      elements.forEach((element) => element.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -7% 0px" },
    );

    elements.forEach((element) => observer.observe(element));
  }

  /* ------------------------------------------------------------------------
     Typewriter role line
     ------------------------------------------------------------------------ */
  function initTypewriter() {
    const element = $("[data-typewriter]");
    if (!element) return;

    const words = (element.dataset.typewriter || "")
      .split("|")
      .map((word) => word.trim())
      .filter(Boolean);

    if (!words.length) return;

    const first = words[0];
    let timer = null;
    let wordIndex = 0;
    let charIndex = first.length;
    let deleting = false;

    function stop() {
      if (timer) window.clearTimeout(timer);
      timer = null;
      element.textContent = first;
    }

    if (reduceMotion()) {
      element.textContent = first;
      return;
    }

    function tick() {
      const word = words[wordIndex];

      if (!deleting) {
        charIndex += 1;
        element.textContent = word.slice(0, charIndex);

        if (charIndex >= word.length) {
          deleting = true;
          timer = window.setTimeout(tick, 1900);
          return;
        }

        timer = window.setTimeout(tick, 52 + Math.random() * 42);
        return;
      }

      charIndex -= 1;
      element.textContent = word.slice(0, charIndex);

      if (charIndex <= 0) {
        deleting = false;
        wordIndex = (wordIndex + 1) % words.length;
        timer = window.setTimeout(tick, 360);
        return;
      }

      timer = window.setTimeout(tick, 26);
    }

    /* Hold the first word, then start deleting it. */
    timer = window.setTimeout(() => {
      deleting = true;
      tick();
    }, 2300);

    const onMotionChange = (event) => {
      if (event.matches) stop();
    };

    if (typeof motionQuery.addEventListener === "function") {
      motionQuery.addEventListener("change", onMotionChange);
    } else if (typeof motionQuery.addListener === "function") {
      motionQuery.addListener(onMotionChange);
    }
  }

  /* ------------------------------------------------------------------------
     Project filtering
     ------------------------------------------------------------------------ */
  function initProjectFilters() {
    const buttons = $$("[data-filter]");
    const cards = $$("[data-project-card]");
    const count = $("#project-count");
    if (!buttons.length || !cards.length) return;

    /* Keep the chip counts honest if projects are added or removed. */
    const totals = { all: cards.length };
    cards.forEach((card) => {
      const category = card.dataset.category;
      totals[category] = (totals[category] || 0) + 1;
    });

    buttons.forEach((button) => {
      const chipCount = $(".filter__count", button);
      const total = totals[button.dataset.filter] || 0;
      if (chipCount) chipCount.textContent = String(total);
    });

    function apply(filter) {
      let visible = 0;

      buttons.forEach((button) => {
        const active = button.dataset.filter === filter;
        button.classList.toggle("is-active", active);
        button.setAttribute("aria-pressed", String(active));
      });

      cards.forEach((card) => {
        const matches = filter === "all" || card.dataset.category === filter;
        card.hidden = !matches;
        card.classList.remove("is-entering");

        if (matches) {
          visible += 1;
          card.classList.add("is-visible");
          void card.offsetWidth; /* restart the entrance animation */
          card.classList.add("is-entering");
          window.setTimeout(() => card.classList.remove("is-entering"), 450);
        }
      });

      if (count) {
        count.textContent =
          "Showing " + visible + (visible === 1 ? " project" : " projects");
      }
    }

    buttons.forEach((button) => {
      button.addEventListener("click", () =>
        apply(button.dataset.filter || "all"),
      );
    });
  }

  /* ------------------------------------------------------------------------
     Project case-study dialog
     ------------------------------------------------------------------------ */
  function initProjectModal() {
    const dialog = $("#project-modal");
    if (!dialog) return;

    const closeButtons = $$("[data-modal-close]", dialog);
    const openButtons = $$("[data-open-project]");
    const modalImage = $("[data-modal-image]", dialog);
    const modalEyebrow = $("[data-modal-eyebrow]", dialog);
    const modalTitle = $("[data-modal-title]", dialog);
    const modalDescription = $("[data-modal-description]", dialog);
    const modalHighlights = $("[data-modal-highlights]", dialog);
    const modalTech = $("[data-modal-tech]", dialog);
    const modalSource = $("[data-modal-source]", dialog);

    function close() {
      if (!dialog.open) return;
      dialog.close();
      doc.body.classList.remove("modal-open");
    }

    function open(card) {
      if (!card) return;

      const title = $(".project-card__title", card);
      const description = $(".project-card__desc", card);
      const details = $(".project-card__details", card);
      const image = $(".project-card__media img", card);
      const techItems = $$(".tech li", card);
      const source = $(".project-card__actions a[href]", card);
      const highlightItems = details ? $$("li", details) : [];

      if (modalEyebrow) {
        modalEyebrow.textContent =
          (card.dataset.categoryLabel || "Project") +
          " — " +
          (card.dataset.year || "");
      }

      if (modalTitle && title)
        modalTitle.textContent = title.textContent.trim();

      if (modalDescription) {
        const longDescription = details ? $("p", details) : null;
        modalDescription.textContent = longDescription
          ? longDescription.textContent.trim()
          : description
            ? description.textContent.trim()
            : "";
      }

      if (modalImage && image) {
        modalImage.src = image.currentSrc || image.src;
        modalImage.alt = image.alt || "";
      }

      if (modalHighlights) {
        modalHighlights.innerHTML = "";
        highlightItems.forEach((item) => {
          const li = doc.createElement("li");
          li.textContent = item.textContent.trim();
          modalHighlights.appendChild(li);
        });
      }

      if (modalTech) {
        modalTech.innerHTML = "";
        techItems.forEach((item) => {
          const li = doc.createElement("li");
          li.textContent = item.textContent.trim();
          modalTech.appendChild(li);
        });
      }

      if (modalSource) {
        if (source && source.getAttribute("href")) {
          modalSource.href = source.getAttribute("href");
          modalSource.hidden = false;
        } else {
          modalSource.hidden = true;
        }
      }

      if (dialog.open) return;
      if (typeof dialog.showModal === "function") dialog.showModal();
      else dialog.setAttribute("open", "");

      doc.body.classList.add("modal-open");

      window.requestAnimationFrame(() => {
        const closeButton = $("[data-modal-close]", dialog);
        if (closeButton) closeButton.focus();
      });
    }

    openButtons.forEach((button) => {
      button.addEventListener("click", () =>
        open(button.closest("[data-project-card]")),
      );
    });

    closeButtons.forEach((button) => button.addEventListener("click", close));

    dialog.addEventListener("close", () => {
      doc.body.classList.remove("modal-open");
    });

    dialog.addEventListener("click", (event) => {
      if (event.target === dialog) close();
    });
  }

  /* ------------------------------------------------------------------------
     Contact form
     ------------------------------------------------------------------------ */
  function initContactForm() {
    const form = $("#contact-form");
    if (!form) return;

    const toast = $("[data-toast]");
    const successPanel = $("#form-success");
    const submit = $("[data-submit]", form);
    const submitLabel = $("[data-submit-label]", form);
    const counter = $("#message-count");
    const message = $("#message", form);
    const honeypot = $("#company", form);

    const fields = {
      name: {
        input: $("#name", form),
        error: $("#name-error"),
        validate(value) {
          if (!value.trim()) return "Please enter your name.";
          if (value.trim().length < 2)
            return "Your name needs at least 2 characters.";
          return "";
        },
      },
      email: {
        input: $("#email", form),
        error: $("#email-error"),
        validate(value) {
          if (!value.trim()) return "Please enter your email address.";
          if (!/^[^\s@]+@[^\s@]+\.[A-Za-z]{2,}$/.test(value.trim())) {
            return "Please enter a valid email address, like you@example.com.";
          }
          return "";
        },
      },
      message: {
        input: message,
        error: $("#message-error"),
        validate(value) {
          if (!value.trim()) return "Please include a short message.";
          if (value.trim().length < 10)
            return "Please add a little more detail (at least 10 characters).";
          return "";
        },
      },
    };

    let submitting = false;
    let toastTimer = null;

    function hideToast() {
      if (!toast) return;
      window.clearTimeout(toastTimer);
      toastTimer = null;
      toast.hidden = true;
    }

    if (toast) {
      const toastClose = $("[data-toast-close]", toast);
      if (toastClose) toastClose.addEventListener("click", hideToast);
    }

    function setError(field, messageText) {
      if (!field.input) return;
      const errorElement = field.error;

      if (errorElement) errorElement.textContent = messageText;
      field.input.setAttribute("aria-invalid", messageText ? "true" : "false");
    }

    function validateField(field) {
      if (!field.input) return "";
      const errorText = field.validate(field.input.value);
      setError(field, errorText);
      return errorText;
    }

    function clearAllErrors() {
      Object.keys(fields).forEach((key) => setError(fields[key], ""));
    }

    Object.keys(fields).forEach((key) => {
      const field = fields[key];
      if (!field.input) return;

      field.input.addEventListener("blur", () => validateField(field));

      field.input.addEventListener("input", () => {
        if (field.input.getAttribute("aria-invalid") === "true") {
          validateField(field);
        }
      });
    });

    if (message && counter) {
      const updateCounter = () => {
        const length = message.value.length;
        counter.textContent = length + " / 600";
      };

      message.addEventListener("input", updateCounter);
      updateCounter();
    }

    if (successPanel) {
      const dismiss = $("[data-success-close]", successPanel);
      if (dismiss) {
        dismiss.addEventListener("click", () => {
          successPanel.hidden = true;
        });
      }
    }

    function showSuccess() {
      if (successPanel) {
        successPanel.hidden = false;
        /* Keep keyboard focus near the confirmation instead of losing it
           when the submit button is disabled during the simulated request. */
        successPanel.focus({ preventScroll: true });
      }

      if (toast) {
        window.clearTimeout(toastTimer);
        toast.hidden = false;
        toastTimer = window.setTimeout(() => {
          if (!toast.contains(doc.activeElement)) toast.hidden = true;
        }, 6000);
      }
    }

    function setLoading(loading) {
      submitting = loading;
      if (!submit) return;

      submit.disabled = loading;
      submit.classList.toggle("is-loading", loading);
      submit.setAttribute("aria-busy", String(loading));

      if (submitLabel) {
        submitLabel.textContent = loading ? "Sending…" : "Send message";
      }
    }

    form.addEventListener("submit", (event) => {
      event.preventDefault();
      if (submitting) return;

      /* Honeypot: quietly ignore submissions from bots. */
      if (honeypot && honeypot.value.trim()) return;

      let firstInvalid = null;

      Object.keys(fields).forEach((key) => {
        const errorText = validateField(fields[key]);
        if (errorText && !firstInvalid) firstInvalid = fields[key].input;
      });

      if (firstInvalid) {
        firstInvalid.focus();
        firstInvalid.scrollIntoView({
          block: "center",
          behavior: reduceMotion() ? "auto" : "smooth",
        });
        return;
      }

      if (successPanel) successPanel.hidden = true;
      hideToast();
      setLoading(true);

      /* Simulated request. Replace this with a real endpoint when ready. */
      window.setTimeout(() => {
        form.reset();
        clearAllErrors();
        if (counter) counter.textContent = "0 / 600";
        setLoading(false);
        showSuccess();

        if (toast) {
          const toastText = $(".toast__text strong", toast);
          if (toastText) toastText.textContent = "Message sent";
        }
      }, 1100);
    });
  }

  /* ------------------------------------------------------------------------
     Footer year
     ------------------------------------------------------------------------ */
  function initYear() {
    const year = String(new Date().getFullYear());
    $$("[data-current-year]").forEach((element) => {
      element.textContent = year;
    });
  }

  /* ------------------------------------------------------------------------
     Boot
     ------------------------------------------------------------------------ */
  function init() {
    const modules = [
      initTheme,
      initScrollEffects,
      initMobileMenu,
      initReveals,
      initTypewriter,
      initProjectFilters,
      initProjectModal,
      initContactForm,
      initYear,
    ];

    modules.forEach((module) => {
      try {
        module();
      } catch (error) {
        /* One enhancement failing should never take down the whole page. */
        console.error("[portfolio]", module.name, error);
      }
    });
  }

  if (doc.readyState === "loading") {
    doc.addEventListener("DOMContentLoaded", init, { once: true });
  } else {
    init();
  }
})();
