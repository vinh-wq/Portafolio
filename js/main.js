(() => {
  /* ---------- Textos en español e inglés ----------
     Cada clave corresponde a un data-i18n (texto), data-i18n-alt (alt de imagen)
     o data-i18n-aria (aria-label) del HTML. Para cambiar un texto, cámbialo aquí
     en los dos idiomas. */
  const T = {
    es: {
      title: "Brandon · Diseño y desarrollo web",
      description: "Portafolio de Brandon, desarrollador web. Proyectos, tecnologías y contacto.",
      skip: "Saltar al contenido",
      navLabel: "Principal",
      navHome: "Inicio", navProjects: "Proyectos", navAbout: "Sobre mí", navContact: "Contacto",
      menu: "Menú", close: "Cerrar",
      available: "Disponible para proyectos",
      heroHello: "Hola, soy Brandon.",
      heroRole: "Diseño y desarrollo experiencias web.",
      heroText: "Me gusta construir páginas web que sean funcionales, visualmente atractivas y fáciles de utilizar. Actualmente estoy aprendiendo, experimentando y desarrollando nuevos proyectos.",
      ctaProjects: "Ver proyectos", ctaContact: "Contactarme",
      projectsNote: "Una selección de lo que he construido. Cada uno es un paso en mi aprendizaje.",
      techUsed: "Tecnologías utilizadas", viewProject: "Ver proyecto",
      p1Title: "Restaurante «Marea Bistro»",
      p1Text: "Sitio para un bistró mediterráneo de mariscos: historia, carta, galería y un formulario de reservas que arma el mensaje y lo envía por WhatsApp.",
      p1Alt: "Página de inicio de Marea Bistro",
      p2Title: "Tienda de ropa «Asfalto»",
      p2Text: "Tienda de streetwear con catálogo, búsqueda, lookbook con puntos de compra, bolsa de compras y un checkout de demostración.",
      p2Alt: "Página de inicio de la tienda Asfalto",
      p3Title: "«Tramo», renta de vehículos",
      p3Text: "Renta de autos en Dallas con cotizador por fechas, disponibilidad en vivo, precio con extras e impuestos, y versión en inglés.",
      p3Alt: "Página de inicio de Tramo, renta de vehículos",
      aboutLead: "Soy una persona curiosa, autodidacta y apasionada por aprender cosas nuevas. Me interesa el desarrollo web, el diseño de interfaces y la tecnología.",
      aboutText: "Disfruto experimentar, resolver problemas y convertir ideas en proyectos funcionales. Mi objetivo es seguir mejorando mis habilidades y construir experiencias digitales cada vez mejores.",
      techTitle: "Tecnologías",
      skHtml: "Estructura y semántica", skCss: "Maquetación y estilos", skJs: "Interacción en el navegador",
      skResp: "Adaptar páginas a cualquier pantalla", skGitName: "Git y GitHub", skGit: "Control de versiones",
      contactLead: "¿Tienes una idea o un proyecto en mente? Hablemos.",
      email: "Correo electrónico",
      footer: "Diseñado y desarrollado por Brandon."
    },
    en: {
      title: "Brandon · Web design and development",
      description: "Portfolio of Brandon, web developer. Projects, technologies and contact.",
      skip: "Skip to content",
      navLabel: "Main",
      navHome: "Home", navProjects: "Projects", navAbout: "About", navContact: "Contact",
      menu: "Menu", close: "Close",
      available: "Available for projects",
      heroHello: "Hi, I'm Brandon.",
      heroRole: "I design and build web experiences.",
      heroText: "I like building websites that are functional, visually appealing and easy to use. Right now I'm learning, experimenting and building new projects.",
      ctaProjects: "See projects", ctaContact: "Contact me",
      projectsNote: "A selection of what I've built. Each one is a step in my learning.",
      techUsed: "Technologies used", viewProject: "View project",
      p1Title: "“Marea Bistro” restaurant",
      p1Text: "Website for a Mediterranean seafood bistro: story, menu, gallery and a booking form that builds the message and sends it through WhatsApp.",
      p1Alt: "Marea Bistro home page",
      p2Title: "“Asfalto” clothing store",
      p2Text: "Streetwear store with a catalog, search, a shoppable lookbook, a shopping bag and a demo checkout.",
      p2Alt: "Asfalto store home page",
      p3Title: "“Tramo” car rental",
      p3Text: "Car rental site for Dallas with a date-based quote, live availability, pricing with extras and taxes, and an English version.",
      p3Alt: "Tramo car rental home page",
      aboutLead: "I'm curious, self-taught and passionate about learning new things. I'm interested in web development, interface design and technology.",
      aboutText: "I enjoy experimenting, solving problems and turning ideas into working projects. My goal is to keep improving my skills and build better and better digital experiences.",
      techTitle: "Technologies",
      skHtml: "Structure and semantics", skCss: "Layout and styling", skJs: "Browser interaction",
      skResp: "Adapting pages to any screen", skGitName: "Git and GitHub", skGit: "Version control",
      contactLead: "Have an idea or a project in mind? Let's talk.",
      email: "Email",
      footer: "Designed and built by Brandon."
    }
  };

  const root = document.documentElement;
  const toggle = document.querySelector(".nav-toggle");
  const menu = document.getElementById("menu");
  let lang = root.lang === "en" ? "en" : "es";

  // ---------- Idioma ----------
  const applyLang = (l) => {
    lang = l;
    const t = T[l];
    root.lang = l;
    document.title = t.title;
    const meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute("content", t.description);
    document.querySelectorAll("[data-i18n]").forEach((el) => { const v = t[el.dataset.i18n]; if (v) el.textContent = v; });
    document.querySelectorAll("[data-i18n-alt]").forEach((el) => { const v = t[el.dataset.i18nAlt]; if (v) el.alt = v; });
    document.querySelectorAll("[data-i18n-aria]").forEach((el) => { const v = t[el.dataset.i18nAria]; if (v) el.setAttribute("aria-label", v); });
    document.querySelectorAll("[data-lang]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.lang === l)));
    toggle.textContent = toggle.getAttribute("aria-expanded") === "true" ? t.close : t.menu;
    root.classList.remove("i18n-wait");
  };
  const setLang = (l) => {
    if (l === lang) return;
    try { localStorage.setItem("portafolio:lang", l); } catch (e) { /* sin almacenamiento */ }
    try {
      const url = new URL(location.href);
      url.searchParams.set("lang", l);
      history.replaceState(null, "", url);
    } catch (e) { /* p. ej. abierto como archivo local */ }
    applyLang(l);
  };
  document.querySelectorAll("[data-lang]").forEach((b) => b.addEventListener("click", () => setLang(b.dataset.lang)));
  applyLang(lang);

  // Año actual en el footer
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  // Menú móvil
  const setMenu = (open) => {
    toggle.setAttribute("aria-expanded", String(open));
    toggle.textContent = open ? T[lang].close : T[lang].menu;
    menu.classList.toggle("is-open", open);
  };
  toggle.addEventListener("click", () => setMenu(toggle.getAttribute("aria-expanded") !== "true"));
  menu.addEventListener("click", (e) => { if (e.target.closest("a")) setMenu(false); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") setMenu(false); });

  // Enlaces de ejemplo (href="#"): evitan saltar al inicio hasta que pongas la URL real
  document.querySelectorAll('.project__links a[href="#"]').forEach((link) => {
    link.addEventListener("click", (e) => e.preventDefault());
  });

  // Marca la sección visible en la navegación
  const links = [...document.querySelectorAll(".site-nav a")];
  const sections = links.map((a) => document.querySelector(a.getAttribute("href"))).filter(Boolean);
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        links.forEach((a) => a.setAttribute("aria-current", String(a.hash === "#" + entry.target.id)));
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    sections.forEach((s) => observer.observe(s));
  }
})();
