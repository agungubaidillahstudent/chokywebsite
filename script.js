// ========================================
// GRAHACINEMA.ID - MAIN JAVASCRIPT
// Full E-commerce Functionality
// ========================================

// Global State
let cart = [];
let selectedMethod = null;
let currentCheckoutItems = null;

// DOM Elements
let galleryGrid, packagesGrid, testimonialsGrid, faqGrid;
let cartSidebar,
  cartOverlay,
  floatingCart,
  closeCart,
  cartItems,
  cartTotal,
  checkoutBtn,
  cartCount;
let paymentModal,
  confirmWaBtn,
  modalClose,
  paymentOptions,
  paymentDetail,
  orderSummary;
let toast, toastMessage;

// Initialize
document.addEventListener("DOMContentLoaded", () => {
  initDOM();
  loadGallery();
  loadPackages();
  loadTestimonials();
  loadFAQ();
  loadCart();
  initEvents();
  updateCartUI();

  // Navbar scroll effect
  window.addEventListener("scroll", () => {
    const navbar = document.querySelector(".navbar");
    if (navbar) {
      if (window.scrollY > 50) {
        navbar.classList.add("scrolled");
      } else {
        navbar.classList.remove("scrolled");
      }
    }
  });
});

function initDOM() {
  galleryGrid = document.getElementById("galleryGrid");
  packagesGrid = document.getElementById("packagesGrid");
  testimonialsGrid = document.getElementById("testimonialsGrid");
  faqGrid = document.getElementById("faqGrid");
  cartSidebar = document.getElementById("cartSidebar");
  cartOverlay = document.getElementById("cartOverlay");
  floatingCart = document.getElementById("floatingCart");
  closeCart = document.querySelector(".close-cart");
  cartItems = document.getElementById("cartItems");
  cartTotal = document.getElementById("cartTotal");
  checkoutBtn = document.getElementById("checkoutBtn");
  cartCount = document.getElementById("cartCount");
  paymentModal = document.getElementById("paymentModal");
  confirmWaBtn = document.getElementById("confirmWaBtn");
  modalClose = document.querySelector(".modal-close");
  paymentOptions = document.getElementById("paymentOptions");
  paymentDetail = document.getElementById("paymentDetail");
  orderSummary = document.getElementById("orderSummary");
  toast = document.getElementById("toast");
  toastMessage = document.getElementById("toastMessage");
}

// Load Gallery
function loadGallery(filter = "all") {
  if (!galleryGrid) return;

  let items = [...galleryItems];
  if (filter !== "all") {
    items = galleryItems.filter((item) => item.category === filter);
  }

  galleryGrid.innerHTML = items
    .map(
      (item) => `
        <div class="gallery-card" data-id="${item.id}">
            <div class="card-media">
                <i class="fas ${item.icon}"></i>
                <span class="media-badge">${item.type === "video" ? "VIDEO" : "FOTO"} ${item.resolution}</span>
                ${item.category === "exclusive" ? `<span class="exclusive-badge"><i class="fas fa-gem"></i> ${item.exclusiveBadge || "EXCLUSIVE"}</span>` : ""}
            </div>
            <div class="card-info">
                <h3>${item.title}</h3>
                <div class="card-meta">
                    <span><i class="far fa-file"></i> ${item.format}</span>
                    <span><i class="fas fa-database"></i> ${item.size}</span>
                    ${item.duration ? `<span><i class="far fa-clock"></i> ${item.duration}</span>` : ""}
                </div>
                <p class="card-desc" style="font-size:0.8rem; color:#B0B0C0; margin:0.5rem 0;">${item.description.substring(0, 80)}${item.description.length > 80 ? "..." : ""}</p>
                <div class="card-price">Rp ${item.price.toLocaleString()}</div>
                <button class="add-to-cart" onclick="addToCart(${item.id})">
                    <i class="fas fa-shopping-cart"></i> Tambah ke Keranjang
                </button>
            </div>
        </div>
    `,
    )
    .join("");
}

// Load Packages
function loadPackages() {
  if (!packagesGrid) return;

  packagesGrid.innerHTML = packages
    .map(
      (pkg) => `
        <div class="package-card ${pkg.popular ? "featured" : ""}">
            ${pkg.popular ? '<div class="popular-badge"><i class="fas fa-fire"></i> Paling Laris</div>' : ""}
            <div class="package-icon"><i class="fas ${pkg.icon}" style="color: ${pkg.color}"></i></div>
            <h3>${pkg.name}</h3>
            <p style="color: #B0B0C0; font-size:0.9rem;">${pkg.description}</p>
            <div class="package-price">
                Rp ${pkg.price.toLocaleString()}
                <small>Rp ${pkg.originalPrice.toLocaleString()}</small>
            </div>
            <ul class="package-features">
                ${pkg.features.map((f) => `<li><i class="fas fa-check-circle"></i> ${f}</li>`).join("")}
            </ul>
            <button class="btn-buy" onclick="addPackageToCart('${pkg.id}')">
                <i class="fas fa-shopping-cart"></i> Pilih Paket
            </button>
        </div>
    `,
    )
    .join("");
}

