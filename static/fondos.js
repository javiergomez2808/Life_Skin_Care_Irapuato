// Fotos de las tarjetas de servicios: se cargan cuando la tarjeta se acerca a la pantalla (antes bajaban todas al abrir
// la página: casi 1 MB en Masajes) y del tamaño que se necesita: la versión de 600 px («-600» antes de la extensión)
// si alcanza para el ancho de la tarjeta en esa pantalla; si no, la original. Las tarjetas llevan data-fondo="ruta"
// en lugar de un background-image fijo. Si la foto ya la puso static/servicios.js (la que subió la dueña en la app),
// no se toca.
(function () {
  var elementos = document.querySelectorAll("[data-fondo]");
  if (!elementos.length) return;

  function ruta(el) {
    var original = el.getAttribute("data-fondo");
    var necesita = (el.clientWidth || 600) * (window.devicePixelRatio || 1);
    return necesita <= 600 ? original.replace(/(\.[a-z]+)$/i, "-600$1") : original;
  }

  function cargar(el) {
    if (!el.hasAttribute("data-fondo")) return;
    if (!el.style.backgroundImage) el.style.backgroundImage = 'url("' + ruta(el) + '")';
    el.removeAttribute("data-fondo");
  }

  if (!("IntersectionObserver" in window)) {
    Array.prototype.forEach.call(elementos, cargar);
    return;
  }
  var observador = new IntersectionObserver(function (entradas) {
    entradas.forEach(function (e) {
      if (!e.isIntersecting) return;
      observador.unobserve(e.target);
      cargar(e.target);
    });
  }, { rootMargin: "400px 0px" });
  Array.prototype.forEach.call(elementos, function (el) {
    observador.observe(el);
  });
})();
