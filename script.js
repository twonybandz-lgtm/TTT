/* ============================================
   MAISON — Fashion House
   Interactions & Data
   ============================================ */

// ---- Product Data ----
const products = [
  { id: 1, name: "Silk Draped Blouse", price: 320, category: "tops", color: "#d4cbc0" },
  { id: 2, name: "Linen Wide Trousers", price: 280, category: "bottoms", color: "#c8bfb2" },
  { id: 3, name: "Wool Overcoat", price: 680, category: "outerwear", color: "#b5a99a" },
  { id: 4, name: "Cashmere Knit Top", price: 390, category: "tops", color: "#ddd5cb" },
  { id: 5, name: "Tailored Wool Trousers", price: 340, category: "bottoms", color: "#c2b5a5" },
  { id: 6, name: "Leather Belt", price: 145, category: "accessories", color: "#a89888" },
  { id: 7, name: "Cotton Poplin Shirt", price: 210, category: "tops", color: "#e8e0d6" },
  { id: 8, name: "Merino Cardigan", price: 420, category: "outerwear", color: "#bfb3a4" },
];

// ---- Lookbook Data ----
const lookbookItems = [
  { id: 1, title: "Look I — Morning Light", color: "#d4cbc0" },
  { id: 2, title: "Look II — Soft Structure", color: "#c8bfb2" },
  { id: 3, title: "Look III — Earth Tones", color: "#bab0a3" },
  { id: 4, title: "Look IV — Layered Form", color: "#c2b5a5" },
  { id: 5, title: "Look V — Quiet Movement", color: "#d0c7bb" },
  { id: 6, title: "Look VI — Raw Textures", color: "#b5a99a" },
  { id: 7, title: "Look VII — Evening Hour", color: "#a89888" },
];

// ---- State ----
let cart = [];
let currentFilter = "all";
let lightboxIndex = 0;

// ---- DOM ----
const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => document.querySelectorAll(sel);

// ---- Render Products ----
function renderProducts(filter = "all") {
  const grid = $("#productGrid");
  const filtered = filter === "all" ? products : products.filter((p) => p.category === filter);

  grid.innerHTML = filtered
    .map(
      (p) => `
    <div class="product-card" data-id="${p.id}">
      <div class="product-image">
        <div class="product-image-bg" style="background:${p.color}"></div>
        <div class="product-overlay">
          <button class="btn-add" data-id="${p.id}">Add to Bag</button>
        </div>
      </div>
      <div class="product-info">
        <span class="product-name">${p.name}</span>
        <span class="product-price">$${p.price}</span>
      </div>
    </div>`
    )
    .join("");

  // Bind add-to-bag
  grid.querySelectorAll(".btn-add").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      addToCart(Number(btn.dataset.id));
    });
  });
}

// ---- Render Lookbook ----
function renderLookbook() {
  const grid = $("#lookbookGrid");
  grid.innerHTML = lookbookItems
    .map(
      (item, i) => `
    <div class="lookbook-item" data-index="${i}">
      <div class="lookbook-bg" style="background:${item.color}"></div>
      <span class="lookbook-label">${item.title}</span>
    </div>`
    )
    .join("");

  grid.querySelectorAll(".lookbook-item").forEach((el) => {
    el.addEventListener("click", () => {
      openLightbox(Number(el.dataset.index));
    });
  });
}

// ---- Cart ----
function addToCart(id) {
  const product = products.find((p) => p.id === id);
  if (!product) return;
  cart.push({ ...product });
  updateCart();
  openCart();
}

function removeFromCart(index) {
  cart.splice(index, 1);
  updateCart();
}

