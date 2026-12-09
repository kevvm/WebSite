// OM Diversos SV — navbar y menú (lo demás lo maneja AngularJS en js/app.js)

(() => {
  const nav = document.getElementById("nav");
  const toggle = document.getElementById("navToggle");
  const links = document.querySelectorAll(".nav__links a");

  /* ---- Navbar: fondo al hacer scroll + ocultar/mostrar suave ---- */
  let lastY = window.scrollY;
  let ticking = false;

  const onScroll = () => {
    const y = window.scrollY;

    nav.classList.toggle("is-scrolled", y > 20);

    // Solo se oculta si se baja con cierta intención y el menú móvil está cerrado
    const delta = y - lastY;
    if (Math.abs(delta) > 6 && !nav.classList.contains("is-open")) {
      nav.classList.toggle("is-hidden", delta > 0 && y > 200);
    }

    lastY = y;
    ticking = false;
  };

  window.addEventListener("scroll", () => {
    if (!ticking) {
      requestAnimationFrame(onScroll);
      ticking = true;
    }
  }, { passive: true });

  onScroll();

  /* ---- Menú móvil ---- */
  const setOpen = (open) => {
    nav.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Cerrar menú" : "Abrir menú");
  };

  toggle.addEventListener("click", () => setOpen(!nav.classList.contains("is-open")));
  links.forEach((a) => a.addEventListener("click", () => setOpen(false)));

  /* ---- Enlace activo según la sección visible ---- */
  const sections = [...links].map((a) => document.querySelector(a.getAttribute("href")));

  const activeObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      links.forEach((a) =>
        a.classList.toggle("is-active", a.getAttribute("href") === `#${entry.target.id}`)
      );
    });
  }, { rootMargin: "-45% 0px -50% 0px" });

  sections.forEach((s) => s && activeObserver.observe(s));

  /* ---- Respaldo: si AngularJS no carga (sin internet, CDN caído),
          muestra el contenido igual para que nada quede oculto ---- */
  window.addEventListener("load", () => {
    if (!window.angular) {
      document.querySelectorAll(".reveal").forEach((el) => el.classList.add("is-visible"));
    }
  });
})();
