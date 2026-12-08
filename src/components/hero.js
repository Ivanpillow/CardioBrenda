(function () {
  const { icon } = window.CardioComponents;

  window.CardioComponents.Hero = function Hero() {
    const data = window.CardioData;
    const links = window.CardioLinks;
    return `
      <section class="hero" id="inicio">
        <picture class="hero__background hero__background--image" aria-hidden="true">
          <source media="(max-width: 759px)" srcset="${data.assets.heroMobile}">
          <img src="${data.assets.hero}" alt="">
        </picture>
        <video
          class="hero__background hero__background--video"
          data-hero-video
          muted
          autoplay
          loop
          playsinline
          preload="metadata"
          aria-hidden="true"
        >
          <source src="${data.assets.heroVideo}" type="video/mp4">
        </video>
        <button class="hero__audio-toggle is-muted" type="button" data-hero-audio-toggle aria-label="Activar audio del video" aria-pressed="false">
          <span class="hero__audio-icon hero__audio-icon--muted">${icon("volume-x")}</span>
          <span class="hero__audio-icon hero__audio-icon--sound">${icon("volume-2")}</span>
        </button>
        <div class="hero__inner">
          <div class="hero__copy">
            <p class="section-kicker">Cardiología Clínica en CDMX</p>
            <h1>Dra. Brenda Muñoz</h1>
            <p class="hero__lead">Atención integral con una valoración clara, profesional y detallada para cuidar tu salud cardiovascular.</p>
            <div class="hero__actions" aria-label="Acciones principales" data-primary-cta>
              <a class="button button--whatsapp" href="${links.whatsapp()}" target="_blank" rel="noopener">
                ${icon("whatsapp", "icon icon--brand icon--small")}
                Agendar
              </a>
              <a class="button button--secondary" href="${links.tel}">
                ${icon("phone", "icon icon--small")}
                Llamar
              </a>
              <a class="button button--ghost" href="${links.maps}" target="_blank" rel="noopener">
                ${icon("map-pin", "icon icon--small")}
                <span>Cómo llegar</span>
              </a>
            </div>
          </div>

          <div class="hero__summary" aria-label="Resumen de consulta">
            <div class="appointment-panel">
              <div>
                <span>Ubicación</span>
                <strong>Montecito 38, Nápoles</strong>
              </div>
              <div>
                <span>Horarios</span>
                <strong>Lun a vie 8:00 a.m. a 12:00 p.m.</strong>
              </div>
              <div>
                <span>Fin de semana</span>
                <strong>9:00 a.m. a 6:00 p.m.</strong>
              </div>
            </div>
            <span class="hero__logo-frame logo-frame">
              <img src="${data.assets.logoMark}" alt="Marca de la Dra. Brenda Muñoz">
            </span>
          </div>
        </div>
      </section>
    `;
  };
})();