// Load Testimonials
function loadTestimonials() {
  if (!testimonialsGrid) return;

  testimonialsGrid.innerHTML = testimonials
    .map(
      (ts) => `
        <div class="testimonial-card">
            <div class="testimonial-rating">
                ${'<i class="fas fa-star"></i>'.repeat(ts.rating)}
            </div>
            <p class="testimonial-text">"${ts.text}"</p>
            <div class="testimonial-author">
                <div class="author-avatar">${ts.avatar}</div>
                <div class="author-info">
                    <h4>${ts.name} ${ts.verified ? '<i class="fas fa-check-circle verified-badge"></i>' : ""}</h4>
                    <p>${ts.role}</p>
                </div>
            </div>
        </div>
    `,
    )
    .join("");
}

// Load FAQ
function loadFAQ() {
  if (!faqGrid) return;

  faqGrid.innerHTML = faqs
    .map(
      (faq, i) => `
        <div class="faq-item" data-index="${i}">
            <div class="faq-question" onclick="toggleFAQ(${i})">
                <h4>${faq.question}</h4>
                <i class="fas fa-chevron-down"></i>
            </div>
            <div class="faq-answer">
                <p>${faq.answer}</p>
            </div>
        </div>
    `,
    )
    .join("");
}

// Toggle FAQ
function toggleFAQ(index) {
  const item = document.querySelector(`.faq-item[data-index="${index}"]`);
  if (item) item.classList.toggle("active");
}

// Add to Cart
function addToCart(id) {
  const item = galleryItems.find((i) => i.id === id);
  if (!item) return;

  cart.push({
    id: item.id,
    title: item.title,
    price: item.price,
    format: item.format,
    type: item.type,
  });

  saveCart();
  updateCartUI();
  showToast(`${item.title} ditambahkan ke keranjang!`);
}

// Add Package to Cart
function addPackageToCart(packageId) {
  const pkg = packages.find((p) => p.id === packageId);
  if (!pkg) return;

  cart.push({
    id: pkg.id,
    title: pkg.name,
    price: pkg.price,
    format: "Bundle Package",
    type: "package",
  });

  saveCart();
  updateCartUI();
  showToast(`${pkg.name} ditambahkan ke keranjang!`);
}

// Remove from Cart
function removeFromCart(index) {
  cart.splice(index, 1);
  saveCart();
  updateCartUI();
  showToast("Item dihapus dari keranjang");
}

// Update Cart UI
function updateCartUI() {
  if (cartItems) {
    if (cart.length === 0) {
      cartItems.innerHTML = `
                <div class="empty-cart">
                    <i class="fas fa-shopping-basket"></i>
                    <p>Keranjang kosong</p>
                    <small>Pilih konten dari galeri</small>
                </div>
            `;
    } else {
      cartItems.innerHTML = cart
        .map(
          (item, i) => `
                <div class="cart-item">
                    <div class="cart-item-info">
                        <h4>${item.title}</h4>
                        <p>Rp ${item.price.toLocaleString()}</p>
                        <small>${item.format}</small>
                    </div>
                    <button class="remove-item" onclick="removeFromCart(${i})">
                        <i class="fas fa-trash-alt"></i>
                    </button>
                </div>
            `,
        )
        .join("");
    }
  }

  const total = cart.reduce((sum, i) => sum + i.price, 0);
  if (cartTotal) cartTotal.innerText = `Rp ${total.toLocaleString()}`;
  if (cartCount) cartCount.innerText = cart.length;
  if (checkoutBtn) checkoutBtn.disabled = cart.length === 0;
}

// Save/Load Cart
function saveCart() {
  localStorage.setItem("grahacinema_cart", JSON.stringify(cart));
}

function loadCart() {
  const saved = localStorage.getItem("grahacinema_cart");
  if (saved) {
    try {
      cart = JSON.parse(saved);
    } catch (e) {
      cart = [];
    }
  }
}

// Cart Sidebar
function openCart() {
  cartSidebar.classList.add("open");
  cartOverlay.classList.add("active");
}

function closeCartSidebar() {
  cartSidebar.classList.remove("open");
  cartOverlay.classList.remove("active");
}

