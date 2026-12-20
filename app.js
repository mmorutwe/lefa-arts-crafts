const config = window.SAN_CRAFTS_CONFIG;

const originalProducts = [
  {
    id: "necklace-ostrich-eggshell-tassel",
    name: "Ostrich Eggshell Tassel Necklace",
    category: "beadwork",
    categoryLabel: "Beadwork",
    price: 650,
    description: "A long handwoven ostrich eggshell necklace with earthy geometric accents and rich brown tassel ends.",
    palette: "sunset",
    badge: "Featured",
    images: [
      "assets/ostrich-eggshell-tassel-necklace-detail.jpg",
      "assets/ostrich-eggshell-tassel-necklace-styled.jpg",
    ],
  },
  {
    id: "choker-natural-roll",
    name: "Natural Rolled Ostrich Eggshell Choker",
    category: "beadwork",
    categoryLabel: "Beadwork",
    price: 650,
    description: "A close-fitting handwoven choker with softly rolled ostrich eggshell beadwork and subtle natural accents.",
    palette: "earth",
    images: ["assets/rolled-ostrich-eggshell-choker-natural.jpg"],
  },
  {
    id: "choker-earth-stripe",
    name: "Earth-Stripe Rolled Ostrich Eggshell Choker",
    category: "beadwork",
    categoryLabel: "Beadwork",
    price: 650,
    description: "A rolled ostrich eggshell choker patterned with warm earthy stripes for a bold, natural finish.",
    palette: "earth",
    images: ["assets/rolled-ostrich-eggshell-choker-earth-stripe.jpg"],
  },
  {
    id: "choker-spiral-stripe",
    name: "Spiral-Stripe Rolled Ostrich Eggshell Choker",
    category: "beadwork",
    categoryLabel: "Beadwork",
    price: 650,
    description: "A handwoven rolled ostrich eggshell choker featuring a flowing spiral stripe pattern in natural earth tones.",
    palette: "earth",
    images: ["assets/rolled-ostrich-eggshell-choker-spiral-stripe.jpg"],
  },
  {
    id: "basket-earth",
    name: "Earth Weave Basket",
    category: "woven",
    categoryLabel: "Woven",
    price: 580,
    description: "A small decorative basket with a natural, structured weave.",
    palette: "earth",
  },
  {
    id: "wall-disc",
    name: "Desert Pattern Wall Disc",
    category: "decor",
    categoryLabel: "Home decor",
    price: 690,
    description: "Textured wall art designed to bring warmth to quiet spaces.",
    palette: "desert",
  },
  {
    id: "bracelet-stack",
    name: "Ostrich Eggshell Hand Bracelet",
    category: "beadwork",
    categoryLabel: "Beadwork",
    price: 420,
    description: "A handwoven bracelet crafted with ostrich eggshell beads, finished with earthy brown accents and a button-and-loop closure.",
    palette: "night",
    images: ["assets/ostrich-eggshell-bracelet-worn.jpg"],
  },
  {
    id: "bracelet-chevron",
    name: "Ostrich Eggshell Chevron Bracelet",
    category: "beadwork",
    categoryLabel: "Beadwork",
    price: 420,
    description: "A handwoven ostrich eggshell bracelet with a textured chevron pattern, earthy brown details and a button-and-loop closure.",
    palette: "earth",
    images: [
      "assets/ostrich-eggshell-chevron-bracelet-worn.jpg",
      "assets/ostrich-eggshell-chevron-bracelet-detail.jpg",
    ],
  },
  {
    id: "bracelet-centre-band",
    name: "Ostrich Eggshell Centre-Band Bracelet",
    category: "beadwork",
    categoryLabel: "Beadwork",
    price: 420,
    description: "A handwoven ostrich eggshell bracelet featuring a bold earthy brown centre band and a button-and-loop closure.",
    palette: "earth",
    images: [
      "assets/ostrich-eggshell-centre-band-bracelet-worn.jpg",
      "assets/ostrich-eggshell-centre-band-bracelet-detail.jpg",
    ],
  },
  {
    id: "bracelet-earth-stripe",
    name: "Ostrich Eggshell Earth-Stripe Bracelet",
    category: "beadwork",
    categoryLabel: "Beadwork",
    price: 420,
    description: "A handwoven ostrich eggshell bracelet accented with warm brown stripes and finished with a button-and-loop closure.",
    palette: "earth",
    images: [
      "assets/ostrich-eggshell-earth-stripe-bracelet-worn.jpg",
      "assets/ostrich-eggshell-earth-stripe-bracelet-detail.jpg",
    ],
  },
  {
    id: "bracelet-natural-weave",
    name: "Ostrich Eggshell Natural Weave Bracelet",
    category: "beadwork",
    categoryLabel: "Beadwork",
    price: 420,
    description: "A naturally elegant handwoven ostrich eggshell bracelet with an uninterrupted cream-toned weave and a button-and-loop closure.",
    palette: "earth",
    images: [
      "assets/ostrich-eggshell-natural-weave-bracelet-worn.jpg",
      "assets/ostrich-eggshell-natural-weave-bracelet-detail.jpg",
    ],
  },
  {
    id: "bracelet-earth-block",
    name: "Ostrich Eggshell Earth-Block Bracelet",
    category: "beadwork",
    categoryLabel: "Beadwork",
    price: 420,
    description: "A handwoven ostrich eggshell bracelet patterned with alternating cream and earthy brown blocks, finished with a button-and-loop closure.",
    palette: "earth",
    images: [
      "assets/ostrich-eggshell-earth-block-bracelet-worn.jpg",
      "assets/ostrich-eggshell-earth-block-bracelet-detail.jpg",
    ],
  },
  {
    id: "bracelet-twin-accent",
    name: "Ostrich Eggshell Twin-Accent Bracelet",
    category: "beadwork",
    categoryLabel: "Beadwork",
    price: 420,
    description: "A handwoven ostrich eggshell bracelet with two understated earthy brown accents and a button-and-loop closure.",
    palette: "earth",
    images: [
      "assets/ostrich-eggshell-twin-accent-bracelet-worn.jpg",
      "assets/ostrich-eggshell-twin-accent-bracelet-detail.jpg",
    ],
  },
  {
    id: "cuff-mosaic",
    name: "Ostrich Eggshell Mosaic Cuff",
    category: "beadwork",
    categoryLabel: "Beadwork",
    price: 420,
    description: "A wide ostrich eggshell cuff with a softly varied mosaic of natural cream and sand tones.",
    palette: "earth",
    images: ["assets/ostrich-eggshell-mosaic-cuff.jpg"],
  },
  {
    id: "cuff-natural",
    name: "Ostrich Eggshell Natural Cuff",
    category: "beadwork",
    categoryLabel: "Beadwork",
    price: 420,
    description: "A wide handwoven ostrich eggshell cuff in clean natural tones, finished with a button-and-loop closure.",
    palette: "earth",
    images: ["assets/ostrich-eggshell-natural-cuff.jpg"],
  },
  {
    id: "cuff-classic-grid",
    name: "Ostrich Eggshell Classic Grid Cuff",
    category: "beadwork",
    categoryLabel: "Beadwork",
    price: 420,
    description: "A structured ostrich eggshell cuff with a precise grid weave and an understated natural finish.",
    palette: "earth",
    images: ["assets/ostrich-eggshell-classic-grid-cuff.jpg"],
  },
  {
    id: "cuff-organic-weave",
    name: "Ostrich Eggshell Organic Weave Cuff",
    category: "beadwork",
    categoryLabel: "Beadwork",
    price: 420,
    description: "A handwoven ostrich eggshell cuff celebrating subtle variations in natural bead colour and texture.",
    palette: "earth",
    images: ["assets/ostrich-eggshell-organic-weave-cuff.jpg"],
  },
  {
    id: "cuff-crossroads",
    name: "Ostrich Eggshell Crossroads Cuff",
    category: "beadwork",
    categoryLabel: "Beadwork",
    price: 420,
    description: "A wide ostrich eggshell cuff featuring an intersecting earthy brown geometric pattern.",
    palette: "earth",
    images: ["assets/ostrich-eggshell-crossroads-cuff.jpg"],
  },
  {
    id: "cuff-four-block",
    name: "Ostrich Eggshell Four-Block Cuff",
    category: "beadwork",
    categoryLabel: "Beadwork",
    price: 420,
    description: "A handwoven ostrich eggshell cuff detailed with four evenly spaced earthy brown blocks.",
    palette: "earth",
    images: ["assets/ostrich-eggshell-four-block-cuff.jpg"],
  },
  {
    id: "cuff-earth-bar",
    name: "Ostrich Eggshell Earth-Bar Cuff",
    category: "beadwork",
    categoryLabel: "Beadwork",
    price: 420,
    description: "A bold ostrich eggshell cuff patterned with layered earthy brown bars across a natural cream weave.",
    palette: "earth",
    images: ["assets/ostrich-eggshell-earth-bar-cuff.jpg"],
  },
  {
    id: "cuff-earth-dash",
    name: "Ostrich Eggshell Earth-Dash Cuff",
    category: "beadwork",
    categoryLabel: "Beadwork",
    price: 420,
    description: "A streamlined ostrich eggshell cuff with a sequence of understated earthy brown dash accents.",
    palette: "earth",
    images: ["assets/ostrich-eggshell-earth-dash-cuff.jpg"],
  },
  {
    id: "cuff-leather-trim",
    name: "Leather-Trim Ostrich Eggshell Cuff",
    category: "beadwork",
    categoryLabel: "Beadwork",
    price: 420,
    description: "A handwoven ostrich eggshell cuff with geometric earth-tone accents, finished with genuine leather end straps and a button closure.",
    palette: "earth",
    images: ["assets/leather-trim-ostrich-eggshell-cuff.jpg"],
  },
  {
    id: "cuff-triple-diamond",
    name: "Ostrich Eggshell Triple-Diamond Cuff",
    category: "beadwork",
    categoryLabel: "Beadwork",
    price: 420,
    description: "A wide handwoven ostrich eggshell cuff featuring three warm earth-tone diamond motifs and a button-and-loop closure.",
    palette: "earth",
    images: ["assets/ostrich-eggshell-triple-diamond-cuff.jpg"],
  },
  {
    id: "cuff-leather-dotted",
    name: "Leather-Trim Ostrich Eggshell Dotted Cuff",
    category: "beadwork",
    categoryLabel: "Beadwork",
    price: 420,
    description: "A handwoven ostrich eggshell cuff with subtle earth-tone dot accents, genuine leather end straps and a button closure.",
    palette: "earth",
    images: ["assets/leather-trim-ostrich-eggshell-dotted-cuff.jpg"],
  },
  {
    id: "cuff-leather-circle-motif",
    name: "Leather-Trim Ostrich Eggshell Circle-Motif Cuff",
    category: "beadwork",
    categoryLabel: "Beadwork",
    price: 420,
    description: "A handwoven ostrich eggshell cuff with repeating earth-tone circle motifs, genuine leather end straps and a button closure.",
    palette: "earth",
    images: ["assets/leather-trim-ostrich-eggshell-circle-motif-cuff.jpg"],
  },
  {
    id: "gift-keyrings",
    name: "Beaded Keyring Pair",
    category: "gifts",
    categoryLabel: "Gifts",
    price: 160,
    description: "A colourful pair of small handmade keepsakes.",
    palette: "berry",
  },
  {
    id: "woven-tray",
    name: "Ochre Woven Tray",
    category: "woven",
    categoryLabel: "Woven",
    price: 510,
    description: "A shallow display tray with a bold concentric pattern.",
    palette: "ochre",
  },
  {
    id: "decor-vessel",
    name: "Painted Decorative Vessel",
    category: "decor",
    categoryLabel: "Home decor",
    price: 760,
    description: "An expressive decorative vessel for a shelf or table.",
    palette: "clay",
    badge: "One of a kind",
  },
  {
    id: "gift-set",
    name: "Small Celebration Gift Set",
    category: "gifts",
    categoryLabel: "Gifts",
    price: 350,
    description: "A ready-to-gift combination of small handcrafted pieces.",
    palette: "sage",
  },
];

