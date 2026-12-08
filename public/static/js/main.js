(() => {
    const header = document.querySelector("#site-header");
    const menuToggle = document.querySelector("#menu-toggle");
    const navLinks = document.querySelector("#nav-links");
    const yearElement = document.querySelector("#current-year");
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // Mobile navigation
    const closeMenu = () => {
        if (!menuToggle || !navLinks) return;
        menuToggle.setAttribute("aria-expanded", "false");
        navLinks.classList.add("hidden");
        navLinks.classList.remove("flex");
    };

    if (menuToggle && navLinks) {
        menuToggle.addEventListener("click", () => {
            const open = menuToggle.getAttribute("aria-expanded") === "true";
            menuToggle.setAttribute("aria-expanded", String(!open));
            navLinks.classList.toggle("hidden", open);
            navLinks.classList.toggle("flex", !open);
        });

        navLinks.querySelectorAll("a").forEach((link) => {
            link.addEventListener("click", closeMenu);
        });

        document.addEventListener("keydown", (event) => {
            if (event.key === "Escape") closeMenu();
        });
    }

    if (yearElement) yearElement.textContent = new Date().getFullYear();

    // Hide on downward scroll, reveal on upward scroll.
    let previousY = window.scrollY;
    let ticking = false;
    const updateHeader = () => {
        const currentY = window.scrollY;
        const delta = currentY - previousY;
        const menuIsOpen = menuToggle?.getAttribute("aria-expanded") === "true";

        if (header) {
            if (currentY <= 24 || menuIsOpen) {
                header.classList.remove("site-header--hidden");
            } else if (delta > 5 && currentY > 120) {
                header.classList.add("site-header--hidden");
            } else if (delta < -5) {
                header.classList.remove("site-header--hidden");
            }
            header.classList.toggle("site-header--scrolled", currentY > 12);
        }

        previousY = Math.max(0, currentY);
        ticking = false;
    };

    window.addEventListener("scroll", () => {
        if (!ticking) {
            window.requestAnimationFrame(updateHeader);
            ticking = true;
        }
    }, { passive: true });

    // Reveal content when it enters the viewport.
    const revealElements = document.querySelectorAll(".reveal");
    if (reduceMotion || !("IntersectionObserver" in window)) {
        revealElements.forEach((element) => element.classList.add("is-visible"));
    } else {
        const revealObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("is-visible");
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.12, rootMargin: "0px 0px -35px 0px" });
        revealElements.forEach((element) => revealObserver.observe(element));
    }

    // Highlight the navigation item for the section currently in view.
    const sections = document.querySelectorAll("main section[id]");
    const sectionObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const activeId = `#${entry.target.id}`;
            navLinks?.querySelectorAll('a[href^="#"]').forEach((link) => {
                const active = link.getAttribute("href") === activeId;
                link.classList.toggle("nav-link--active", active);
                if (active) link.setAttribute("aria-current", "location");
                else link.removeAttribute("aria-current");
            });
        });
    }, { rootMargin: "-35% 0px -55% 0px" });
    sections.forEach((section) => sectionObserver.observe(section));
})();
