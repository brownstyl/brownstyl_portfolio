// ---------- Theme (dark / light) ----------
const root = document.documentElement;
const themeToggle = document.querySelector(".theme-toggle");
const themeMeta = document.querySelector('meta[name="theme-color"]');
const THEME_KEY = "theme";
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function applyTheme(theme, persist) {
    root.setAttribute("data-theme", theme);

    if (themeMeta) {
        themeMeta.setAttribute("content", theme === "light" ? "#f6f9f8" : "#101316");
    }

    if (themeToggle) {
        themeToggle.setAttribute(
            "aria-label",
            theme === "light" ? "Switch to dark theme" : "Switch to light theme"
        );
        themeToggle.setAttribute("aria-pressed", String(theme === "light"));
    }

    if (persist) {
        try {
            localStorage.setItem(THEME_KEY, theme);
        } catch (error) {
            /* localStorage may be unavailable */
        }
    }
}

if (themeToggle) {
    applyTheme(root.getAttribute("data-theme") || "dark", false);

    themeToggle.addEventListener("click", () => {
        const next = root.getAttribute("data-theme") === "light" ? "dark" : "light";
        applyTheme(next, true);
    });

    // Follow the system setting only while the visitor has not chosen a theme.
    const systemTheme = window.matchMedia("(prefers-color-scheme: light)");
    const onSystemChange = (event) => {
        let saved = null;
        try {
            saved = localStorage.getItem(THEME_KEY);
        } catch (error) {
            /* localStorage may be unavailable */
        }
        if (!saved) applyTheme(event.matches ? "light" : "dark", false);
    };

    if (typeof systemTheme.addEventListener === "function") {
        systemTheme.addEventListener("change", onSystemChange);
    }
}

// Mobile navigation toggle
const navToggle = document.querySelector(".nav-toggle");
const nav = document.querySelector("#primary-nav");

function closeNav() {
    if (!nav || !navToggle) return;
    nav.classList.remove("open");
    navToggle.setAttribute("aria-expanded", "false");
}

if (navToggle && nav) {
    navToggle.addEventListener("click", () => {
        const isOpen = nav.classList.toggle("open");
        navToggle.setAttribute("aria-expanded", String(isOpen));
    });

    nav.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", closeNav);
    });

    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape") closeNav();
    });
}

// Highlight the nav link for the section currently in view
const navLinks = nav ? [...nav.querySelectorAll('a[href^="#"]')] : [];
const sections = navLinks
    .map((link) => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);

if ("IntersectionObserver" in window && sections.length > 0) {
    const setActiveLink = (id) => {
        navLinks.forEach((link) => {
            const isActive = link.getAttribute("href") === `#${id}`;
            link.classList.toggle("active", isActive);

            if (isActive) {
                link.setAttribute("aria-current", "location");
            } else {
                link.removeAttribute("aria-current");
            }
        });
    };

    const spy = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) setActiveLink(entry.target.id);
            });
        },
        { rootMargin: "-45% 0px -50% 0px", threshold: 0 }
    );

    sections.forEach((section) => spy.observe(section));
}

// ---------- Scroll progress + back to top ----------
const progressBar = document.querySelector(".scroll-progress span");
const toTop = document.querySelector(".to-top");
let scrollTicking = false;

function updateScrollUi() {
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const scrollable = document.documentElement.scrollHeight - window.innerHeight;
    const progress = scrollable > 0 ? Math.min(scrollTop / scrollable, 1) : 0;

    if (progressBar) progressBar.style.transform = `scaleX(${progress})`;
    if (toTop) toTop.classList.toggle("visible", scrollTop > 600);

    scrollTicking = false;
}

function onScroll() {
    if (scrollTicking) return;
    scrollTicking = true;
    window.requestAnimationFrame(updateScrollUi);
}

window.addEventListener("scroll", onScroll, { passive: true });
window.addEventListener("resize", onScroll);
updateScrollUi();

if (toTop) {
    toTop.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: prefersReducedMotion ? "auto" : "smooth" });
    });
}

// ---------- Scroll reveal ----------
const revealSections = [...document.querySelectorAll("main > section")].filter(
    (section) => section.id !== "home"
);

if (!prefersReducedMotion && "IntersectionObserver" in window) {
    revealSections.forEach((section) => section.classList.add("reveal"));

    const revealObserver = new IntersectionObserver(
        (entries, observer) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("is-visible");
                    observer.unobserve(entry.target);
                }
            });
        },
        { threshold: 0.05, rootMargin: "0px 0px -40px 0px" }
    );

    revealSections.forEach((section) => revealObserver.observe(section));
}