// Pilot: publish only items matched to original photographs supplied by the owner.
const photoMap = {
  "choker-spiral-stripe": ["IMG_0705", "IMG_0703"],
  "bracelet-earth-stripe": ["IMG_0702", "IMG_0701"],
  "cuff-triple-diamond": ["IMG_0700"],
};
const products = originalProducts.filter(p => photoMap[p.id]).map(p => ({...p,
 category: p.id.startsWith("choker") ? "necklaces" : p.id.startsWith("bracelet") ? "bracelets" : "cuffs",
 categoryLabel: p.id.startsWith("choker") ? "Necklaces" : p.id.startsWith("bracelet") ? "Bracelets" : "Cuffs",
 images: photoMap[p.id].map(n => `assets/original-${n}.jpg`)
}));
// Neutral product description until precise design and material details are confirmed.
products.push({id:"original-wide-cuff", name:"Wide Beaded Cuff", category:"cuffs",categoryLabel:"Cuffs",price:420,description:"Ivory-toned disc beads with dark brown accents and a brown inner strap.",images:["assets/original-IMG_0651.jpg","assets/original-IMG_0652.jpg"]});
products.find(p=>p.id==="cuff-triple-diamond").name="Geometric Beaded Bracelet";
Object.assign(products.find(p=>p.id==="cuff-triple-diamond"),{category:"bracelets",categoryLabel:"Bracelets",description:"Ivory and earth-tone beadwork with a geometric pattern and loop closure."});
// Additional original-photo products; prices are provisional, not confirmed.
products.push(...[
  {
    "id": "double-strand-necklace",
    "name": "Double-Strand Heritage Necklace",
    "category": "necklaces",
    "categoryLabel": "Necklaces",
    "price": 650,
    "description": "Two strands of ivory-toned disc beads, with contrasting angular brown and cream accents along the lower strand.",
    "images": [
      "assets/ngwao-double-strand-necklace.jpg"
    ]
  },
  {
    "id": "leather-earth-band",
    "name": "Earth Stripe Leather-Trim Bracelet",
    "category": "bracelets",
    "categoryLabel": "Bracelets",
    "price": 420,
    "description": "Ivory-toned woven beadwork with two sets of brown stripes and contrasting brown end tabs.",
    "images": [
      "assets/ngwao-leather-band-angle.jpg",
      "assets/ngwao-leather-band-detail.jpg",
      "assets/ngwao-leather-band-overhead.jpg",
      "assets/ngwao-leather-band-side.jpg"
    ]
  },
  {
    "id": "dot-pattern-bracelet",
    "name": "Earth Dot Beaded Bracelet",
    "category": "bracelets",
    "categoryLabel": "Bracelets",
    "price": 420,
    "description": "A flat ivory-toned beaded band with repeating dark brown motifs and a button-and-loop fastening.",
    "images": [
      "assets/ngwao-dot-bracelet-overhead.jpg",
      "assets/ngwao-dot-bracelet-angle.jpg",
      "assets/ngwao-dot-bracelet-side.jpg"
    ]
  },
  {
    "id": "woven-spiral-piece",
    "name": "Ivory & Earth Woven Beadwork",
    "category": "bracelets",
    "categoryLabel": "Bracelets",
    "price": 420,
    "description": "Interlocking ivory-toned beads with brown accents and a disc-button closure. Fit and dimensions to be confirmed.",
    "images": [
      "assets/ngwao-woven-spiral-detail.jpg",
      "assets/ngwao-woven-spiral-on-tray.jpg",
      "assets/ngwao-woven-spiral-on-wood.jpg"
    ]
  },
  {
    "id": "brown-tie-cuff",
    "name": "Heritage Tie Cuff",
    "category": "cuffs",
    "categoryLabel": "Cuffs",
    "price": 420,
    "description": "A broad ivory-toned beaded piece with brown accents and a brown tie fastening. Exact dimensions to be confirmed.",
    "images": [
      "assets/ngwao-tie-cuff.jpg"
    ]
  }
]);
products.sort((a,b)=>["necklaces","bracelets","cuffs"].indexOf(a.category)-["necklaces","bracelets","cuffs"].indexOf(b.category));

