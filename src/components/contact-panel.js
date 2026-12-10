(function () {
  const { icon } = window.CardioComponents;

  // Tocar la tarjeta ejecuta la acción; el botón de la esquina copia el dato
  const copyButton = (value, label) => `
    <button class="copy-button" type="button" data-copy="${value}" aria-label="Copiar ${label}" title="Copiar ${label}">
      ${icon("copy", "icon copy-button__icon copy-button__icon--copy")}
      ${icon("check", "icon copy-button__icon copy-button__icon--done")}
    </button>
  `;

  window.CardioComponents.ContactPanel = function ContactPanel() {
    const { contact } = window.CardioData;
    const links = window.CardioLinks;
    return `
      <div class="contact-backdrop" data-contact-backdrop aria-hidden="true"></div>
      <aside class="contact-panel" id="contacto" data-contact-panel aria-hidden="true" aria-labelledby="contact-panel-title" tabindex="-1">
        <div class="contact-panel__header">
          <div>
            <h2 id="contact-panel-title">Contacto y ubicación</h2>
            <p>Agenda, llama o revisa cómo llegar a consulta.</p>
          </div>
          <button class="contact-panel__close" type="button" data-contact-close aria-label="Cerrar contacto">
            ${icon("x")}
          </button>
        </div>
        <div class="contact-panel__grid">
          <div class="contact-panel__item">
            <a class="contact-panel__card" href="${links.tel}">
              ${icon("phone", "icon card-icon")}
              <span>Agenda virtual</span>
              <strong>${contact.displayPhone}</strong>
            </a>
            ${copyButton(contact.displayPhone, "teléfono")}
          </div>
          <div class="contact-panel__item">
            <a class="contact-panel__card" href="${links.whatsapp()}" target="_blank" rel="noopener">
              ${icon("whatsapp", "icon icon--brand card-icon")}
              <span>WhatsApp de la doctora</span>
              <strong>${contact.displayWhatsapp}</strong>
            </a>
            ${copyButton(contact.displayWhatsapp, "WhatsApp")}
          </div>
          <div class="contact-panel__item">
            <button class="contact-panel__card" type="button" data-email-trigger>
              ${icon("mail", "icon card-icon")}
              <span>Correo</span>
              <strong>${contact.email}</strong>
            </button>
            ${copyButton(contact.email, "correo")}
          </div>
          <div class="contact-panel__item">
            <a class="contact-panel__card" href="${links.maps}" target="_blank" rel="noopener">
              ${icon("map-pin", "icon card-icon")}
              <span>Dirección</span>
              <strong>${contact.address}</strong>
            </a>
            ${copyButton(contact.address, "dirección")}
          </div>
          <div class="contact-panel__item">
            <div class="contact-panel__card">
              ${icon("clock", "icon card-icon")}
              <span>Horarios</span>
              <strong>${contact.weekdays}<br>${contact.weekend}</strong>
            </div>
          </div>
          <div class="contact-panel__item">
            <div class="contact-panel__card">
              ${icon("shield", "icon card-icon")}
              <span>Credenciales</span>
              <strong>${contact.credentials}</strong>
            </div>
            ${copyButton(contact.credentials, "credenciales")}
          </div>
        </div>
        <p class="visually-hidden" data-copy-status aria-live="polite"></p>
        <div class="contact-panel__actions">
          <a class="button button--whatsapp" href="${links.whatsapp()}" target="_blank" rel="noopener">
            ${icon("whatsapp", "icon icon--brand icon--small")}
            Agendar
          </a>
          <button class="button button--secondary" type="button" data-email-trigger>
            ${icon("mail", "icon icon--small")}
            Enviar correo
          </button>
        </div>
      </aside>
    `;
  };
})();
