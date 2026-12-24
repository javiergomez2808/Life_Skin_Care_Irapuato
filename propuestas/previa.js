// Solo para ver las propuestas. En cada una están rediseñadas la página de inicio y la de Faciales; los demás servicios
// abren la página del diseño actual. Los enlaces conservan la ruta del sitio («./Servicios/…») porque index.js los
// busca por esa ruta para traducirlos.
(function () {
  function abrir(e) {
    var a = e.target.closest && e.target.closest('a[href^="./Servicios/"]');
    if (!a || a.getAttribute("href") === "./Servicios/Faciales.html" || e.button > 1) return;
    e.preventDefault();
    var url = "../../" + a.getAttribute("href").slice(2);
    if (e.button === 1 || e.ctrlKey || e.metaKey || e.shiftKey) window.open(url, "_blank", "noopener");
    else window.location.href = url;
  }
  document.addEventListener("click", abrir);
  document.addEventListener("auxclick", abrir);
})();