const state = {
  filter: "all",
  featured: true,
  savedOnly: false,
  saved: loadSaved(),
  search: "",
  basket: loadBasket(),
};

const elements = {
  grid: document.querySelector("#productGrid"),
  catalogueCount: document.querySelector("#catalogueCount"),
  emptyState: document.querySelector("#emptyState"),
  filterList: document.querySelector("#filterList"),
  searchInput: document.querySelector("#searchInput"),
  basketButton: document.querySelector("#basketButton"),
  basketCount: document.querySelector("#basketCount"),
  basketDrawer: document.querySelector("#basketDrawer"),
  drawerBackdrop: document.querySelector("#drawerBackdrop"),
  closeBasketButton: document.querySelector("#closeBasketButton"),
  basketItems: document.querySelector("#basketItems"),
  basketEmpty: document.querySelector("#basketEmpty"),
  basketFooter: document.querySelector("#basketFooter"),
  basketTotal: document.querySelector("#basketTotal"),
  sendEnquiryButton: document.querySelector("#sendEnquiryButton"),
  clearBasketButton: document.querySelector("#clearBasketButton"),
  toast: document.querySelector("#toast"),
};

// Browser storage is untrusted; accept only known product IDs and bounded integer quantities.
function loadSaved() {
  try {
    const value = JSON.parse(localStorage.getItem("ngwao-saved") || "[]");
    return Array.isArray(value) ? [...new Set(value.filter(id => products.some(p => p.id === id)))] : [];
  } catch { return []; }
}
function loadBasket() {
  const basket = Object.create(null);
  try {
    const value = JSON.parse(localStorage.getItem("san-crafts-basket") || "{}");
    if (!value || typeof value !== "object" || Array.isArray(value)) return basket;
    for (const [id, quantity] of Object.entries(value)) {
      if (products.some(p => p.id === id) && Number.isSafeInteger(quantity) && quantity > 0 && quantity <= 99) basket[id] = quantity;
    }
  } catch { /* Storage unavailable or malformed. */ }
  return basket;
}
function persist(key, value) {
  try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* Continue in memory. */ }
}
function saveBasket() { persist("san-crafts-basket", state.basket); }

