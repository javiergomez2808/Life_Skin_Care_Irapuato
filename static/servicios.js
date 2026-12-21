// Tratamientos desde la app de la dueña (Configuración → Tratamientos). Pide a la base la lista de tratamientos, como lo
// hace el pop-up de promociones (public.sitio_servicios), y con ella:
//   - en las tarjetas que ya existen (se reconocen por su enlace «?servicio=<clave>»), pone el precio, la duración y
//     la foto de la app. Sus textos largos en español e inglés se quedan como están.
//   - esconde las que la dueña dio de baja o marcó como «no se ve en el sitio».
//   - agrega una tarjeta sencilla por cada tratamiento nuevo de la categoría de la página (data-categorias en la
//     etiqueta <script>; "*" = las categorías que no tienen página propia). Su nombre y descripción van en español,
//     como los escribe la dueña.
// Si la base no responde, la página se queda como está. La llave es la pública (la misma del pop-up): lo que protege
// los datos son las reglas de la base.
(function () {
  var SUPABASE_URL = "https://bedqyqlsyfjfsfkzstpa.supabase.co";
  var SUPABASE_LLAVE = "sb_publishable_oOvzM7VYhoJc4hn7LArzrw_In2d0ZOE";
  var RESERVA = "https://reservas.lifeskincareirapuato.com/lifeskin";
  // Los que ya tienen su tarjeta en alguna página: nunca se agregan como nuevos
  var CON_TARJETA = [
    "relajante", "descontracturante", "shiatsu", "tuina", "tailandes", "lomi", "piedras", "terapeutico", "deportivo",
    "drenaje", "ayurveda", "miyana", "limpieza", "aparatologia", "antiaging", "acne", "despigmentante", "hidratacion",
    "reductivo", "hifem", "anticelulitico", "postquirurgico", "tatuajes", "verrugas"
  ];
  // Categorías con página propia (sin acentos ni mayúsculas, por cómo empiezan)
  var CON_PAGINA = ["masajes", "faciales", "corporales", "depilacion"];
  var CATEGORIAS_EN = {
    masajes: "Massages", faciales: "Facials", corporales: "Body treatments", depilacion: "Laser hair removal",
    "otros tratamientos": "Other treatments"
  };
  var TEXTOS = {
    es: { precio: "Precio", desde: "desde", duracion: "Duración", minutos: "minutos", reservar: "Reservar en línea", whatsapp: "Pregunta por WhatsApp", valoracion: "Pide tu valoración", mensaje: "Hola, quiero pedir una valoración para: " },
    en: { precio: "Price", desde: "from", duracion: "Duration", minutos: "minutes", reservar: "Book online", whatsapp: "Ask on WhatsApp", valoracion: "Request your assessment", mensaje: "Hi, I would like to request an assessment for: " }
  };

  var script = document.currentScript;
  var categorias = ((script && script.getAttribute("data-categorias")) || "").split("|").map(normal).filter(Boolean);

  function normal(texto) {
    return String(texto || "").normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().trim();
  }

  function idioma() {
    var selector = document.getElementById("language-select");
    return selector && TEXTOS[selector.value] ? selector.value : "es";
  }

  function deEstaPagina(categoria) {
    var c = normal(categoria);
    var propia = CON_PAGINA.filter(function (p) { return c.indexOf(p) === 0; })[0];
    return categorias.some(function (p) { return p === "*" ? !propia : c.indexOf(p) === 0; });
  }

  function categoriaEn(categoria) {
    var c = normal(categoria);
    var clave = Object.keys(CATEGORIAS_EN).filter(function (k) { return c.indexOf(k) === 0; })[0];
    return clave ? CATEGORIAS_EN[clave] : categoria;
  }

  function textoPrecio(s, lang) {
    var t = TEXTOS[lang];
    var monto = Number(s.precio);
    if (s.precio == null || !(monto > 0)) return null;
    var pesos = monto.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    return t.precio + (s.precio_desde ? " " + t.desde : "") + " $" + pesos + " MXN";
  }

  function textoDuracion(s, lang) {
    var t = TEXTOS[lang];
    return s.duracion_min > 0 ? t.duracion + ": " + s.duracion_min + " " + t.minutos : null;
  }

  function urlFoto(ruta) {
    return SUPABASE_URL + "/storage/v1/object/public/servicios/" + String(ruta).split("/").map(encodeURIComponent).join("/");
  }

  function claveDe(tarjeta) {
    // Se guarda la primera vez: el botón puede cambiar de enlace (pintarBoton)
    var guardada = tarjeta.getAttribute("data-sitio-clave");
    if (guardada) return guardada;
    var enlace = tarjeta.querySelector('a[href*="?servicio="]');
    var m = enlace && /[?&]servicio=([a-z0-9-]+)/.exec(enlace.getAttribute("href"));
    if (m) tarjeta.setAttribute("data-sitio-clave", m[1]);
    return m ? m[1] : null;
  }

  // Las líneas de precio y duración de una tarjeta (la página las reescribe al cambiar de idioma: se marcan una vez)
  function marcarLineas(tarjeta) {
    var resumen = tarjeta.querySelector(".service-card__summary");
    if (!resumen || resumen.hasAttribute("data-sitio-marcada")) return resumen;
    resumen.setAttribute("data-sitio-marcada", "");
    Array.prototype.forEach.call(resumen.querySelectorAll("p"), function (p, i) {
      var texto = p.textContent.trim();
      if (i > 0 && /^(precio|price)\b/i.test(texto)) p.setAttribute("data-sitio-precio", "");
      if (i > 0 && /^(duraci[oó]n|duration)\b/i.test(texto)) p.setAttribute("data-sitio-duracion", "");
    });
    return resumen;
  }

  // Un tratamiento que en la app no se reserva en línea (se agenda después de una valoración): el botón de su tarjeta
  // abre WhatsApp con el mensaje ya escrito, en lugar de la página de reserva
  function pintarBoton(tarjeta, s, lang) {
    if (s.en_linea) return;
    var boton = tarjeta.querySelector(".service-card__reserva a");
    var whatsapp = document.querySelector('a[href^="https://wa.me/"]:not([data-sitio-valoracion])');
    if (!boton || !whatsapp) return;
    var t = TEXTOS[lang];
    boton.removeAttribute("data-reserva-texto"); // static/reserva.js ya no le pone «Reservar en línea»
    boton.setAttribute("data-sitio-valoracion", "");
    boton.href = whatsapp.href.split("?")[0] + "?text=" + encodeURIComponent(t.mensaje + s.nombre);
    boton.target = "_blank";
    boton.rel = "noopener";
    boton.textContent = t.valoracion;
  }

  // Una tarjeta que ya existe: precio y duración en el idioma de la página, la foto y si se ve; y su botón
  function pintarExistente(tarjeta, s, lang) {
    if (!s.visible) {
      tarjeta.style.display = "none";
      return;
    }
    pintarBoton(tarjeta, s, lang);
    var resumen = marcarLineas(tarjeta);
    if (!resumen) return;
    var precio = textoPrecio(s, lang);
    var lineaPrecio = resumen.querySelector("[data-sitio-precio]");
    if (precio && !lineaPrecio) {
      // No tenía precio y ahora la app tiene uno: va después del resumen
      lineaPrecio = document.createElement("p");
      lineaPrecio.setAttribute("data-sitio-precio", "");
      var primero = resumen.querySelector("p");
      resumen.insertBefore(lineaPrecio, primero ? primero.nextSibling : resumen.querySelector(".service-card__hint"));
    }
    // Sin precio en la app («Según valoración»): se queda el texto de la tarjeta, que ya está en los dos idiomas
    if (precio) lineaPrecio.textContent = precio;
    var duracion = textoDuracion(s, lang);
    var lineaDuracion = resumen.querySelector("[data-sitio-duracion]");
    if (duracion && lineaDuracion) lineaDuracion.textContent = duracion;
    if (s.foto) {
      var imagen = tarjeta.querySelector(".service-card__image");
      if (imagen) {
        imagen.style.backgroundImage = 'url("' + urlFoto(s.foto) + '")';
        imagen.removeAttribute("data-fondo"); // la de la app manda: static/fondos.js ya no pone la de la página
      }
    }
  }

  // Una tarjeta nueva (sin descripción desplegable): categoría, nombre, descripción, precio, duración y cómo reservar
  function crearTarjeta(s) {
    var el = function (etiqueta, clase) {
      var x = document.createElement(etiqueta);
      if (clase) x.className = clase;
      return x;
    };
    var tarjeta = el("article", "service-card service-card--app reveal is-visible");
    tarjeta.setAttribute("data-servicio-app", s.clave);
    var cuerpo = el("div", "service-card__toggle");
    var arriba = el("div", "service-card__top");
    var imagen = el("div", "service-card__image");
    if (s.foto) imagen.style.backgroundImage = 'url("' + urlFoto(s.foto) + '")';
    var resumen = el("div", "service-card__summary");
    resumen.setAttribute("data-sitio-marcada", "");
    var categoria = el("span", "service-card__eyebrow");
    categoria.setAttribute("data-sitio-categoria", s.categoria);
    var nombre = el("h3");
    nombre.textContent = s.nombre;
    resumen.appendChild(categoria);
    resumen.appendChild(nombre);
    if (s.descripcion) {
      var descripcion = el("p");
      descripcion.textContent = s.descripcion;
      resumen.appendChild(descripcion);
    }
    var precio = el("p");
    precio.setAttribute("data-sitio-precio", "");
    if (s.precio_texto) precio.setAttribute("data-sitio-texto", s.precio_texto);
    var duracion = el("p");
    duracion.setAttribute("data-sitio-duracion", "");
    resumen.appendChild(precio);
    resumen.appendChild(duracion);
    arriba.appendChild(imagen);
    arriba.appendChild(resumen);
    cuerpo.appendChild(arriba);
    tarjeta.appendChild(cuerpo);

    var pie = el("div", "service-card__reserva");
    var boton = el("a", "btn btn--sm");
    if (s.en_linea) {
      boton.href = RESERVA + "?servicio=" + encodeURIComponent(s.clave);
      boton.setAttribute("data-reserva-texto", "");
    } else {
      // Solo se agenda en recepción: el WhatsApp de la página
      var whatsapp = document.querySelector('a[href^="https://wa.me/"]');
      boton.href = whatsapp ? whatsapp.href : RESERVA;
      boton.target = "_blank";
      boton.rel = "noopener";
      boton.setAttribute("data-sitio-whatsapp", "");
    }
    pie.appendChild(boton);
    tarjeta.appendChild(pie);
    return tarjeta;
  }

  // Lo que depende del idioma en una tarjeta nueva
  function pintarNueva(tarjeta, s, lang) {
    var t = TEXTOS[lang];
    var categoria = tarjeta.querySelector("[data-sitio-categoria]");
    categoria.textContent = lang === "en" ? categoriaEn(s.categoria) : s.categoria;
    var precio = tarjeta.querySelector("[data-sitio-precio]");
    precio.textContent = textoPrecio(s, lang) || s.precio_texto || "";
    precio.hidden = !precio.textContent;
    var duracion = tarjeta.querySelector("[data-sitio-duracion]");
    duracion.textContent = textoDuracion(s, lang) || "";
    duracion.hidden = !duracion.textContent;
    var boton = tarjeta.querySelector(".service-card__reserva a");
    boton.textContent = boton.hasAttribute("data-sitio-whatsapp") ? t.whatsapp : t.reservar;
  }

  function aplicar(servicios) {
    var porClave = {};
    servicios.forEach(function (s) { porClave[s.clave] = s; });
    var existentes = Array.prototype.filter.call(document.querySelectorAll(".service-card"), function (t) {
      return !t.hasAttribute("data-servicio-app");
    });
    var nuevas = [];
    if (categorias.length && existentes.length) {
      var lugar = existentes[existentes.length - 1].parentNode;
      servicios.forEach(function (s) {
        if (!s.visible || CON_TARJETA.indexOf(s.clave) >= 0 || !deEstaPagina(s.categoria)) return;
        var tarjeta = crearTarjeta(s);
        lugar.appendChild(tarjeta);
        nuevas.push({ tarjeta: tarjeta, s: s });
      });
    }
    function pintar() {
      var lang = idioma();
      existentes.forEach(function (tarjeta) {
        var s = porClave[claveDe(tarjeta)];
        if (s) pintarExistente(tarjeta, s, lang);
      });
      nuevas.forEach(function (n) { pintarNueva(n.tarjeta, n.s, lang); });
    }
    pintar();
    // Al cambiar de idioma, la página vuelve a poner sus textos: después se pone lo de la app
    var selector = document.getElementById("language-select");
    if (selector) selector.addEventListener("change", pintar);
  }

  var datos = fetch(SUPABASE_URL + "/rest/v1/rpc/sitio_servicios", {
    method: "POST",
    headers: { apikey: SUPABASE_LLAVE, "content-type": "application/json" },
    body: JSON.stringify({ p_slug: "lifeskin" })
  }).then(function (r) {
    return r.ok ? r.json() : [];
  });
  // Después de que la página puso sus textos (su código corre al terminar de cargar, antes que este)
  var lista = new Promise(function (resolver) {
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", resolver);
    else resolver();
  });
  Promise.all([datos, lista])
    .then(function (r) {
      if (Array.isArray(r[0]) && r[0].length) aplicar(r[0]);
    })
    .catch(function () {});
})();
