// OM Diversos SV — interacciones suaves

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

  /* ---- Aparición suave de elementos ---- */
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const el = entry.target;
        el.classList.add("is-visible");
        revealObserver.unobserve(el);
        // Quita el retraso una vez visible para que los hover respondan al instante
        el.addEventListener("transitionend", () => (el.style.transitionDelay = ""), { once: true });
      }
    });
  }, { threshold: 0.15 });

  document.querySelectorAll(".reveal").forEach((el) => {
    // Pequeño escalonado entre elementos hermanos
    const siblings = [...el.parentElement.children].filter((c) => c.classList.contains("reveal"));
    el.style.transitionDelay = `${siblings.indexOf(el) * 90}ms`;
    revealObserver.observe(el);
  });

  /* ---- Formulario de contacto ---- */
  const form = document.getElementById("contactForm");
  const status = document.getElementById("formStatus");

  const messages = {
    nombre: "Escribe tu nombre completo.",
    correo: "Escribe un correo electrónico válido.",
    mensaje: "Escribe tu mensaje.",
  };

  const validateField = (input) => {
    const field = input.closest(".field");
    const value = input.value.trim();
    const ok = value !== "" && (input.type !== "email" || input.checkValidity());
    field.classList.toggle("is-invalid", !ok);
    // El texto se queda mientras se desvanece, para que no "salte"
    if (!ok) field.querySelector(".field__error").textContent = messages[input.name];
    return ok;
  };

  const showStatus = (text) => {
    status.classList.remove("is-shown");
    requestAnimationFrame(() => {
      status.textContent = text;
      status.classList.add("is-shown");
    });
  };

  form.querySelectorAll("input, textarea").forEach((input) => {
    input.addEventListener("blur", () => input.value && validateField(input));
    input.addEventListener("input", () => {
      if (input.closest(".field").classList.contains("is-invalid")) validateField(input);
    });
  });

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const inputs = [...form.querySelectorAll("input, textarea")];
    const valid = inputs.map(validateField).every(Boolean);
    if (!valid) {
      inputs.find((i) => i.closest(".field").classList.contains("is-invalid")).focus();
      return;
    }

    const endpoint = form.dataset.endpoint;
    const button = form.querySelector("button[type=submit]");

    if (!endpoint) {
      // Aún no hay servicio de envío configurado (ver comentario en Index.html)
      console.warn("Formulario: falta configurar data-endpoint para enviar los mensajes.");
      showStatus("El formulario aún no está conectado a un correo. Pronto estará disponible.");
      return;
    }

    button.disabled = true;
    try {
      const res = await fetch(endpoint, {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" },
      });
      if (!res.ok) throw new Error(res.statusText);
      showStatus("Gracias por escribirnos. Te contactaremos pronto.");
      form.reset();
    } catch {
      showStatus("No pudimos enviar tu mensaje. Inténtalo de nuevo en unos minutos.");
    } finally {
      button.disabled = false;
    }
  });

  /* ---- Año en el footer ---- */
  document.getElementById("year").textContent = new Date().getFullYear();
})();
