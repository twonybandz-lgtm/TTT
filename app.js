/* ============================================
   GRAIL - Men's Streetwear Store
   Interactive functionality
   ============================================ */

// Product Data
const products = [
  { id: 1, name: "Oversized Essential Tee", category: "tops", price: 65, color: "#2a2a2a", accent: "#444", desc: "Premium heavyweight cotton with a relaxed drop-shoulder fit. Pre-shrunk and garment-dyed for a lived-in feel from day one." },
  { id: 2, name: "Tech Cargo Pants", category: "bottoms", price: 145, color: "#3a3a35", accent: "#555", desc: "Ripstop nylon with articulated knees and hidden zip pockets. Tapered leg with adjustable hem snaps." },
  { id: 3, name: "Heavyweight Hoodie", category: "tops", price: 120, color: "#2e2e2e", accent: "#444", desc: "450gsm French terry with a double-lined hood and kangaroo pocket. Ribbed cuffs and hem for structure." },
  { id: 4, name: "Washed Crewneck", category: "tops", price: 85, color: "#2d2d2d", accent: "#4a4a4a", desc: "Acid-washed fleece crewneck with embroidered logo. Oversized fit with dropped shoulders." },
  { id: 5, name: "Relaxed Chinos", category: "bottoms", price: 110, color: "#33322e", accent: "#4d4c48", desc: "Organic cotton twill with a wide-leg silhouette. Pleated front with side seam pockets." },
  { id: 6, name: "Nylon Track Jacket", category: "outerwear", price: 165, color: "#252525", accent: "#3a3a3a", desc: "Lightweight ripstop nylon with mesh lining. Half-zip design with elastic cuffs and adjustable drawcord hem." },
  { id: 7, name: "Utility Vest", category: "outerwear", price: 135, color: "#2b2b27", accent: "#444440", desc: "Padded vest with multiple cargo pockets and snap closures. Water-resistant shell." },
  { id: 8, name: "Canvas Belt", category: "accessories", price: 45, color: "#333", accent: "#555", desc: "Military-grade cotton webbing with brushed metal D-ring buckle. Adjustable fit." },
  { id: 9, name: "Logo Cap", category: "accessories", price: 40, color: "#1e1e1e", accent: "#3a3a3a", desc: "Unstructured six-panel cap with embroidered logo. Adjustable strapback closure." },
  { id: 10, name: "Crossbody Bag", category: "accessories", price: 75, color: "#282828", accent: "#444", desc: "Ballistic nylon with waterproof zippers. Multiple compartments with padded interior." },
  { id: 11, name: "Graphic Long Sleeve", category: "tops", price: 78, color: "#1f1f1f", accent: "#383838", desc: "Screenprinted 100% cotton with back graphic. Boxy fit with ribbed cuffs." },
  { id: 12, name: "Puffer Jacket", category: "outerwear", price: 220, color: "#202020", accent: "#363636", desc: "Recycled polyester shell with synthetic down fill. Oversized fit with packable hood." },
  { id: 13, name: "Wide Leg Denim", category: "bottoms", price: 130, color: "#2c2c30", accent: "#464650", desc: "Raw selvedge denim with a wide-leg cut. Chain stitch hemmed with copper hardware." },
  { id: 14, name: "Beanie", category: "accessories", price: 35, color: "#2a2a2a", accent: "#454545", desc: "Merino wool-blend ribbed knit. Cuffed design with woven label." },
  { id: 15, name: "Mock Neck Tee", category: "tops", price: 58, color: "#242424", accent: "#3e3e3e", desc: "Midweight jersey with a mock turtleneck. Slightly cropped length with side slits." },
  { id: 16, name: "Windbreaker", category: "outerwear", price: 155, color: "#1c1c1c", accent: "#333", desc: "Taffeta shell with sealed seams and packable design. Half-zip with hidden hood." },
];

// State
let cart = [];
let activeFilter = "all";

// DOM Elements
const loader = document.getElementById("loader");
const nav = document.getElementById("nav");
const cartToggle = document.getElementById("cartToggle");
const cartDrawer = document.getElementById("cartDrawer");
const cartOverlay = document.getElementById("cartOverlay");
const cartClose = document.getElementById("cartClose");
const cartItems = document.getElementById("cartItems");
const cartFooter = document.getElementById("cartFooter");
const cartCount = document.getElementById("cartCount");
const cartTotal = document.getElementById("cartTotal");
const productGrid = document.getElementById("productGrid");
const menuToggle = document.getElementById("menuToggle");
const mobileMenu = document.getElementById("mobileMenu");
const searchOverlay = document.getElementById("searchOverlay");
const searchInput = document.getElementById("searchInput");
const searchResults = document.getElementById("searchResults");
const searchClose = document.getElementById("searchClose");
const modalOverlay = document.getElementById("modalOverlay");
const productModal = document.getElementById("productModal");
const modalClose = document.getElementById("modalClose");
const newsletterForm = document.getElementById("newsletterForm");

