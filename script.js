const header = document.querySelector("[data-header]");
const navToggle = document.querySelector(".nav-toggle");
const nav = document.querySelector("#site-nav");
const searchInput = document.querySelector("[data-menu-search]");
const categoryList = document.querySelector("[data-category-list]");
const menuList = document.querySelector("[data-menu-list]");
const resultCount = document.querySelector("[data-result-count]");
const clearSearchButton = document.querySelector("[data-clear-search]");
const selectionCount = document.querySelector("[data-selection-count]");
const selectionItems = document.querySelector("[data-selection-items]");
const selectionTotal = document.querySelector("[data-selection-total]");
const clearSelectionButton = document.querySelector("[data-clear-selection]");
const modal = document.querySelector("[data-dish-modal]");
const modalTitle = document.querySelector("[data-dish-title]");
const modalCategory = document.querySelector("[data-dish-category]");
const modalDescription = document.querySelector("[data-dish-description]");
const modalTags = document.querySelector("[data-dish-tags]");
const modalPrice = document.querySelector("[data-dish-price]");
const addCurrentButton = document.querySelector("[data-add-current]");
const toast = document.querySelector("[data-toast]");

const priceFormatter = new Intl.NumberFormat("fr-FR", {
  style: "currency",
  currency: "EUR",
});

const categories = [
  { id: "midi", label: "Menu midi", note: "Hors week-end & jours fériés" },
  { id: "entrees", label: "Entrées", note: "Pour commencer" },
  { id: "tapas", label: "Tapas", note: "À partager" },
  { id: "ramen", label: "Ramen", note: "ラーメン" },
  { id: "curry", label: "Curry", note: "カレー" },
  { id: "desserts", label: "Desserts", note: "Finir doux" },
  { id: "softs", label: "Softs", note: "Sans alcool" },
  { id: "bieres", label: "Bières", note: "Japonaises" },
  { id: "cocktails", label: "Cocktails", note: "Avec alcool" },
  { id: "mocktails", label: "Mocktails", note: "Sans alcool" },
  { id: "sakes", label: "Sakés / liqueur", note: "Japon" },
  { id: "vins", label: "Vins", note: "12 cl / 50 cl" },
  { id: "thes", label: "Thés", note: "Chauds" },
];

