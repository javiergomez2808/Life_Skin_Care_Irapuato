// Página de Productos en el idioma elegido en el sitio (español o inglés), como las demás páginas: el selector de
// arriba y la preferencia guardada en este dispositivo («siteLanguage», la misma del inicio).
(function () {
  var WHATSAPP = "https://wa.me/524621059586?text=";
  var TEXTOS = {
    es: {
      lang: "es",
      title: "Nuestros Productos | Life Skin Care Irapuato",
      description:
        "Productos profesionales para el cuidado de la piel utilizados y recomendados en Life Skin Care Irapuato. Fórmulas respetuosas con tu piel. Pregunta por disponibilidad.",
      navServicios: "Servicios",
      navAcerca: "Acerca de Nosotros",
      navCursos: "Cursos",
      reserva: "Reserva",
      idioma: "Selector de idioma",
      titulo: "Nuestros Productos",
      subtitulo: "Productos profesionales para el cuidado de tu piel, seleccionados por nuestras especialistas.",
      imagen: "Productos de cuidado de la piel de Life Skin Care Irapuato",
      texto:
        "En Life Skin Care utilizamos y ofrecemos productos con fórmulas respetuosas con la piel, libres de irritantes agresivos siempre que sea posible.",
      pregunta: "Pregunta por disponibilidad, precios y recomendaciones personalizadas para tu tipo de piel.",
      whatsapp: "Pregunta por WhatsApp",
      mensaje: "Hola, me gustaría información sobre sus productos",
      derechos: "Todos los derechos reservados.",
      servicios: "Servicios",
      reservaPie: "Reserva",
      aviso: "Aviso de privacidad"
    },
    en: {
      lang: "en",
      title: "Our Products | Life Skin Care Irapuato",
      description:
        "Professional skin care products used and recommended at Life Skin Care Irapuato. Skin-friendly formulas. Ask about availability.",
      navServicios: "Services",
      navAcerca: "About Us",
      navCursos: "Courses",
      reserva: "Book",
      idioma: "Language selector",
      titulo: "Our Products",
      subtitulo: "Professional products to care for your skin, selected by our specialists.",
      imagen: "Skin care products at Life Skin Care Irapuato",
      texto:
        "At Life Skin Care we use and offer products with skin-friendly formulas, free of harsh irritants whenever possible.",
      pregunta: "Ask about availability, prices and personalized recommendations for your skin type.",
      whatsapp: "Ask on WhatsApp",
      mensaje: "Hi, I would like information about your products",
      derechos: "All rights reserved.",
      servicios: "Services",
      reservaPie: "Book",
      aviso: "Privacy notice"
    }
  };

  function texto(selector, valor) {
    var el = document.querySelector(selector);
    if (el) el.textContent = valor;
  }

  function aplicar(lang) {
    var t = TEXTOS[lang] || TEXTOS.es;
    document.documentElement.lang = t.lang;
    document.title = t.title;
    var meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute("content", t.description);
    texto('.nav a[href="../index.html#services"]', t.navServicios);
    texto('.nav a[href="../index.html#about"]', t.navAcerca);
    texto('.nav a[href="../index.html#cursos"]', t.navCursos);
    texto(".nav a[data-reserva]", t.reserva);
    texto('label[for="language-select"]', t.idioma);
    var selector = document.getElementById("language-select");
    if (selector) selector.setAttribute("aria-label", t.idioma);
    ["titulo", "subtitulo", "texto", "pregunta", "derechos", "servicios", "aviso"].forEach(function (k) {
      texto('[data-t="' + k + '"]', t[k]);
    });
    texto('[data-t="reserva"]', t.reservaPie);
    var imagen = document.querySelector("[data-t-alt]");
    if (imagen) imagen.alt = t.imagen;
    var whatsapp = document.querySelector("[data-whatsapp]");
    if (whatsapp) {
      whatsapp.textContent = t.whatsapp;
      whatsapp.href = WHATSAPP + encodeURIComponent(t.mensaje);
    }
  }

  document.addEventListener("DOMContentLoaded", function () {
    var selector = document.getElementById("language-select");
    var guardado = null;
    try {
      guardado = localStorage.getItem("siteLanguage");
    } catch (e) {}
    var lang = guardado && TEXTOS[guardado] ? guardado : "es";
    if (selector) {
      selector.value = lang;
      selector.addEventListener("change", function (e) {
        aplicar(e.target.value);
        try {
          localStorage.setItem("siteLanguage", e.target.value);
        } catch (err) {}
      });
    }
    if (lang !== "es") aplicar(lang);
  });
})();