function formatMoney(value) {
  return new Intl.NumberFormat(config.locale, {
    style: "currency",
    currency: config.currency,
    maximumFractionDigits: 0,
  }).format(value);
}

function productArtwork(product) {
  if (product.images?.length) {
    return `
      <div class="product-art product-photo">
        <img src="${product.images[0]}" alt="${product.name}" loading="lazy">
        ${
          product.images[1]
            ? `<img class="product-photo-alt" src="${product.images[1]}" alt="${product.name}, alternate view" loading="lazy">`
            : ""
        }
      </div>
    `;
  }

  return `
    <div class="product-art art-${product.palette}" aria-hidden="true">
      <span class="art-shape shape-a"></span>
      <span class="art-shape shape-b"></span>
      <span class="art-shape shape-c"></span>
      <span class="art-pattern"></span>
    </div>
  `;
}

function filteredProducts() {
  const query = state.search.trim().toLowerCase();
  const featuredIds = ["choker-spiral-stripe","bracelet-earth-stripe","cuff-triple-diamond","original-wide-cuff","brown-tie-cuff"];
  const source = state.featured ? featuredIds.map(id=>products.find(p=>p.id===id)).filter(Boolean) : products;
  return source.filter((product) => {
    if(state.savedOnly && !state.saved.includes(product.id)) return false;
    const categoryMatches = state.filter === "all" || product.category === state.filter;
    const searchMatches =
      !query ||
      product.name.toLowerCase().includes(query) ||
      product.description.toLowerCase().includes(query) ||
      product.categoryLabel.toLowerCase().includes(query);
    return categoryMatches && searchMatches;
  });
}

