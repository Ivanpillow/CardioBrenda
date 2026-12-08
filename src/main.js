(function () {
  document.documentElement.classList.add("js");

  // ¿El navegador separa sílabas en español? (iOS/Android sí; algunos Chrome de escritorio no)
  const probe = document.createElement("div");
  probe.lang = "es";
  probe.style.cssText =
    "position:absolute;visibility:hidden;width:60px;font-size:16px;line-height:20px;hyphens:auto;-webkit-hyphens:auto";
  probe.textContent = "electrocardiograma";
  document.body.appendChild(probe);
  if (probe.offsetHeight > 20) document.documentElement.classList.add("hyphens");
  probe.remove();

  const app = document.getElementById("app");
  const page = document.body.dataset.page || "home";
  const serviceId = document.body.dataset.serviceId;
  const components = window.CardioComponents;
  const data = window.CardioData;

  const sharedShell = (mainContent) => `
    ${components.IconSprite()}
    <div class="scroll-sentinel" data-scroll-sentinel aria-hidden="true"></div>
    <div class="site-shell">
      ${components.TopBar()}
      ${components.Header()}
    </div>
    ${mainContent}
    ${components.ContactPanel()}
    ${components.EmailPopover()}
    ${components.FloatingActions()}
    ${components.SocialSection()}
    ${components.Footer()}
  `;

  const homeContent = `
    <main>
      ${components.Hero()}
      ${components.CardiologyIntro()}
      ${components.ServicesSection()}
      ${components.TrustSection()}
    </main>
  `;

  const service = data.services.find((item) => item.id === serviceId);
  const serviceContent = service
    ? components.ServicePage(service)
    : `<main class="section"><div class="page-shell"><h1>Servicio no encontrado</h1></div></main>`;

  app.innerHTML = sharedShell(page === "service" ? serviceContent : homeContent);
  window.CardioInteractions.init();
})();
