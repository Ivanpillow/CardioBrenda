(function () {
  const setInert = (element, isInert) => {
    if (!element || !("inert" in element)) return;
    element.inert = isInert;
  };

  const cleanCurrentUrl = () => {
    if (!window.history?.replaceState) return;

    const { pathname, search, hash } = window.location;
    let cleanPath = pathname;

    if (cleanPath.endsWith("/index.html")) {
      cleanPath = cleanPath.slice(0, -"index.html".length);
    } else if (cleanPath.endsWith(".html")) {
      cleanPath = cleanPath.slice(0, -".html".length);
    }

    if (cleanPath === pathname) return;
    window.history.replaceState(null, document.title, `${cleanPath}${search}${hash}`);
  };

  const closeMenu = () => {
    const menuButton = document.querySelector("[data-menu-button]");
    const nav = document.querySelector("[data-nav]");
    closeServicesMenu();
    if (!menuButton || !nav) return;
    menuButton.setAttribute("aria-expanded", "false");
    nav.classList.remove("is-open");
    document.body.classList.remove("menu-open");
  };

  const setServicesMenuState = (isOpen) => {
    const servicesTrigger = document.querySelector("[data-services-trigger]");
    const servicesHost = document.querySelector(".nav__service");
    const servicesMenu = document.querySelector("[data-services-menu]");

    servicesHost?.classList.toggle("is-open", isOpen);
    servicesTrigger?.setAttribute("aria-expanded", String(isOpen));
    servicesMenu?.setAttribute("aria-hidden", String(!isOpen));
    setInert(servicesMenu, !isOpen);
  };

  const closeServicesMenu = () => {
    setServicesMenuState(false);
  };

  let emailReturnFocus = null;

  const isEmailPopoverOpen = () =>
    document.querySelector("[data-email-popover]")?.classList.contains("is-open") ?? false;

  const closeEmailPopover = ({ restoreFocus = false } = {}) => {
    const emailPopover = document.querySelector("[data-email-popover]");
    if (!emailPopover || !emailPopover.classList.contains("is-open")) return;
    emailPopover.classList.remove("is-open");
    setTimeout(() => {
      if (!emailPopover.classList.contains("is-open")) {
        emailPopover.hidden = true;
      }
    }, 160);
    if (restoreFocus) emailReturnFocus?.focus({ preventScroll: true });
    emailReturnFocus = null;
  };

  const openEmailPopover = (trigger) => {
    const emailPopover = document.querySelector("[data-email-popover]");
    if (!emailPopover) return;

    const rect = trigger.getBoundingClientRect();
    const popoverWidth = Math.min(340, window.innerWidth - 28);
    const left = Math.min(
      Math.max(14, rect.left + rect.width / 2 - popoverWidth / 2),
      window.innerWidth - popoverWidth - 14
    );
    const top = Math.min(rect.bottom + 10, window.innerHeight - 260);
    emailReturnFocus = trigger;

    emailPopover.style.width = `${popoverWidth}px`;
    emailPopover.style.left = `${left}px`;
    emailPopover.style.top = `${Math.max(14, top)}px`;
    emailPopover.style.transformOrigin = `${rect.left + rect.width / 2 - left}px 0`;
    emailPopover.hidden = false;

    requestAnimationFrame(() => {
      emailPopover.classList.add("is-open");
      emailPopover.querySelector("a")?.focus({ preventScroll: true });
    });
  };

  let contactReturnFocus = null;

  const isContactPanelOpen = () =>
    document.querySelector("[data-contact-panel]")?.classList.contains("is-open") ?? false;

  const setContactPanel = (isOpen, trigger) => {
    const panel = document.querySelector("[data-contact-panel]");
    const backdrop = document.querySelector("[data-contact-backdrop]");
    const toggles = document.querySelectorAll("[data-contact-toggle]");
    if (!panel || isOpen === panel.classList.contains("is-open")) return;

    panel.classList.toggle("is-open", isOpen);
    backdrop?.classList.toggle("is-open", isOpen);
    backdrop?.setAttribute("aria-hidden", String(!isOpen));
    panel.setAttribute("aria-hidden", String(!isOpen));
    setInert(panel, !isOpen);
    toggles.forEach((toggle) => toggle.setAttribute("aria-expanded", String(isOpen)));

    if (isOpen) {
      // El foco entra al panel para que teclado y lector de pantalla lleguen al contenido
      contactReturnFocus = trigger || document.activeElement;
      panel.focus({ preventScroll: true });
    } else {
      closeEmailPopover();
      contactReturnFocus?.focus?.({ preventScroll: true });
      contactReturnFocus = null;
    }
  };

  const toggleContactPanel = (trigger) => {
    setContactPanel(!isContactPanelOpen(), trigger);
  };

  const copyText = async (text) => {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Respaldo para navegadores sin API de portapapeles
      const field = document.createElement("textarea");
      field.value = text;
      field.setAttribute("readonly", "");
      field.style.cssText = "position:fixed;opacity:0;pointer-events:none";
      document.body.appendChild(field);
      field.select();
      const ok = document.execCommand("copy");
      field.remove();
      return ok;
    }
  };

  const initCopyButtons = () => {
    const status = document.querySelector("[data-copy-status]");
    document.querySelectorAll("[data-copy]").forEach((button) => {
      let timer;
      button.addEventListener("click", async () => {
        const ok = await copyText(button.dataset.copy);
        if (!ok) return;
        button.classList.add("is-copied");
        if (status) status.textContent = "Copiado al portapapeles";
        clearTimeout(timer);
        timer = setTimeout(() => {
          button.classList.remove("is-copied");
          if (status) status.textContent = "";
        }, 1600);
      });
    });
  };

  const initHeroVideo = () => {
    const video = document.querySelector("[data-hero-video]");
    const toggle = document.querySelector("[data-hero-audio-toggle]");
    if (!video) return;

    // Fundido de entrada cuando ya hay cuadros listos (evita el "salto" del video)
    const markReady = () => video.classList.add("is-ready");
    if (video.readyState >= 2) {
      markReady();
    } else {
      video.addEventListener("loadeddata", markReady, { once: true });
      video.addEventListener("playing", markReady, { once: true });
    }

    toggle?.addEventListener("click", () => {
      const shouldUnmute = video.muted;
      video.muted = !shouldUnmute;
      toggle.classList.toggle("is-muted", video.muted);
      toggle.setAttribute("aria-pressed", String(shouldUnmute));
      toggle.setAttribute(
        "aria-label",
        shouldUnmute ? "Silenciar video" : "Activar audio del video"
      );
      video.play?.().catch(() => {});
    });
  };

  // Sombra en el header en cuanto la página deja de estar arriba (sin listener de scroll)
  const initHeaderState = () => {
    const shell = document.querySelector(".site-shell");
    const sentinel = document.querySelector("[data-scroll-sentinel]");
    if (!shell || !sentinel || !("IntersectionObserver" in window)) return;

    new IntersectionObserver(([entry]) => {
      shell.classList.toggle("is-scrolled", !entry.isIntersecting);
    }).observe(sentinel);
  };

  // Los botones flotantes solo aparecen cuando los CTA principales salieron de pantalla
  const initFloatingActions = () => {
    const floating = document.querySelector("[data-floating-actions]");
    const primary = document.querySelector("[data-primary-cta]");
    if (!floating || !primary || !("IntersectionObserver" in window)) return;

    floating.classList.add("is-hidden");
    setInert(floating, true);

    new IntersectionObserver(
      ([entry]) => {
        const hide = entry.isIntersecting;
        floating.classList.toggle("is-hidden", hide);
        setInert(floating, hide);
      },
      { rootMargin: "0px 0px -10% 0px" }
    ).observe(primary);
  };

  /*
   * Revelado al hacer scroll:
   * - una sola vez por elemento (se deja de observar al aparecer)
   * - escalonado solo entre los elementos que entran juntos en el mismo lote
   * - intervalos decrecientes (no uniformes) y tope total corto
   */
  const STAGGER_STEPS = [0, 70, 125, 165, 195, 215];

  const initReveal = () => {
    const revealItems = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) {
      revealItems.forEach((item) => item.classList.add("is-visible"));
      return;
    }

    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        const entering = entries
          .filter((entry) => entry.isIntersecting)
          .map((entry) => entry.target)
          .sort((a, b) =>
            a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1
          );

        entering.forEach((item, index) => {
          const delay = STAGGER_STEPS[Math.min(index, STAGGER_STEPS.length - 1)];
          item.style.setProperty("--reveal-delay", `${delay}ms`);
          item.classList.add("is-visible");
          observer.unobserve(item);
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" }
    );

    revealItems.forEach((item) => revealObserver.observe(item));
  };

  const markCurrentPage = () => {
    const serviceId = document.body.dataset.serviceId;
    if (!serviceId) return;
    document
      .querySelectorAll(`.service-menu a[data-service-id="${serviceId}"]`)
      .forEach((link) => link.setAttribute("aria-current", "page"));
  };

  window.CardioInteractions = {
    init() {
      const menuButton = document.querySelector("[data-menu-button]");
      const nav = document.querySelector("[data-nav]");
      const servicesTrigger = document.querySelector("[data-services-trigger]");
      const servicesHost = document.querySelector(".nav__service");
      const contactPanel = document.querySelector("[data-contact-panel]");
      const servicesMenu = document.querySelector("[data-services-menu]");

      setInert(contactPanel, true);
      setInert(servicesMenu, true);
      cleanCurrentUrl();
      initHeroVideo();
      initHeaderState();
      initFloatingActions();
      markCurrentPage();

      menuButton?.addEventListener("click", () => {
        const isOpen = menuButton.getAttribute("aria-expanded") === "true";
        menuButton.setAttribute("aria-expanded", String(!isOpen));
        nav?.classList.toggle("is-open", !isOpen);
        document.body.classList.toggle("menu-open", !isOpen);
      });

      nav?.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => {
          closeServicesMenu();
          closeMenu();
        });
      });

      servicesTrigger?.addEventListener("click", (event) => {
        event.preventDefault();
        event.stopPropagation();
        setServicesMenuState(!servicesHost?.classList.contains("is-open"));
      });

      document.querySelectorAll("[data-contact-toggle]").forEach((toggle) => {
        toggle.addEventListener("click", () => {
          closeMenu();
          toggleContactPanel(toggle);
        });
      });

      document
        .querySelector("[data-contact-close]")
        ?.addEventListener("click", () => setContactPanel(false));

      document
        .querySelector("[data-contact-backdrop]")
        ?.addEventListener("click", () => setContactPanel(false));

      document.querySelectorAll("[data-email-trigger]").forEach((trigger) => {
        trigger.addEventListener("click", (event) => {
          event.preventDefault();
          openEmailPopover(trigger);
        });
      });

      document
        .querySelector("[data-email-close]")
        ?.addEventListener("click", () => closeEmailPopover({ restoreFocus: true }));

      document.addEventListener("click", (event) => {
        const target = event.target;
        if (!(target instanceof Element)) return;

        if (!target.closest(".nav__service")) {
          closeServicesMenu();
        }

        // Móvil: tocar fuera del menú desplegable lo cierra
        if (
          menuButton?.getAttribute("aria-expanded") === "true" &&
          !target.closest("[data-nav]") &&
          !target.closest("[data-menu-button]")
        ) {
          closeMenu();
        }

        const emailPopover = document.querySelector("[data-email-popover]");
        if (
          emailPopover &&
          !emailPopover.hidden &&
          emailPopover.classList.contains("is-open") &&
          !target.closest("[data-email-popover]") &&
          !target.closest("[data-email-trigger]")
        ) {
          closeEmailPopover();
        }
      });

      // Escape cierra solo la capa superior (popover > panel > menús)
      document.addEventListener("keydown", (event) => {
        if (event.key !== "Escape") return;

        if (isEmailPopoverOpen()) {
          closeEmailPopover({ restoreFocus: true });
          return;
        }

        if (isContactPanelOpen()) {
          setContactPanel(false);
          return;
        }

        const menuWasOpen = menuButton?.getAttribute("aria-expanded") === "true";
        closeMenu();
        closeServicesMenu();
        if (menuWasOpen) menuButton.focus({ preventScroll: true });
      });

      initCopyButtons();
      initReveal();
    }
  };
})();
