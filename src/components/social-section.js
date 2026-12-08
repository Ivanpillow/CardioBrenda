(function () {
  const { icon } = window.CardioComponents;

  window.CardioComponents.SocialSection = function SocialSection() {
    const { contact } = window.CardioData;
    return `
      <section class="social" aria-labelledby="social-title">
        <div class="page-shell">
          <div class="social-card reveal">
            <span class="social-card__icon" aria-hidden="true">${icon("instagram")}</span>
            <div class="social-card__body">
              <p class="section-kicker">Sígueme en redes</p>
              <h2 class="social-card__title" id="social-title">${contact.instagramHandle}</h2>
              <p>Consejos para cuidar tu corazón y novedades del consultorio en Instagram.</p>
            </div>
            <a class="button button--primary social-card__link" href="${contact.instagram}" target="_blank" rel="noopener">
              ${icon("instagram", "icon icon--small")}
              Seguir en Instagram
            </a>
          </div>
        </div>
      </section>
    `;
  };
})();