function renderProducts() {
  const visibleProducts = filteredProducts();
  elements.catalogueCount.textContent = `${visibleProducts.length} ${
    visibleProducts.length === 1 ? "piece" : "pieces"
  }`;
  elements.emptyState.hidden = visibleProducts.length !== 0;

  elements.grid.innerHTML = visibleProducts
    .map(
      (product) => `
        <article class="product-card">
          <div class="product-visual">
            <button class="photo-open" type="button" data-detail="${product.id}" aria-label="View ${product.name}">${productArtwork(product)}</button>
            <button type="button" class="save-product ${state.saved.includes(product.id)?"saved":""}" data-save="${product.id}" aria-label="Save ${product.name}" aria-pressed="${state.saved.includes(product.id)}">${state.saved.includes(product.id)?"♥":"♡"}</button>
          </div>
          <div class="product-info">
            <p class="product-category">${product.categoryLabel}</p>
            <h3>${product.name}</h3>
            <p>${product.description}</p>
            <div class="product-bottom">
              <strong>${formatMoney(product.price)}</strong>
              <button class="add-button" type="button" data-add-product="${product.id}">
                <span aria-hidden="true">🛒</span> Add to Cart
              </button>
            </div>
          </div>
        </article>
      `
    )
    .join("");
}

function basketEntries() {
  return Object.entries(state.basket)
    .map(([id, quantity]) => ({
      product: products.find((product) => product.id === id),
      quantity,
    }))
    .filter((entry) => entry.product && entry.quantity > 0);
}