function updateCart() {
  const count = cart.length;
  $("#cartCount").textContent = count;
  $("#cartCountMobile").textContent = count;

  const itemsEl = $("#cartItems");
  const footerEl = $("#cartFooter");

  if (count === 0) {
    itemsEl.innerHTML = '<p class="cart-empty">Your bag is empty.</p>';
    footerEl.style.display = "none";
    return;
  }

  footerEl.style.display = "block";
  const total = cart.reduce((sum, item) => sum + item.price, 0);
  $("#cartTotal").textContent = `$${total}`;

  itemsEl.innerHTML = cart
    .map(
      (item, i) => `
    <div class="cart-item">
      <div class="cart-item-thumb" style="background:${item.color}"></div>
      <div class="cart-item-details">
        <span class="cart-item-name">${item.name}</span>
        <span class="cart-item-price">$${item.price}</span>
        <button class="cart-item-remove" data-index="${i}">Remove</button>
      </div>
    </div>`
    )
    .join("");

  itemsEl.querySelectorAll(".cart-item-remove").forEach((btn) => {
    btn.addEventListener("click", () => removeFromCart(Number(btn.dataset.index)));
  });
}

function openCart() {
  $("#cart").classList.add("open");
  $("#cartOverlay").classList.add("open");
}

function closeCart() {
  $("#cart").classList.remove("open");
  $("#cartOverlay").classList.remove("open");
}

// ---- Lightbox ----
function openLightbox(index) {
  lightboxIndex = index;
  updateLightbox();
  $("#lightbox").classList.add("open");
}

function closeLightbox() {
  $("#lightbox").classList.remove("open");
}

function updateLightbox() {
  const item = lookbookItems[lightboxIndex];
  $("#lightboxImg").style.background = item.color;
  $("#lightboxCaption").textContent = item.title;
}

function lightboxNav(dir) {
  lightboxIndex = (lightboxIndex + dir + lookbookItems.length) % lookbookItems.length;
  updateLightbox();
}

// ---- Filters ----
function initFilters() {
  $$(".filter").forEach((btn) => {
    btn.addEventListener("click", () => {
      $$(".filter").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      currentFilter = btn.dataset.filter;
      renderProducts(currentFilter);
    });
  });
}

// ---- Nav Scroll ----
function initNavScroll() {
  window.addEventListener("scroll", () => {
    $("#nav").classList.toggle("scrolled", window.scrollY > 60);
  });
}

// ---- Mobile Menu ----
function initMobileMenu() {
  const toggle = $("#menuToggle");
  const menu = $("#mobileMenu");

  toggle.addEventListener("click", () => {
    toggle.classList.toggle("open");
    menu.classList.toggle("open");
  });

  menu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      toggle.classList.remove("open");
      menu.classList.remove("open");
    });
  });
}

// ---- Newsletter ----
function initNewsletter() {
  $("#newsletterForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const input = e.target.querySelector("input");
    input.value = "";
    const btn = e.target.querySelector("button");
    btn.textContent = "Subscribed";
    setTimeout(() => (btn.textContent = "Subscribe"), 2000);
  });
}

// ---- Init ----
document.addEventListener("DOMContentLoaded", () => {
  renderProducts();
  renderLookbook();
  initFilters();
  initNavScroll();
  initMobileMenu();
  initNewsletter();

  // Cart events
  $("#cartToggle").addEventListener("click", (e) => { e.preventDefault(); openCart(); });
  $("#cartToggleMobile").addEventListener("click", (e) => { e.preventDefault(); openCart(); closeCart; });
  $("#cartClose").addEventListener("click", closeCart);
  $("#cartOverlay").addEventListener("click", closeCart);

  // Lightbox events
  $("#lightboxClose").addEventListener("click", closeLightbox);
  $("#lightboxPrev").addEventListener("click", () => lightboxNav(-1));
  $("#lightboxNext").addEventListener("click", () => lightboxNav(1));
  $("#lightbox").addEventListener("click", (e) => {
    if (e.target === $("#lightbox")) closeLightbox();
  });

  // Keyboard
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeLightbox();
      closeCart();
    }
    if ($("#lightbox").classList.contains("open")) {
      if (e.key === "ArrowLeft") lightboxNav(-1);
      if (e.key === "ArrowRight") lightboxNav(1);
    }
  });
});