// Payment Modal
function openPaymentModal() {
  if (cart.length === 0) {
    showToast("Keranjang masih kosong!");
    return;
  }

  currentCheckoutItems = [...cart];
  const total = cart.reduce((sum, i) => sum + i.price, 0);

  orderSummary.innerHTML = `
        <h4 style="margin-bottom: 12px;">Ringkasan Pesanan:</h4>
        ${cart
          .map(
            (item) => `
            <div style="display: flex; justify-content: space-between; margin-bottom: 8px;">
                <span>${item.title}</span>
                <span>Rp ${item.price.toLocaleString()}</span>
            </div>
        `,
          )
          .join("")}
        <div style="border-top: 1px solid rgba(255,255,255,0.1); margin-top: 12px; padding-top: 12px; display: flex; justify-content: space-between; font-weight: 700;">
            <span>Total:</span>
            <span style="color: #FFD700;">Rp ${total.toLocaleString()}</span>
        </div>
    `;

  selectedMethod = null;
  document
    .querySelectorAll(".pay-option")
    .forEach((opt) => opt.classList.remove("selected"));
  paymentDetail.style.display = "none";
  paymentModal.classList.add("show");
  closeCartSidebar();
}

function closePaymentModal() {
  paymentModal.classList.remove("show");
}

function selectPaymentMethod(method) {
  selectedMethod = method;
  document.querySelectorAll(".pay-option").forEach((opt) => {
    opt.classList.toggle("selected", opt.dataset.method === method);
  });

  const data = paymentMethods[method];
  if (data) {
    paymentDetail.style.display = "block";
    paymentDetail.innerHTML = `
            <i class="fas fa-info-circle" style="color: #FFD700; margin-right: 8px;"></i>
            <strong>${method === "DANA" || method === "OVO" || method === "GoPay" ? "Nomor" : "Rekening"} ${method}:</strong> ${data.number}<br>
            <strong>Atas Nama:</strong> ${data.name}
            ${data.branch ? `<br><strong>Cabang:</strong> ${data.branch}` : ""}
            <br><small style="color: #6B6B7A;">Transfer sesuai nominal total pesanan</small>
        `;
  }
}

function confirmPayment() {
  if (!selectedMethod) {
    showToast("Pilih metode pembayaran terlebih dahulu!");
    return;
  }

  const total = currentCheckoutItems.reduce((sum, i) => sum + i.price, 0);
  const itemList = currentCheckoutItems
    .map((i) => `- ${i.title} (Rp ${i.price.toLocaleString()})`)
    .join("\n");

  const message = `Halo Grahacinema! Saya ingin melakukan pembayaran untuk pesanan berikut:

*DETAIL PESANAN:*
${itemList}

*TOTAL:* Rp ${total.toLocaleString()}
*METODE PEMBAYARAN:* ${selectedMethod}

Mohon kirimkan link download. Terima kasih!`;

  const waLink = `https://wa.me/${WA_CONFIG.phoneNumber}?text=${encodeURIComponent(message)}`;
  window.open(waLink, "_blank");

  // Clear cart after order
  cart = [];
  saveCart();
  updateCartUI();
  closePaymentModal();
  showToast("Pesanan dikonfirmasi! Silakan lanjutkan pembayaran via WA.");
}

// Events
function initEvents() {
  // Gallery filters
  document.querySelectorAll(".filter-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document
        .querySelectorAll(".filter-btn")
        .forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      loadGallery(btn.dataset.filter);
    });
  });

  // Cart
  floatingCart.addEventListener("click", openCart);
  closeCart.addEventListener("click", closeCartSidebar);
  cartOverlay.addEventListener("click", closeCartSidebar);
  checkoutBtn.addEventListener("click", openPaymentModal);

  // Modal
  confirmWaBtn.addEventListener("click", confirmPayment);
  modalClose.addEventListener("click", closePaymentModal);
  paymentModal.addEventListener("click", (e) => {
    if (e.target === paymentModal) closePaymentModal();
  });

  // Payment options
  paymentOptions.querySelectorAll(".pay-option").forEach((opt) => {
    opt.addEventListener("click", () =>
      selectPaymentMethod(opt.dataset.method),
    );
  });

  // Mobile menu
  const menuToggle = document.querySelector(".menu-toggle");
  const navLinks = document.querySelector(".nav-links");
  if (menuToggle) {
    menuToggle.addEventListener("click", () =>
      navLinks.classList.toggle("active"),
    );
    document.querySelectorAll(".nav-link").forEach((link) => {
      link.addEventListener("click", () => navLinks.classList.remove("active"));
    });
  }
}

// Toast
function showToast(message) {
  toastMessage.innerText = message;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 2500);
}

// Make functions global
window.addToCart = addToCart;
window.removeFromCart = removeFromCart;
window.addPackageToCart = addPackageToCart;
window.toggleFAQ = toggleFAQ;