function renderBasket() {
  const entries = basketEntries();
  const itemCount = entries.reduce((sum, entry) => sum + entry.quantity, 0);
  const total = entries.reduce(
    (sum, entry) => sum + entry.product.price * entry.quantity,
    0
  );

  elements.basketCount.textContent = itemCount;
  elements.basketEmpty.hidden = entries.length !== 0;
  elements.basketFooter.hidden = entries.length === 0;
  elements.basketTotal.textContent = formatMoney(total);

  elements.basketItems.innerHTML = entries
    .map(
      ({ product, quantity }) => `
        <article class="basket-item">
          ${productArtwork(product)}
          <div>
            <p>${product.categoryLabel}</p>
            <h3>${product.name}</h3>
            <strong>${formatMoney(product.price)}</strong>
            <div class="quantity-controls" aria-label="Quantity for ${product.name}">
              <button type="button" data-decrease="${product.id}" aria-label="Decrease quantity">−</button>
              <span>${quantity}</span>
              <button type="button" data-increase="${product.id}" aria-label="Increase quantity">+</button>
              <button class="remove-button" type="button" data-remove="${product.id}">Remove</button>
            </div>
          </div>
        </article>
      `
    )
    .join("");
}

function updateQuantity(productId, change) {
  if (!products.some(p => p.id === productId)) return;
  const current = state.basket[productId] || 0;
  const next = Math.min(99, current + change);
  if (next <= 0) {
    delete state.basket[productId];
  } else {
    state.basket[productId] = next;
  }
  saveBasket();
  renderBasket();
}

function addToBasket(productId) {
  if (!products.some(p => p.id === productId)) return;
  state.basket[productId] = Math.min(99, (state.basket[productId] || 0) + 1);
  saveBasket();
  renderBasket();
  showToast("Added to your enquiry basket");
}

function openBasket() {
  elements.drawerBackdrop.hidden = false;
  requestAnimationFrame(() => {
    elements.drawerBackdrop.classList.add("visible");
    elements.basketDrawer.classList.add("open");
  });
  elements.basketDrawer.setAttribute("aria-hidden", "false");
  document.body.classList.add("drawer-open");
  elements.closeBasketButton.focus();
}