// ---- Init ----
document.addEventListener("DOMContentLoaded", () => {
  setTimeout(() => loader.classList.add("hidden"), 1200);
  renderProducts("all");
  setupScrollAnimations();
  setupFilterButtons();
  setupCategoryLinks();
});

// ---- Navigation scroll ----
window.addEventListener("scroll", () => {
  nav.classList.toggle("scrolled", window.scrollY > 50);
});

// ---- Mobile Menu ----
menuToggle.addEventListener("click", () => {
  menuToggle.classList.toggle("active");
  mobileMenu.classList.toggle("open");
});

mobileMenu.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    menuToggle.classList.remove("active");
    mobileMenu.classList.remove("open");
  });
});

// ---- Search ----
document.querySelector(".search-toggle").addEventListener("click", () => {
  searchOverlay.classList.add("open");
  setTimeout(() => searchInput.focus(), 100);
});

searchClose.addEventListener("click", () => {
  searchOverlay.classList.remove("open");
  searchInput.value = "";
  searchResults.innerHTML = "";
});

searchInput.addEventListener("input", (e) => {
  const query = e.target.value.toLowerCase().trim();
  if (query.length < 2) {
    searchResults.innerHTML = "";
    return;
  }
  const results = products.filter(
    (p) => p.name.toLowerCase().includes(query) || p.category.includes(query)
  );
  searchResults.innerHTML = results
    .map(
      (p) => `
    <div class="search-result-item" data-id="${p.id}">
      <div>
        <span class="sr-name">${p.name}</span>
        <span style="display:block;font-size:0.75rem;color:#888;margin-top:2px;">${p.category}</span>
      </div>
      <span class="sr-price">$${p.price}</span>
    </div>
  `
    )
    .join("");

  searchResults.querySelectorAll(".search-result-item").forEach((item) => {
    item.addEventListener("click", () => {
      const id = parseInt(item.dataset.id);
      searchOverlay.classList.remove("open");
      searchInput.value = "";
      searchResults.innerHTML = "";
      openModal(id);
    });
  });
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    searchOverlay.classList.remove("open");
    closeModal();
    closeCart();
  }
});

// ---- Product Rendering ----
function renderProducts(filter) {
  const filtered =
    filter === "all"
      ? products
      : products.filter((p) => p.category === filter);

  productGrid.innerHTML = filtered
    .map(
      (p, i) => `
    <div class="product-card" data-id="${p.id}" style="animation-delay: ${i * 0.08}s">
      <div class="product-img" style="background-color: ${p.color};">
        <div class="product-visual">
          <div class="product-color-block" style="background: ${p.accent};" data-label="${p.category}"></div>
        </div>
        <button class="btn btn-primary btn-sm product-quick" data-id="${p.id}">Quick Add</button>
      </div>
      <div class="product-details">
        <div>
          <div class="product-name">${p.name}</div>
          <div class="product-category">${p.category}</div>
        </div>
        <div class="product-price">$${p.price}</div>
      </div>
    </div>
  `
    )
    .join("");

  // Attach events
  productGrid.querySelectorAll(".product-card").forEach((card) => {
    card.addEventListener("click", (e) => {
      if (e.target.closest(".product-quick")) return;
      openModal(parseInt(card.dataset.id));
    });
  });

  productGrid.querySelectorAll(".product-quick").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      addToCart(parseInt(btn.dataset.id), "M");
      btn.textContent = "Added!";
      setTimeout(() => (btn.textContent = "Quick Add"), 1200);
    });
  });
}

// ---- Filters ----
function setupFilterButtons() {
  document.querySelectorAll(".filter-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document
        .querySelectorAll(".filter-btn")
        .forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      activeFilter = btn.dataset.filter;
      renderProducts(activeFilter);
    });
  });
}

// ---- Category Links ----
function setupCategoryLinks() {
  document.querySelectorAll(".category[data-filter]").forEach((cat) => {
    cat.addEventListener("click", (e) => {
      e.preventDefault();
      const filter = cat.dataset.filter;
      activeFilter = filter;
      document
        .querySelectorAll(".filter-btn")
        .forEach((b) => b.classList.remove("active"));
      const matchBtn = document.querySelector(
        `.filter-btn[data-filter="${filter}"]`
      );
      if (matchBtn) matchBtn.classList.add("active");
      renderProducts(filter);
      document
        .getElementById("catalog")
        .scrollIntoView({ behavior: "smooth" });
    });
  });
}

