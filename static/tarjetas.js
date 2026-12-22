// Tarjetas desplegables de las páginas de servicios (antes, una copia dentro de cada página): al tocar una se abre y
// se cierran las demás; la primera empieza abierta. También pone el año del pie de página.
document.addEventListener("DOMContentLoaded", () => {
  const cards = Array.from(document.querySelectorAll("[data-accordion]"));

  const setOpenState = (card, open) => {
    card.classList.toggle("is-open", open);
    card.querySelector(".service-card__toggle").setAttribute("aria-expanded", open ? "true" : "false");
    card.querySelector(".service-card__panel").hidden = !open;
  };

  cards.forEach((card, index) => {
    const trigger = card.querySelector(".service-card__toggle");
    setOpenState(card, index === 0);
    trigger.addEventListener("click", () => {
      const isOpen = trigger.getAttribute("aria-expanded") === "true";
      cards.forEach((item) => setOpenState(item, false));
      if (!isOpen) setOpenState(card, true);
    });
  });

  const year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());
});
