
document.addEventListener("DOMContentLoaded", () => {
  // Atualiza automaticamente o ano do rodapé
  document.querySelectorAll("#year").forEach(el => {
    el.textContent = new Date().getFullYear();
  });

  // Menu mobile
  const menuButton = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".nav");

  if (menuButton && nav) {
    menuButton.addEventListener("click", () => {
      const isOpen = nav.classList.toggle("open");
      menuButton.setAttribute("aria-expanded", String(isOpen));
      menuButton.textContent = isOpen ? "×" : "☰";
    });

    nav.querySelectorAll("a").forEach(link => {
      link.addEventListener("click", () => {
        nav.classList.remove("open");
        menuButton.setAttribute("aria-expanded", "false");
        menuButton.textContent = "☰";
      });
    });

    document.addEventListener("click", event => {
      if (!nav.contains(event.target) && !menuButton.contains(event.target)) {
        nav.classList.remove("open");
        menuButton.setAttribute("aria-expanded", "false");
        menuButton.textContent = "☰";
      }
    });
  }

  // Animações de entrada ao rolar a página
  const revealElements = document.querySelectorAll(".reveal");

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });

    revealElements.forEach(el => observer.observe(el));
  } else {
    revealElements.forEach(el => el.classList.add("visible"));
  }

  // Formulários: prepara a mensagem e abre o WhatsApp
  const whatsappNumber = "19788657003";

  document.querySelectorAll(".contact-form").forEach(form => {
    form.addEventListener("submit", event => {
      event.preventDefault();

      if (!form.reportValidity()) return;

      const data = new FormData(form);
      let message = "";

      if (form.dataset.form === "servir") {
        message = [
          "Olá! Gostaria de conversar sobre fazer parte da equipe do Ministério Tocando Vidas.",
          "",
          `Nome: ${data.get("nome")}`,
          `Telefone: ${data.get("telefone")}`,
          `Área de interesse: ${data.get("area")}`,
          `Experiência: ${data.get("experiencia")}`
        ].join("\n");
      }

      if (form.dataset.form === "lar") {
        message = [
          "Olá! Gostaria de solicitar um encontro de oração em minha casa.",
          "",
          `Nome: ${data.get("nome")}`,
          `Telefone: ${data.get("telefone")}`,
          `Endereço: ${data.get("endereco")}`,
          `Data preferida: ${data.get("data") || "A combinar"}`,
          `Pessoas: ${data.get("pessoas") || "Não informado"}`,
          `Pedido de oração: ${data.get("pedido") || "Não informado"}`,
          "",
          "Aguardo o contato para combinar os detalhes."
        ].join("\n");
      }

      const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
      window.open(url, "_blank", "noopener,noreferrer");
    });
  });

  // Galeria com ampliação
  const lightbox = document.querySelector(".lightbox");
  const lightboxImage = lightbox?.querySelector("img");
  const lightboxCaption = lightbox?.querySelector(".lightbox-caption");
  const galleryItems = Array.from(document.querySelectorAll(".gallery-item"));
  let currentImageIndex = 0;

  function showImage(index) {
    if (!galleryItems.length || !lightbox) return;

    currentImageIndex = (index + galleryItems.length) % galleryItems.length;
    const item = galleryItems[currentImageIndex];

    lightboxImage.src = item.dataset.image;
    lightboxImage.alt = item.querySelector("img")?.alt || "Fotografia da galeria";
    lightboxCaption.textContent = item.dataset.caption || "";
    lightbox.classList.add("open");
    lightbox.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.classList.remove("open");
    lightbox.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    lightboxImage.src = "";
  }

  galleryItems.forEach((item, index) => {
    item.addEventListener("click", () => showImage(index));
  });

  lightbox?.querySelector(".lightbox-close")?.addEventListener("click", closeLightbox);
  lightbox?.querySelector(".lightbox-prev")?.addEventListener("click", () => {
    showImage(currentImageIndex - 1);
  });
  lightbox?.querySelector(".lightbox-next")?.addEventListener("click", () => {
    showImage(currentImageIndex + 1);
  });

  lightbox?.addEventListener("click", event => {
    if (event.target === lightbox) closeLightbox();
  });

  document.addEventListener("keydown", event => {
    if (!lightbox?.classList.contains("open")) return;

    if (event.key === "Escape") closeLightbox();
    if (event.key === "ArrowRight") showImage(currentImageIndex + 1);
    if (event.key === "ArrowLeft") showImage(currentImageIndex - 1);
  });
});