// ---- Modal ----
function openModal(productId) {
  const p = products.find((prod) => prod.id === productId);
  if (!p) return;

  const modalImg = document.getElementById("modalImg");
  const modalInfo = document.getElementById("modalInfo");

  modalImg.style.background = p.color;
  modalImg.innerHTML = `<div class="product-color-block" style="background:${p.accent};width:40%;height:40%;border-radius:8px;" data-label="${p.name}"></div>`;

  modalInfo.innerHTML = `
    <h2>${p.name}</h2>
    <div class="modal-price">$${p.price}</div>
    <p class="modal-desc">${p.desc}</p>
    <p style="font-size:0.8rem;color:#888;margin-bottom:8px;text-transform:uppercase;letter-spacing:0.1em;">Size</p>
    <div class="modal-sizes">
      <button class="size-btn" data-size="S">S</button>
      <button class="size-btn active" data-size="M">M</button>
      <button class="size-btn" data-size="L">L</button>
      <button class="size-btn" data-size="XL">XL</button>
    </div>
    <button class="btn btn-primary btn-full modal-add" data-id="${p.id}">Add to Bag</button>
  `;

  modalInfo.querySelectorAll(".size-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      modalInfo
        .querySelectorAll(".size-btn")
        .forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
    });
  });

  modalInfo.querySelector(".modal-add").addEventListener("click", () => {
    const size =
      modalInfo.querySelector(".size-btn.active")?.dataset.size || "M";
    addToCart(p.id, size);
    closeModal();
    openCart();
  });

  modalOverlay.classList.add("open");
  productModal.classList.add("open");
}

function closeModal() {
  modalOverlay.classList.remove("open");
  productModal.classList.remove("open");
}

modalClose.addEventListener("click", closeModal);
modalOverlay.addEventListener("click", closeModal);

// ---- Cart ----
function addToCart(productId, size) {
  const p = products.find((prod) => prod.id === productId);
  if (!p) return;

  const existing = cart.find(
    (item) => item.id === productId && item.size === size
  );
  if (existing) {
    existing.qty++;
  } else {
    cart.push({ ...p, size, qty: 1 });
  }
  updateCart();
}

function removeFromCart(productId, size) {
  cart = cart.filter((item) => !(item.id === productId && item.size === size));
  updateCart();
}

function updateCart() {
  const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
  const totalPrice = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  cartCount.textContent = totalItems;
  cartCount.classList.toggle("show", totalItems > 0);

  if (cart.length === 0) {
    cartItems.innerHTML = `
      <div class="cart-empty">
        <p>Your bag is empty</p>
        <a href="#catalog" class="btn btn-primary" onclick="closeCart()">Shop Now</a>
      </div>
    `;
    cartFooter.style.display = "none";
  } else {
    cartItems.innerHTML = cart
      .map(
        (item) => `
      <div class="cart-item">
        <div class="cart-item-img" style="background:${item.color};">
          <div style="width:40px;height:50px;background:${item.accent};border-radius:4px;"></div>
        </div>
        <div class="cart-item-info">
          <div class="cart-item-name">${item.name}</div>
          <div class="cart-item-size">Size: ${item.size} &middot; Qty: ${item.qty}</div>
          <div class="cart-item-bottom">
            <span class="cart-item-price">$${item.price * item.qty}</span>
            <button class="cart-item-remove" data-id="${item.id}" data-size="${item.size}">Remove</button>
          </div>
        </div>
      </div>
    `
      )
      .join("");
    cartFooter.style.display = "block";
    cartTotal.textContent = `$${totalPrice}`;

    cartItems.querySelectorAll(".cart-item-remove").forEach((btn) => {
      btn.addEventListener("click", () => {
        removeFromCart(parseInt(btn.dataset.id), btn.dataset.size);
      });
    });
  }
}

function openCart() {
  cartDrawer.classList.add("open");
  cartOverlay.classList.add("open");
}

function closeCart() {
  cartDrawer.classList.remove("open");
  cartOverlay.classList.remove("open");
}

cartToggle.addEventListener("click", openCart);
cartClose.addEventListener("click", closeCart);
cartOverlay.addEventListener("click", closeCart);

// ---- Newsletter ----
newsletterForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const input = newsletterForm.querySelector("input");
  const btn = newsletterForm.querySelector("button");
  btn.textContent = "Subscribed!";
  btn.style.background = "var(--accent-warm)";
  input.value = "";
  setTimeout(() => {
    btn.textContent = "Subscribe";
    btn.style.background = "";
  }, 2500);
});

// ---- Scroll Reveal ----
function setupScrollAnimations() {
  const reveals = document.querySelectorAll(
    ".section-header, .drop-card, .category, .look-card, .about-left, .about-right, .newsletter, .stat"
  );
  reveals.forEach((el) => el.classList.add("reveal"));

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
        }
      });
    },
    { threshold: 0.15, rootMargin: "0px 0px -40px 0px" }
  );

  reveals.forEach((el) => observer.observe(el));
}

// ---- Drop cards click ----
document.querySelectorAll(".drop-card[data-product]").forEach((card) => {
  card.addEventListener("click", () => {
    const map = {
      "oversized-tee": 1,
      "cargo-pants": 2,
      hoodie: 3,
    };
    const id = map[card.dataset.product];
    if (id) openModal(id);
  });
});
