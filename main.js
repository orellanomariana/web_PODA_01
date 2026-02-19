// main.js (optimized)

/* ---------------------------------------------
   Boot
--------------------------------------------- */
const prefersReducedMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches ?? false;

// Icons
if (window.lucide) lucide.createIcons();

// Always start at top on reload (disable scroll restoration)
if ("scrollRestoration" in history) {
    history.scrollRestoration = "manual";
}
window.addEventListener("load", () => {
    window.scrollTo(0, 0);
});

// Year
const yearEl = document.getElementById("year");
if (yearEl) yearEl.textContent = String(new Date().getFullYear());

/* ---------------------------------------------
   Mobile nav
--------------------------------------------- */
const nav = document.getElementById("nav");
const burger = document.getElementById("burger");
const navLinks = document.getElementById("navLinks");

function setExpanded(isOpen) {
    burger?.setAttribute("aria-expanded", String(isOpen));
}

function openMenu() {
    if (!nav) return;
    nav.classList.add("open");
    setExpanded(true);
}

function closeMenu({ focusBurger = false } = {}) {
    if (!nav) return;
    nav.classList.remove("open");
    setExpanded(false);
    if (focusBurger) burger?.focus();
}

burger?.addEventListener("click", () => {
    if (!nav) return;
    const isOpen = nav.classList.toggle("open");
    setExpanded(isOpen);
});

navLinks?.querySelectorAll("a").forEach((a) => {
    a.addEventListener("click", () => closeMenu());
});

document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeMenu({ focusBurger: true });
});

document.addEventListener("click", (e) => {
    if (!nav || !nav.classList.contains("open")) return;
    if (!nav.contains(e.target)) closeMenu();
});

/* ---------------------------------------------
   Smooth anchor scroll (supports reduced motion)
--------------------------------------------- */
document.querySelectorAll('a[href^="#"]').forEach((a) => {
    a.addEventListener("click", (e) => {
        const href = a.getAttribute("href");
        if (!href || href === "#") return;

        const target = document.querySelector(href);
        if (!target) return;

        e.preventDefault();
        closeMenu();

        target.scrollIntoView({
            behavior: prefersReducedMotion ? "auto" : "smooth",
            block: "start",
        });
    });
});

/* ---------------------------------------------
   Show nav after leaving intro (scroll optimized)
--------------------------------------------- */
const intro = document.getElementById("intro");
if (intro && nav) {
    nav.style.opacity = "0";
    nav.style.transition = "opacity .4s ease";

    let ticking = false;
    const onScroll = () => {
        if (ticking) return;
        ticking = true;

        window.requestAnimationFrame(() => {
            const rect = intro.getBoundingClientRect();
            nav.style.opacity = rect.bottom <= 0 ? "1" : "0";
            ticking = false;
        });
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll(); // set initial state
}

/* ---------------------------------------------
   Form -> mailto (simple)
--------------------------------------------- */
const form = document.getElementById("contactForm");
const note = document.getElementById("formNote");

form?.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = document.getElementById("name")?.value.trim();
    const email = document.getElementById("email")?.value.trim();
    const msg = document.getElementById("msg")?.value.trim();

    if (!name || !email || !msg) return;

    const to = "podacomunicacion@gmail.com";
    const subject = encodeURIComponent("Contacto — PODA Comunicación");
    const body = encodeURIComponent(`Nombre: ${name}\nEmail: ${email}\n\nMensaje:\n${msg}\n`);

    window.location.href = `mailto:${to}?subject=${subject}&body=${body}`;

    if (note) note.textContent = "Listo. Se abrió tu email para enviar el mensaje…";
    form.reset();

    window.setTimeout(() => {
        if (note) note.textContent = "";
    }, 4500);
});