const menuItems = [
  {
    id: "menu-ramen",
    category: "midi",
    name: "Menu Ramen",
    description: "2 gyozas + salade de chou, puis Ramen Tonkotsu ou Ramen Shoyu boeuf.",
    price: 16.5,
    tags: ["Midi", "Complet", "Ramen"],
    highlight: true,
  },
  {
    id: "menu-curry",
    category: "midi",
    name: "Menu curry",
    description: "2 gyozas + salade de chou, puis Curry karaage ou Curry boeuf.",
    price: 16.5,
    tags: ["Midi", "Complet", "Curry"],
    highlight: true,
  },
  {
    id: "gyoza-poulet",
    category: "entrees",
    name: "Gyoza poulet",
    description: "Gyoza au poulet, grillés à la perfection. Leur dorure parfaite vous fera fondre.",
    price: 7,
    tags: ["Grillé"],
  },
  {
    id: "gyoza-legumes",
    category: "entrees",
    name: "Gyoza légumes",
    description: "Gyoza aux légumes, grillés à la perfection. Leur dorure parfaite vous fera fondre.",
    price: 6.5,
    tags: ["Veggie", "Grillé"],
  },
  {
    id: "karaage",
    category: "entrees",
    name: "Karaage",
    description: "Un délicieux poulet frit à la japonaise, mariné dans un dashi fait maison.",
    price: 8.5,
    tags: ["Poulet frit"],
  },
  {
    id: "salade-chou",
    category: "entrees",
    name: "Salade de chou",
    description: "Salade croquante assaisonnée d'une vinaigrette japonaise.",
    price: 4,
    tags: ["Frais"],
  },
  {
    id: "edamame",
    category: "entrees",
    name: "Edamame",
    description: "Fèves de soja fraîches et croquantes saupoudrées de fleur de sel.",
    price: 5.5,
    tags: ["Veggie"],
  },
  {
    id: "ebi-fry",
    category: "entrees",
    name: "Ebi Fry",
    description: "Crevettes panées à la japonaise, frites à la perfection.",
    price: 9,
    tags: ["Crevettes"],
  },
  {
    id: "kare-pan",
    category: "tapas",
    name: "Karé pan",
    description: "Petit pain au curry moelleux et croustillant, accompagné de sauce okonomiyaki.",
    price: 8,
    tags: ["Curry"],
  },
  {
    id: "takoyaki-poulpe",
    category: "tapas",
    name: "Takoyaki poulpe",
    description: "Boulettes de poulpe moelleuses et savoureuses.",
    price: 7,
    tags: ["Poulpe"],
  },
  {
    id: "gyoza-special",
    category: "tapas",
    name: "Gyoza Spécial",
    description: "Délicieux gyozas frits, sauce mayonnaise et okonomiyaki.",
    price: 8.5,
    tags: ["Frit"],
  },
  {
    id: "kakiage",
    category: "tapas",
    name: "Kakiage",
    description: "Galettes de légumes frits, croustillantes et délicieuses.",
    price: 6.5,
    tags: ["Veggie", "Frit"],
  },
  {
    id: "hirata-boeuf",
    category: "tapas",
    name: "Hirata bun boeuf",
    description: "Bun moelleux garni de boeuf effiloché juteux.",
    price: 5,
    tags: ["Boeuf"],
  },
  {
    id: "hirata-karaage",
    category: "tapas",
    name: "Hirata bun karaage",
    description: "Bun moelleux garni de karaage et d'une mayonnaise spicy.",
    price: 5,
    tags: ["Karaage", "Spicy"],
  },
  {
    id: "tonkotsu-original",
    category: "ramen",
    name: "Tonkotsu original - オリジナル",
    description: "Bouillon onctueux de porc, 3 tranches de chashu de porc, demi-oeuf nitamago, chips de nori et cébette.",
    price: 15,
    tags: ["Porc", "Classique"],
  },
  {
    id: "shoyu-boeuf",
    category: "ramen",
    name: "Shoyu boeuf umami - 旨味牛肉",
    description: "Bouillon shoyu, mélange de 3 sauces soja japonaises, boeuf effiloché, onsen tamago au shichimi, chips nori et cébette.",
    price: 15,
    tags: ["Signature", "Boeuf"],
    highlight: true,
  },
  {
    id: "paitan-karaage",
    category: "ramen",
    name: "Paitan karaage - からあげ",
    description: "Bouillon riche de poulet, 5 pièces de karaage, demi-oeuf nitamago, 1 chips de nori et cébette.",
    price: 15,
    tags: ["Poulet", "Karaage"],
  },
  {
    id: "shoyu-veggie",
    category: "ramen",
    name: "Shoyu veggie lover - ベジタリアン",
    description: "Bouillon shoyu, shitakés sautés, edamames, kikuages sautés, demi-oeuf nitamago, chips de nori et cébette.",
    price: 14,
    tags: ["Veggie"],
  },
  {
    id: "paitan-chikin",
    category: "ramen",
    name: "Paitan chikin - チキン",
    description: "Bouillon riche de poulet, haut de cuisse de poulet, demi-oeuf nitamago, chips de nori et cébette.",
    price: 15,
    tags: ["Poulet"],
  },
  {
    id: "tonkotsu-chef",
    category: "ramen",
    name: "Tonkotsu original chef - オリジナルシェフ",
    description: "5 tranches de chashu de porc, 1 oeuf nitamago entier, 2 chips de nori, bambou menma et cébette.",
    price: 18,
    tags: ["Chef", "Porc"],
  },
  {
    id: "shoyu-boeuf-chef",
    category: "ramen",
    name: "Shoyu boeuf umami chef - 旨味牛シェフ",
    description: "+ de délicieux boeuf effiloché, onsen tamago au shichimi, 2 chips de nori, bambou menma et cébette.",
    price: 18,
    tags: ["Chef", "Signature"],
  },
  {
    id: "paitan-karaage-chef",
    category: "ramen",
    name: "Paitan karaage chef - シェフの唐揚げ",
    description: "7 pièces de karaage, 1 oeuf nitamago entier, 2 chips de nori, bambou menma et cébette.",
    price: 18,
    tags: ["Chef", "Karaage"],
  },
  {
    id: "shoyu-veggie-chef",
    category: "ramen",
    name: "Shoyu veggie lover chef - 野菜シェフ",
    description: "Plus de topping, + de love: 1 oeuf nitamago entier, bambou menma, 2 chips de nori et cébette.",
    price: 17,
    tags: ["Chef", "Veggie"],
  },
  {
    id: "paitan-chikin-chef",
    category: "ramen",
    name: "Paitan chikin chef - シェフのチキン",
    description: "+ de délicieux haut de cuisse de poulet, 1 oeuf nitamago entier, 2 chips de nori, bambou menma et cébette.",
    price: 18,
    tags: ["Chef", "Poulet"],
  },
  {
    id: "curry-tonkatsu",
    category: "curry",
    name: "Curry tonkatsu - 揚げ豚カレー",
    description: "Tonkatsu croustillant accompagné d'un curry savoureux.",
    price: 16,
    tags: ["Porc", "Croustillant"],
  },
  {
    id: "curry-karaage",
    category: "curry",
    name: "Curry karaage - からあげカレー",
    description: "Curry savoureux avec du karaage croustillant et juteux.",
    price: 16,
    tags: ["Karaage"],
  },
  {
    id: "curry-veggie",
    category: "curry",
    name: "Curry veggie - 野菜カレー",
    description: "Une galette de légumes kakiage, edamames et bambou menma.",
    price: 14,
    tags: ["Veggie"],
  },
  {
    id: "curry-boeuf",
    category: "curry",
    name: "Curry boeuf - ビーフカレー",
    description: "Curry de boeuf effiloché, un régal riche et épicé.",
    price: 16,
    tags: ["Boeuf", "Signature"],
    highlight: true,
  },
  {
    id: "curry-ebi-fry",
    category: "curry",
    name: "Curry ebi fry - エビカレー",
    description: "De succulentes crevettes frites, servies avec un curry riche et onctueux.",
    price: 17,
    tags: ["Crevettes"],
  },
  { id: "cheesecake-japonais", category: "desserts", name: "Cheesecake Japonais", description: "Maison Takumi - servi chaud.", price: 8, tags: ["Chaud"] },
  { id: "cheesecake-matcha", category: "desserts", name: "Cheesecake Matcha", description: "Cheesecake au Matcha.", price: 5.5, tags: ["Matcha"] },
  { id: "mochis-glaces", category: "desserts", name: "Mochis glacés - 2 pcs", description: "Matcha, yuzu, sésame noir ou vanille.", price: 6.5, tags: ["Glacé"] },
  { id: "daifuku", category: "desserts", name: "Daifuku", description: "Sakura haricots rouges, crème matcha ou sésame noir haricots rouges.", price: 4.5, tags: ["Japonais"] },
  { id: "coca", category: "softs", name: "Coca cola - 33 cl", description: "Boisson fraîche.", price: 4, tags: ["33 cl"] },
  { id: "coca-zero", category: "softs", name: "Coca cola zéro - 33 cl", description: "Boisson fraîche sans sucre.", price: 4, tags: ["33 cl"] },
  { id: "ice-tea", category: "softs", name: "Lipton ice tea - 33 cl", description: "Thé glacé.", price: 4, tags: ["33 cl"] },
  { id: "ramune-classique", category: "softs", name: "Ramune classique - 33 cl", description: "Limonade japonaise.", price: 5.5, tags: ["Japon"] },
  { id: "ramune-melon", category: "softs", name: "Ramune melon - 33 cl", description: "Limonade japonaise au melon.", price: 5.5, tags: ["Japon"] },
  { id: "evian", category: "softs", name: "Evian - 50 cl", description: "Eau plate.", price: 4, tags: ["50 cl"] },
  { id: "san-pellegrino", category: "softs", name: "San Pellegrino - 50 cl", description: "Eau pétillante.", price: 4, tags: ["50 cl"] },
  { id: "the-yuzu", category: "softs", name: "Thé glacé Yuzu maison - 33 cl", description: "Thé glacé maison au yuzu.", price: 5.5, tags: ["Maison"] },
  { id: "cafe", category: "softs", name: "Café", description: "Café chaud.", price: 3, tags: ["Chaud"] },
  { id: "asahi", category: "bieres", name: "Asahi 5% - 33 cl", description: "Bière japonaise.", price: 5, tags: ["33 cl"] },
  { id: "kirin", category: "bieres", name: "Kirin 5% - 33 cl", description: "Bière japonaise.", price: 5, tags: ["33 cl"] },
  { id: "blossom-tonic", category: "cocktails", name: "Blossom tonic - 25 cl", description: "Gin sakura, french tonic pamplemousse.", price: 12, tags: ["25 cl"] },
  { id: "yuzu-tonic", category: "cocktails", name: "Yuzu tonic - 25 cl", description: "Gin yuzu, french tonic, citron.", price: 12, tags: ["25 cl"] },
  { id: "umeshu-tonic", category: "cocktails", name: "Umeshu tonic - 25 cl", description: "Liqueur Umeshu, french tonic.", price: 12, tags: ["25 cl"] },
  { id: "high-ball", category: "cocktails", name: "High ball - 20 cl", description: "Whisky japonais, eau pétillante.", price: 11, tags: ["20 cl"] },
  { id: "bouquet-sakura", category: "mocktails", name: "Bouquet sakura - 25 cl", description: "Sakura, lychee, hibiscus, thé vert, eau pétillante.", price: 8, tags: ["25 cl"] },
  { id: "blue-lagoon", category: "mocktails", name: "Blue lagoon - 25 cl", description: "Curaçao, limonade, citron.", price: 8, tags: ["25 cl"] },
  { id: "sake-mio", category: "sakes", name: "Saké mio pétillant 5% - 15 cl", description: "Sucré, pétillant, doux, moelleux.", price: 14, tags: ["15 cl"] },
  { id: "sake-junmai", category: "sakes", name: "Saké Junmai 14,5% - 18 cl", description: "Notes florales et céréales, doux.", price: 12, tags: ["18 cl"] },
  { id: "sake-kaori", category: "sakes", name: "Saké kaori 14,5% - 18 cl", description: "Fruité, équilibré, rafraîchissant.", price: 14, tags: ["18 cl"] },
  { id: "liqueur-umeshu", category: "sakes", name: "Liqueur Umeshu 10% - 4 cl", description: "Prune, doux acidulé, rafraîchissant.", price: 4, tags: ["4 cl"] },
  { id: "vin-rouge", category: "vins", name: "Rouge - Côtes du Rhône", description: "Disponible en 12 cl ou 50 cl.", price: 6, priceLabel: "6 € / 21 €", from: true, tags: ["12 cl", "50 cl"] },
  { id: "vin-blanc", category: "vins", name: "Blanc - Sauvignon", description: "Disponible en 12 cl ou 50 cl.", price: 6, priceLabel: "6 € / 21 €", from: true, tags: ["12 cl", "50 cl"] },
  { id: "vin-rose", category: "vins", name: "Rosé - Côtes-de-Provence", description: "Disponible en 12 cl ou 50 cl.", price: 6, priceLabel: "6 € / 21 €", from: true, tags: ["12 cl", "50 cl"] },
  { id: "the-jasmin", category: "thes", name: "Thé Jasmin", description: "Thé chaud.", price: 4, tags: ["Chaud"] },
  { id: "the-oolong", category: "thes", name: "Thé oolong", description: "Thé chaud.", price: 4, tags: ["Chaud"] },
];