function closeBasket() {
  elements.drawerBackdrop.classList.remove("visible");
  elements.basketDrawer.classList.remove("open");
  elements.basketDrawer.setAttribute("aria-hidden", "true");
  document.body.classList.remove("drawer-open");
  setTimeout(() => {
    elements.drawerBackdrop.hidden = true;
  }, 250);
}

function showToast(message) {
  elements.toast.textContent = message;
  elements.toast.classList.add("show");
  clearTimeout(showToast.timeout);
  showToast.timeout = setTimeout(() => elements.toast.classList.remove("show"), 2200);
}

function createWhatsAppUrl(message) {
  return `https://wa.me/${config.whatsappNumber}?text=${encodeURIComponent(message)}`;
}


function createEmailUrl(message) {
  return `mailto:${config.email}?subject=${encodeURIComponent(
    "Ngwao Boswa Enquiry"
  )}&body=${encodeURIComponent(message)}`;
}

function sendEnquiry(channel = "email") {
  const entries = basketEntries();
  if (!entries.length) return;
  if (channel === "whatsapp" && !contactReady()) return;

  const lines = entries.map(
    ({ product, quantity }, index) =>
      `${index + 1}. ${product.name} x${quantity} — ${formatMoney(product.price * quantity)}`
  );
  const total = entries.reduce(
    (sum, entry) => sum + entry.product.price * entry.quantity,
    0
  );
  const message = [
    `Hello ${config.businessName},`,
    "",
    "I would like to enquire about these pieces:",
    ...lines,
    "",
    `Estimated item total: ${formatMoney(total)}`,
    "",
    "Please confirm availability, delivery or collection, and payment details. Thank you.",
  ].join("\n");

  if (channel === "whatsapp") {
    window.open(createWhatsAppUrl(message), "_blank", "noopener,noreferrer");
  } else {
    closeBasket();
    openEnquiryForm(message);
  }
}

function contactReady(){ return /^\d{8,15}$/.test(config.whatsappNumber) && config.whatsappNumber !== "27000000000"; }

function applyBusinessConfig() {
  document.querySelectorAll("[data-business-name]").forEach(element => {
    element.textContent = config.businessName;
  });

  const message =
    `Hello ${config.businessName}, I would like to ask about your arts and crafts catalogue.`;

  const email = document.querySelector("#footerEmail");
  email.textContent = config.email;
  email.href = `mailto:${config.email}`;

  document.querySelector("#generalEmailLink").href =
    createEmailUrl(message);

  const whatsapp = document.querySelector("#generalWhatsAppLink");
  whatsapp.hidden = !contactReady();

  if (contactReady()) {
    whatsapp.href = createWhatsAppUrl(message);
  }

  const phone = document.querySelector("#footerPhone");
  phone.textContent = config.phoneDisplay;
  phone.hidden = !contactReady() || !config.phoneDisplay;

  if (!phone.hidden) {
    phone.href = `tel:+${config.whatsappNumber}`;
  }

  document.querySelector("#sendWhatsAppButton").hidden =
    !contactReady();

  document.querySelector("#year").textContent =
    new Date().getFullYear();
}

elements.filterList.addEventListener("click", (event) => {
  const button = event.target.closest("[data-filter]");
  if (!button) return;
  state.featured=false; state.savedOnly=false; document.querySelector("#catalogueTools").hidden=false; document.querySelector("#collectionTitle").textContent="Shop the Collection";
  state.filter = button.dataset.filter;
  document.querySelectorAll(".filter").forEach((filter) => {
    filter.classList.toggle("active", filter === button);
  });
  renderProducts();
});

elements.searchInput.addEventListener("input", (event) => {
  state.search = event.target.value;
  renderProducts();
});

elements.grid.addEventListener("click", (event) => {
  const save=event.target.closest("[data-save]"); if(save){const id=save.dataset.save; state.saved=state.saved.includes(id)?state.saved.filter(x=>x!==id):[...state.saved,id];persist("ngwao-saved",state.saved);renderProducts();return;}
  const button = event.target.closest("[data-add-product]");
  if (button) addToBasket(button.dataset.addProduct);
  const detail = event.target.closest("[data-detail]");
  if(detail) openDetail(detail.dataset.detail);
});

