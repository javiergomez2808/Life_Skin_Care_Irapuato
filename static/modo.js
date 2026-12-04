// Modo claro u oscuro del sitio. Se carga en <head> (sin defer) para poner el modo antes de pintar y que no parpadee:
// lo que se eligió con el botón (se guarda en este dispositivo, como el idioma) o, si nunca se eligió, lo que tenga el
// celular o la computadora. El botón (luna o sol) se agrega junto al selector de idioma y habla en el idioma elegido.
// Los colores del modo oscuro están en static/modo.css.
(function () {
  var CLAVE = "siteMode";
  var raiz = document.documentElement;
  var TEXTOS = {
    es: { oscuro: "Cambiar a modo oscuro", claro: "Cambiar a modo claro" },
    en: { oscuro: "Switch to dark mode", claro: "Switch to light mode" }
  };
  var LUNA = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>';
  var SOL = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>';

  function leer(clave) {
    try {
      return localStorage.getItem(clave);
    } catch (e) {
      return null;
    }
  }

  var sistema = window.matchMedia ? window.matchMedia("(prefers-color-scheme: dark)") : null;
  var elegido = leer(CLAVE);
  raiz.setAttribute("data-modo", elegido === "oscuro" || elegido === "claro" ? elegido : sistema && sistema.matches ? "oscuro" : "claro");

  var boton = null;
  // El idioma guardado (la página lo pone en el selector después de este código) o el del selector
  function idioma(elegidoAhora) {
    var selector = document.getElementById("language-select");
    if (!selector) return "es"; // página solo en español
    var lang = elegidoAhora || leer("siteLanguage") || selector.value;
    return TEXTOS[lang] ? lang : "es";
  }
  function pintar(elegidoAhora) {
    if (!boton) return;
    var oscuro = raiz.getAttribute("data-modo") === "oscuro";
    var texto = TEXTOS[idioma(elegidoAhora)][oscuro ? "claro" : "oscuro"];
    boton.innerHTML = oscuro ? SOL : LUNA;
    boton.setAttribute("aria-label", texto);
    boton.title = texto;
  }

  // Si nadie ha elegido, sigue al sistema también con la página abierta
  if (sistema && sistema.addEventListener) {
    sistema.addEventListener("change", function (e) {
      if (!leer(CLAVE)) {
        raiz.setAttribute("data-modo", e.matches ? "oscuro" : "claro");
        pintar();
      }
    });
  }

  function agregarBoton() {
    var selector = document.getElementById("language-select");
    // Sin selector de idioma (el aviso de privacidad, solo en español): al final de la barra de arriba
    var barra = selector ? null : document.querySelector(".topbar .nav");
    // Cada página ya trae el botón (vacío) en su barra, para que su lugar esté apartado desde que se pinta y la
    // página no salte; si alguna no lo trae, se agrega aquí
    var enPagina = document.querySelector("[data-modo-boton]");
    if (!enPagina && !selector && !barra) return;
    boton = enPagina || document.createElement("button");
    boton.type = "button";
    boton.className = "modo-boton";
    boton.setAttribute("data-modo-boton", "");
    boton.addEventListener("click", function () {
      var nuevo = raiz.getAttribute("data-modo") === "oscuro" ? "claro" : "oscuro";
      raiz.setAttribute("data-modo", nuevo);
      try {
        localStorage.setItem(CLAVE, nuevo);
      } catch (e) {
        /* sin almacenamiento: vale mientras la página siga abierta */
      }
      pintar();
    });
    if (!enPagina) {
      if (selector) selector.parentNode.insertBefore(boton, selector.nextSibling);
      else barra.appendChild(boton);
    }
    // Al cambiar de idioma: el nuevo viene en el propio cambio (la página lo guarda después)
    if (selector) {
      selector.addEventListener("change", function (e) {
        pintar(e.target.value);
      });
    }
    pintar();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", agregarBoton);
  else agregarBoton();
})();