let activeCategory = "all";
let currentDishId = null;
const selected = new Map();

function updateHeaderState() {
  header.classList.toggle("is-scrolled", window.scrollY > 24);
}

function formatPrice(value) {
  return priceFormatter.format(value).replace(",00", "");
}

function getPriceLabel(item) {
  return item.priceLabel || formatPrice(item.price);
}

function getCategory(id) {
  return categories.find((category) => category.id === id);
}

function getItem(id) {
  return menuItems.find((item) => item.id === id);
}

function normalizeText(value) {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

function getFilteredItems() {
  const query = normalizeText(searchInput.value.trim());

  return menuItems.filter((item) => {
    const category = getCategory(item.category);
    const matchesCategory = activeCategory === "all" || item.category === activeCategory;
    const haystack = normalizeText(
      `${item.name} ${item.description} ${category.label} ${category.note} ${(item.tags || []).join(" ")}`,
    );
    return matchesCategory && (!query || haystack.includes(query));
  });
}

function renderCategories() {
  const buttons = [
    `<button class="category-button ${activeCategory === "all" ? "is-active" : ""}" type="button" data-category="all">
      Toute la carte <span>${menuItems.length}</span>
    </button>`,
    ...categories.map((category) => {
      const count = menuItems.filter((item) => item.category === category.id).length;
      return `<button class="category-button ${activeCategory === category.id ? "is-active" : ""}" type="button" data-category="${category.id}">
        ${category.label} <span>${count}</span>
      </button>`;
    }),
  ];

  categoryList.innerHTML = buttons.join("");

  document.querySelectorAll("[data-category-filter]").forEach((button) => {
    button.classList.toggle("is-active", button.dataset.categoryFilter === activeCategory);
  });
}

function renderMenu() {
  const filteredItems = getFilteredItems();
  resultCount.textContent = `${filteredItems.length} élément${filteredItems.length > 1 ? "s" : ""} affiché${filteredItems.length > 1 ? "s" : ""}`;
  clearSearchButton.hidden = !searchInput.value.trim();

  const sections = categories
    .map((category) => {
      const items = filteredItems.filter((item) => item.category === category.id);
      if (!items.length) return "";

      const cards = items
        .map(
          (item) => `
            <button class="dish-card ${item.highlight ? "is-featured" : ""}" type="button" data-dish-id="${item.id}">
              <div>
                <p class="menu-label">${category.label}</p>
                <h4>${item.name}</h4>
                <p>${item.description}</p>
                <div class="dish-tags">
                  ${(item.tags || []).map((tag) => `<span>${tag}</span>`).join("")}
                </div>
              </div>
              <div>
                <strong>${getPriceLabel(item)}</strong>
                <span class="add-dish">+</span>
              </div>
            </button>
          `,
        )
        .join("");

      return `
        <section class="menu-group" id="category-${category.id}">
          <div class="menu-group-header">
            <div>
              <h3>${category.label}</h3>
              <p>${category.note}</p>
            </div>
            <span>${items.length}</span>
          </div>
          <div class="dish-grid">${cards}</div>
        </section>
      `;
    })
    .join("");

  menuList.innerHTML = sections || `<div class="empty-state">Aucun plat trouvé. Essaie une autre recherche.</div>`;
  renderCategories();
}

function renderSelection() {
  const entries = [...selected.entries()];
  const itemCount = entries.reduce((total, [, qty]) => total + qty, 0);
  const total = entries.reduce((sum, [id, qty]) => sum + getItem(id).price * qty, 0);
  const hasFromPrice = entries.some(([id]) => getItem(id).from);

  selectionCount.textContent = itemCount
    ? `${itemCount} élément${itemCount > 1 ? "s" : ""}`
    : "Aucun plat";
  selectionTotal.textContent = itemCount
    ? `${hasFromPrice ? "à partir de " : ""}${formatPrice(total)}`
    : "0 €";

  if (!entries.length) {
    selectionItems.innerHTML = "<p>Ajoute un plat pour préparer ton repas.</p>";
    return;
  }

  selectionItems.innerHTML = entries
    .map(([id, qty]) => {
      const item = getItem(id);
      return `
        <div class="selection-row">
          <div>
            <strong>${item.name}</strong>
            <small>${getPriceLabel(item)}</small>
          </div>
          <div class="qty-controls" aria-label="Quantité pour ${item.name}">
            <button type="button" data-decrease="${item.id}" aria-label="Retirer ${item.name}">-</button>
            <span>${qty}</span>
            <button type="button" data-increase="${item.id}" aria-label="Ajouter ${item.name}">+</button>
          </div>
        </div>
      `;
    })
    .join("");
}

function setActiveCategory(categoryId) {
  activeCategory = categoryId;
  renderMenu();
}

function addItem(id) {
  selected.set(id, (selected.get(id) || 0) + 1);
  renderSelection();
  showToast(`${getItem(id).name} ajouté à ta sélection.`);
}

function decreaseItem(id) {
  const qty = selected.get(id) || 0;
  if (qty <= 1) {
    selected.delete(id);
  } else {
    selected.set(id, qty - 1);
  }
  renderSelection();
}

function openDish(id) {
  const item = getItem(id);
  const category = getCategory(item.category);
  currentDishId = id;

  modalCategory.textContent = category.label;
  modalTitle.textContent = item.name;
  modalDescription.textContent = item.description;
  modalPrice.textContent = getPriceLabel(item);
  modalTags.innerHTML = (item.tags || []).map((tag) => `<span>${tag}</span>`).join("");
  modal.hidden = false;
  addCurrentButton.focus();
}

function closeDish() {
  modal.hidden = true;
  currentDishId = null;
}

let toastTimer;
function showToast(message) {
  clearTimeout(toastTimer);
  toast.textContent = message;
  toast.hidden = false;
  toastTimer = setTimeout(() => {
    toast.hidden = true;
  }, 2200);
}

window.addEventListener("scroll", updateHeaderState, { passive: true });
updateHeaderState();

navToggle.addEventListener("click", () => {
  const isOpen = navToggle.getAttribute("aria-expanded") === "true";
  navToggle.setAttribute("aria-expanded", String(!isOpen));
  header.classList.toggle("is-open", !isOpen);
});

nav.addEventListener("click", (event) => {
  if (event.target.tagName !== "A") return;
  navToggle.setAttribute("aria-expanded", "false");
  header.classList.remove("is-open");
});

searchInput.addEventListener("input", renderMenu);

clearSearchButton.addEventListener("click", () => {
  searchInput.value = "";
  searchInput.focus();
  renderMenu();
});

clearSelectionButton.addEventListener("click", () => {
  selected.clear();
  renderSelection();
});

document.addEventListener("click", (event) => {
  const categoryButton = event.target.closest("[data-category]");
  const quickFilter = event.target.closest("[data-category-filter]");
  const dishCard = event.target.closest("[data-dish-id]");
  const increaseButton = event.target.closest("[data-increase]");
  const decreaseButton = event.target.closest("[data-decrease]");
  const modalClose = event.target.closest("[data-close-modal]");
  const jumpCategory = event.target.closest("[data-jump-category]");

  if (categoryButton) {
    setActiveCategory(categoryButton.dataset.category);
    return;
  }

  if (quickFilter) {
    setActiveCategory(quickFilter.dataset.categoryFilter);
    return;
  }

  if (jumpCategory) {
    event.preventDefault();
    setActiveCategory(jumpCategory.dataset.jumpCategory);
    document.querySelector("#menu").scrollIntoView({ behavior: "smooth" });
    return;
  }

  if (dishCard) {
    openDish(dishCard.dataset.dishId);
    return;
  }

  if (increaseButton) {
    addItem(increaseButton.dataset.increase);
    return;
  }

  if (decreaseButton) {
    decreaseItem(decreaseButton.dataset.decrease);
    return;
  }

  if (modalClose) {
    closeDish();
  }
});

addCurrentButton.addEventListener("click", () => {
  if (!currentDishId) return;
  addItem(currentDishId);
  closeDish();
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !modal.hidden) {
    closeDish();
  }
});

renderMenu();
renderSelection();
