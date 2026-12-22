// Lo que se traduce igual en todas las páginas: cada elemento trae su texto en español y, en data-en, el de inglés.
//   data-en="Book online"              → el texto del elemento
//   data-en-alt, data-en-aria-label    → ese atributo
// Al elegir idioma se pone uno u otro. El idioma se guarda en este dispositivo («siteLanguage»). Los textos largos de
// cada página están en su propio archivo (index.js, Servicios/*.js, templates/Productos.js).
(function () {
  var ATRIBUTOS = ["alt", "aria-label"];
  var selector = document.getElementById("language-select");

  function aplicar(lang) {
    var en = lang === "en";
    document.documentElement.lang = en ? "en" : "es";
    document.querySelectorAll("[data-en]").forEach(function (el) {
      if (!el.hasAttribute("data-es")) el.setAttribute("data-es", el.textContent.trim());
      el.textContent = el.getAttribute(en ? "data-en" : "data-es");
    });
    ATRIBUTOS.forEach(function (atributo) {
      document.querySelectorAll("[data-en-" + atributo + "]").forEach(function (el) {
        if (!el.hasAttribute("data-es-" + atributo)) el.setAttribute("data-es-" + atributo, el.getAttribute(atributo) || "");
        el.setAttribute(atributo, el.getAttribute((en ? "data-en-" : "data-es-") + atributo));
      });
    });
  }

  var guardado = null;
  try {
    guardado = localStorage.getItem("siteLanguage");
  } catch (e) {}
  if (guardado !== "es" && guardado !== "en") guardado = selector ? selector.value : "es";
  if (selector) {
    selector.value = guardado;
    selector.addEventListener("change", function (event) {
      aplicar(event.target.value);
      try {
        localStorage.setItem("siteLanguage", event.target.value);
      } catch (e) {}
    });
  }
  aplicar(guardado);
})();
