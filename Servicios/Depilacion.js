document.addEventListener("DOMContentLoaded", () => {
  const translations = {
    es: {
      htmlLang: "es",
      title: "Depilación Láser y Tecnología Estética en Irapuato | Life Skin Care",
      description:
        "Depilación láser Soprano Titanium en Life Skin Care Irapuato, Guanajuato. Tecnología avanzada, resultados visibles y duraderos para tu piel.",
      reserveNav: "Reserva",
      selectEs: "Español",
      heroPill: "Estética Avanzada",
      heroTitle: "Depilación y Tratamientos Estéticos",
      intro:
        "Descubre nuestros tratamientos de depilación láser y estética avanzada en Irapuato, diseñados para cuidar tu piel, mejorar tu apariencia y darte confianza con tecnología de vanguardia.",
      reserveUs: "Reserva con nosotros",
      backServices: "Volver a servicios",
      sectionTitle: "Tratamientos Disponibles",
      sectionText: "Selecciona una tarjeta para desplegar su contenido completo.",
      contactTitle: "Reserva con nosotros",
      contactText:
        "Reserva en línea en un par de minutos: eliges el tratamiento, el día y la hora. Si prefieres, escríbenos por WhatsApp.",
      contactHint:
        "Incluye el tratamiento, la fecha y la hora que prefieres al enviar tu mensaje.",
      footerText: "Life Skin Care Irapuato. Todos los derechos reservados.",
      footerLabel: "Depilación",
      footerReserve: "Reserva",
      cardHint: "Ver descripción",
      cards: [
        {
          eyebrow: "Depilación Láser",
          title: "Soprano Titanium",
          summary: "Belleza sin límites, confianza sin dolor.",
          summaryExtra: "La depilación láser más avanzada, rápida y segura.",
          description:
            "Soprano Titanium combina innovación y bienestar para ofrecer una experiencia de depilación láser cómoda, rápida y efectiva.",
          list: [
            "Tecnología avanzada que cuida tu piel.",
            "Tratamiento prácticamente sin dolor.",
            "Resultados visibles y duraderos.",
            "Ideal para diferentes tipos de piel."
          ],
          priceList: [
            "Rostro: $500 | Bozo: $200 | Axilas: $500",
            "Brazo: $650 | Bikini: $500 | Brasileño: $650",
            "Pierna Completa: $1,300 | Media Pierna: $650",
            "Intergluteo: $650 | Gluteo: $750",
            "Espalda: $600 – $800 | Pecho: $600 – $750"
          ],
          priceNote: "Precio por sesión. Pregunta por paquetes con descuento.",
          note: "\"Tecnología que cuida tu piel, resultados que enamoran.\""
        },
      ]
    },
    en: {
      htmlLang: "en",
      title: "Laser Hair Removal and Aesthetic Technology in Irapuato | Life Skin Care",
      description:
        "Soprano Titanium laser hair removal at Life Skin Care Irapuato, Guanajuato. Advanced technology with visible and long-lasting results for your skin.",
      reserveNav: "Book",
      selectEs: "Spanish",
      heroPill: "Advanced Aesthetics",
      heroTitle: "Hair Removal & Aesthetic Treatments",
      intro:
        "Discover our laser hair removal and advanced aesthetic treatments in Irapuato, designed to care for your skin, enhance your appearance and boost your confidence with cutting-edge technology.",
      reserveUs: "Book with us",
      backServices: "Back to services",
      sectionTitle: "Available Treatments",
      sectionText: "Select a card to view the full description of each treatment.",
      contactTitle: "Book with us",
      contactText:
        "Book online in a couple of minutes: choose your treatment, day and time. Or message us on WhatsApp if you prefer.",
      contactHint:
        "Include the treatment, preferred date and time when sending your message.",
      footerText: "Life Skin Care Irapuato. All rights reserved.",
      footerLabel: "Hair Removal",
      footerReserve: "Book",
      cardHint: "View description",
      cards: [
        {
          eyebrow: "Laser Hair Removal",
          title: "Soprano Titanium",
          summary: "Beauty without limits, confidence without pain.",
          summaryExtra: "The most advanced, fast and safe laser hair removal.",
          description:
            "Soprano Titanium combines innovation and wellbeing to offer a comfortable, fast and effective laser hair removal experience.",
          list: [
            "Advanced technology that cares for your skin.",
            "A virtually pain-free treatment.",
            "Visible and long-lasting results.",
            "Suitable for different skin types."
          ],
          priceList: [
            "Face: $500 | Upper lip: $200 | Underarms: $500",
            "Arm: $650 | Bikini: $500 | Brazilian: $650",
            "Full leg: $1,300 | Half leg: $650",
            "Intergluteal: $650 | Glutes: $750",
            "Back: $600 – $800 | Chest: $600 – $750"
          ],
          priceNote: "Price per session. Ask about discounted packages.",
          note: "\"Technology that cares for your skin, results you'll love.\""
        },
      ]
    }
  };

  const selector = document.getElementById("language-select");
  const metaDescription = document.querySelector('meta[name="description"]');
  const introButtons = document.querySelectorAll(".hero__actions a");
  const serviceCards = document.querySelectorAll(".service-card");
  const footerLinks = document.querySelectorAll(".footer__links a");
  const footerCopy = document.querySelector(".footer p");

  function setText(selectorText, value) {
    const element = document.querySelector(selectorText);
    if (element) element.textContent = value;
  }

  function renderCard(card, cardTranslations, content) {
    if (!card || !cardTranslations) return;

    const eyebrow = card.querySelector(".service-card__eyebrow");
    const title = card.querySelector(".service-card__summary h3");
    const summaryParagraphs = card.querySelectorAll(".service-card__summary p");
    const detailParagraphs = card.querySelectorAll(".service-card__panel p:not(.small):not(.price-note)");
    const notes = card.querySelectorAll(".service-card__panel .muted.small");
    const lists = card.querySelectorAll(".checklist");
    const hintLabel = card.querySelector(".service-card__hint span");
    const priceNote = card.querySelector(".price-note");

    if (eyebrow) eyebrow.textContent = cardTranslations.eyebrow;
    if (title) title.textContent = cardTranslations.title;
    if (summaryParagraphs[0]) summaryParagraphs[0].textContent = cardTranslations.summary;
    if (cardTranslations.summaryExtra && summaryParagraphs[1])
      summaryParagraphs[1].textContent = cardTranslations.summaryExtra;
    if (hintLabel) hintLabel.textContent = content.cardHint;

    if (detailParagraphs[0]) detailParagraphs[0].textContent = cardTranslations.description;
    if (detailParagraphs[1]) detailParagraphs[1].innerHTML = `<strong>${content.htmlLang === "en" ? "Prices per zone (per session)" : "Precios por zona (por sesión)"}</strong>`;

    if (lists[0] && cardTranslations.list) {
      const items = lists[0].querySelectorAll("li");
      items.forEach((item, index) => {
        if (cardTranslations.list[index]) item.textContent = cardTranslations.list[index];
      });
    }

    if (lists[1] && cardTranslations.priceList) {
      const items = lists[1].querySelectorAll("li");
      items.forEach((item, index) => {
        if (cardTranslations.priceList[index]) item.textContent = cardTranslations.priceList[index];
      });
    }

    if (priceNote) priceNote.textContent = cardTranslations.priceNote;
    if (notes[1]) notes[1].textContent = cardTranslations.note;
    else if (notes[0]) notes[0].textContent = cardTranslations.note;
  }

  function applyTranslations(lang) {
    const content = translations[lang] || translations.es;

    document.documentElement.lang = content.htmlLang;
    document.title = content.title;
    if (metaDescription) metaDescription.setAttribute("content", content.description);

    setText(".topbar .btn", content.reserveNav);
    if (selector) {
      selector.setAttribute(
        "aria-label",
        lang === "en" ? "Language selector" : "Selector de idioma"
      );
      if (selector.options[0]) selector.options[0].textContent = content.selectEs;
      if (selector.options[1]) selector.options[1].textContent = "English";
    }

    setText(".hero .pill", content.heroPill);
    setText(".hero h1", content.heroTitle);
    setText(".intro .lead", content.intro);

    if (introButtons[0]) introButtons[0].textContent = content.reserveUs;
    if (introButtons[1]) introButtons[1].textContent = content.backServices;

    setText("#depilacion .section__head h2", content.sectionTitle);
    setText("#depilacion .section__head .muted", content.sectionText);
    setText("#contact .section__head h2", content.contactTitle);
    setText("#contact .section__head .muted", content.contactText);
    setText(".contact__card .muted.small", content.contactHint);

    serviceCards.forEach((card, index) => {
      renderCard(card, content.cards[index], content);
    });

    if (footerCopy) {
      footerCopy.innerHTML = '&copy; <span id="year"></span> ' + content.footerText;
      const year = document.getElementById("year");
      if (year) year.textContent = String(new Date().getFullYear());
    }

    if (footerLinks[0]) footerLinks[0].textContent = content.footerLabel;
    if (footerLinks[1]) footerLinks[1].textContent = content.footerReserve;
  }

  let saved = null;
  try {
    saved = localStorage.getItem("siteLanguage");
  } catch (e) {}
  const initialLang = saved && translations[saved] ? saved : (selector ? selector.value : "es");
  if (selector) selector.value = initialLang;
  applyTranslations(initialLang);

  if (selector) {
    selector.addEventListener("change", (event) => {
      const lang = event.target.value;
      applyTranslations(lang);
      try {
        localStorage.setItem("siteLanguage", lang);
      } catch (e) {}
    });
  }
});
