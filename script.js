// Mantem o texto do topo, o menu mobile e a selecao de loja da home.
const storeStatus = document.querySelector("#storeStatus");
const menuToggle = document.querySelector(".menu-toggle");
const primaryMenu = document.querySelector("#primaryMenu");
const regionSelect = document.querySelector("#regionSelect");
const useLocationButton = document.querySelector("#useLocationButton");
const storeFeedback = document.querySelector("#storeFeedback");
const storeCards = document.querySelectorAll(".store-card");
const allStoreCards = document.querySelectorAll("[data-store-name]");
const selectStoreButtons = document.querySelectorAll(".select-store");
const productSearch = document.querySelector("#productSearch");
const filterButtons = document.querySelectorAll(".filter-button");
const offerProducts = document.querySelectorAll(".offer-product");
const addListButtons = document.querySelectorAll(".add-list-button");
const offerFeedback = document.querySelector("#offerFeedback");
const clubForm = document.querySelector("#clubForm");
const clubName = document.querySelector("#clubName");
const clubPhone = document.querySelector("#clubPhone");
const clubConsent = document.querySelector("#clubConsent");
const clubFormFeedback = document.querySelector("#clubFormFeedback");
const expressWhatsAppButton = document.querySelector("#expressWhatsAppButton");
const wineFilterButtons = document.querySelectorAll(".wine-filter");
const wineCards = document.querySelectorAll(".wine-card");
const faqButtons = document.querySelectorAll(".faq-question");
const contactForm = document.querySelector("#contactForm");
const contactName = document.querySelector("#contactName");
const contactEmail = document.querySelector("#contactEmail");
const contactPhone = document.querySelector("#contactPhone");
const contactSubject = document.querySelector("#contactSubject");
const contactMessage = document.querySelector("#contactMessage");
const contactFormFeedback = document.querySelector("#contactFormFeedback");
const storageKey = "universeSelectedStore";
let activeCategory = "todos";

function updateStoreStatus(storeName) {
  storeStatus.textContent = storeName ? `Sua loja: ${storeName}` : "Sua loja: selecione uma loja";
}

function setFeedback(message) {
  storeFeedback.textContent = message;
}

function highlightSelectedStore(storeName) {
  allStoreCards.forEach((card) => {
    card.classList.toggle("is-selected", card.dataset.storeName === storeName);
  });
}

function selectStore(storeName) {
  localStorage.setItem(storageKey, storeName);
  updateStoreStatus(storeName);
  highlightSelectedStore(storeName);
  setFeedback("Loja selecionada com sucesso!");
}

const savedStore = localStorage.getItem(storageKey);
updateStoreStatus(savedStore);
highlightSelectedStore(savedStore);

function closeMobileMenu() {
  primaryMenu.classList.remove("is-open");
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Abrir menu");
}

menuToggle.addEventListener("click", () => {
  const isOpen = primaryMenu.classList.toggle("is-open");

  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Fechar menu" : "Abrir menu");
});

// Rolagem suave para links internos e fechamento automatico do menu mobile.
document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener("click", (event) => {
    const targetId = link.getAttribute("href");

    if (targetId === "#") {
      event.preventDefault();
      return;
    }

    const target = document.querySelector(targetId);

    if (!target) {
      return;
    }

    event.preventDefault();
    closeMobileMenu();
    target.scrollIntoView({ behavior: "smooth", block: "start" });
  });
});

selectStoreButtons.forEach((button) => {
  button.addEventListener("click", () => {
    selectStore(button.dataset.store);
  });
});

regionSelect.addEventListener("change", () => {
  const selectedRegion = regionSelect.value;

  storeCards.forEach((card) => {
    const shouldShow = selectedRegion === "todas" || card.dataset.region === selectedRegion;
    card.classList.toggle("is-hidden", !shouldShow);
  });
});

function normalizeText(text) {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

function filterOffers() {
  const searchTerm = normalizeText(productSearch.value.trim());
  const selectedCategory = normalizeText(activeCategory);

  offerProducts.forEach((product) => {
    const productName = normalizeText(product.dataset.name);
    const productCategory = normalizeText(product.dataset.category);
    const matchesSearch = productName.includes(searchTerm);
    const matchesCategory = selectedCategory === "todos" || productCategory === selectedCategory;

    product.classList.toggle("is-hidden", !matchesSearch || !matchesCategory);
  });
}

productSearch.addEventListener("input", filterOffers);

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    activeCategory = button.dataset.category;

    filterButtons.forEach((item) => {
      item.classList.toggle("is-active", item === button);
    });

    filterOffers();
  });
});

addListButtons.forEach((button) => {
  button.addEventListener("click", () => {
    offerFeedback.textContent = `${button.dataset.product} adicionado à lista.`;
  });
});

useLocationButton.addEventListener("click", () => {
  setFeedback("Recurso de localização simulado nesta versão.");
});

clubForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const nameIsValid = clubName.value.trim().length > 0;
  const phoneIsValid = clubPhone.value.trim().length > 0;

  clubFormFeedback.classList.remove("success");

  if (!nameIsValid || !phoneIsValid) {
    clubFormFeedback.textContent = "Preencha nome completo e telefone para continuar.";
    return;
  }

  if (!clubConsent.checked) {
    clubFormFeedback.textContent = "Marque o aceite para receber comunicacoes e ofertas.";
    return;
  }

  clubForm.reset();
  clubFormFeedback.textContent = "Cadastro realizado com sucesso! Bem-vindo ao Clube Universe+.";
  clubFormFeedback.classList.add("success");
});

expressWhatsAppButton.addEventListener("click", () => {
  window.open("https://wa.me/556130000000", "_blank", "noopener");
});

wineFilterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const selectedWineCategory = button.dataset.wineCategory;

    wineFilterButtons.forEach((item) => {
      item.classList.toggle("is-active", item === button);
    });

    wineCards.forEach((card) => {
      const matchesType = card.dataset.wineType === selectedWineCategory;
      const matchesOrigin = card.dataset.wineOrigin === selectedWineCategory;
      const shouldShow = selectedWineCategory === "todos" || matchesType || matchesOrigin;

      card.classList.toggle("is-hidden", !shouldShow);
    });
  });
});

faqButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const item = button.closest(".faq-item");
    const isOpen = item.classList.toggle("is-open");

    button.setAttribute("aria-expanded", String(isOpen));
    button.querySelector("span").textContent = isOpen ? "-" : "+";
  });
});

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const fieldsAreValid =
    contactName.value.trim() &&
    contactEmail.value.trim() &&
    contactPhone.value.trim() &&
    contactSubject.value.trim() &&
    contactMessage.value.trim();

  contactFormFeedback.classList.remove("success");

  if (!fieldsAreValid) {
    contactFormFeedback.textContent = "Preencha todos os campos para enviar sua mensagem.";
    return;
  }

  contactForm.reset();
  contactFormFeedback.textContent = "Mensagem enviada com sucesso! Em breve nossa equipe entrará em contato.";
  contactFormFeedback.classList.add("success");
});

window.addEventListener("resize", () => {
  if (window.innerWidth > 1060) {
    closeMobileMenu();
  }
});