elements.basketItems.addEventListener("click", (event) => {
  const increase = event.target.closest("[data-increase]");
  const decrease = event.target.closest("[data-decrease]");
  const remove = event.target.closest("[data-remove]");

  if (increase) updateQuantity(increase.dataset.increase, 1);
  if (decrease) updateQuantity(decrease.dataset.decrease, -1);
  if (remove) {
    delete state.basket[remove.dataset.remove];
    saveBasket();
    renderBasket();
  }
});

elements.basketButton.addEventListener("click", openBasket);
elements.closeBasketButton.addEventListener("click", closeBasket);
elements.drawerBackdrop.addEventListener("click", closeBasket);
elements.sendEnquiryButton.addEventListener("click", () => sendEnquiry("email"));
document.querySelector("#sendWhatsAppButton").addEventListener(
  "click", () => sendEnquiry("whatsapp")
);
elements.clearBasketButton.addEventListener("click", () => {
  state.basket = Object.create(null);
  saveBasket();
  renderBasket();
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeBasket();
});

applyBusinessConfig();
renderProducts();
renderBasket();

const dialog=document.querySelector('#productDialog');
function openDetail(id){const p=products.find(x=>x.id===id); if(!p)return; document.querySelector('#productDetail').innerHTML=`<div class="detail-gallery"><img id="detailImage" src="${p.images[0]}" alt="${p.name}"><div class="detail-thumbs">${p.images.map((im,i)=>`<button type="button" data-photo="${i}"><img src="${im}" alt="View ${i+1}"></button>`).join('')}</div></div><div class="detail-copy"><p class="eyebrow">Ngwao Boswa collection</p><h2>${p.name}</h2><h3>${formatMoney(p.price)}</h3><p>${p.description}</p><p>Indicative price. Availability, dimensions and delivery confirmed before payment.</p><button class="button button-primary" type="button" id="detailAdd">Add to enquiry</button></div>`; dialog.querySelectorAll('[data-photo]').forEach(b=>b.onclick=()=>dialog.querySelector('#detailImage').src=p.images[Number(b.dataset.photo)]);dialog.querySelector('#detailAdd').onclick=()=>{addToBasket(id);dialog.close();openBasket();};dialog.showModal();}
dialog.querySelector('.detail-close').onclick=()=>dialog.close();
document.querySelectorAll('[data-collection]').forEach(a=>a.addEventListener('click',()=>{document.querySelector(`[data-filter="${a.dataset.collection}"]`).click();}));

const showAll=()=>{state.featured=false;state.savedOnly=false;state.search="";elements.searchInput.value="";document.querySelector('[data-filter="all"]').click();};
document.querySelector('#viewAll').onclick=showAll;
document.querySelector('#searchToggle').onclick=()=>{showAll();document.querySelector('#catalogue').scrollIntoView();elements.searchInput.focus();};
document.querySelector('#savedToggle').onclick=()=>{showAll();state.savedOnly=true;document.querySelector('#collectionTitle').textContent='Saved Pieces';renderProducts();document.querySelector('#catalogue').scrollIntoView();};
const banners=['assets/hero-necklace.jpg','assets/ngwao-cuff-collection.jpg','assets/ngwao-collection-outdoors.jpg'];let banner=0;const dots=[...document.querySelectorAll('.hero-dots button')];function changeBanner(i){banner=(i+banners.length)%banners.length;document.querySelector('#heroImage').src=banners[banner];dots.forEach((d,j)=>{d.classList.toggle('active',j===banner);d.setAttribute('aria-pressed',String(j===banner));});}document.querySelector('.hero-arrow.prev').onclick=()=>changeBanner(banner-1);document.querySelector('.hero-arrow.next').onclick=()=>changeBanner(banner+1);dots.forEach((d,i)=>d.onclick=()=>changeBanner(i));
