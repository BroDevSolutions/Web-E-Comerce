// Initialize AOS
AOS.init({
  duration: 1000,
  once: true,
  offset: 100,
});

// Product Data
const products = [
  {
    id: 1,
    name: "Laptop Gaming ASUS ROG",
    price: 15999000,
    image: "https://picsum.photos/seed/laptop1/300/300",
    category: "elektronik",
    description: "Laptop gaming high performance",
    badge: "Best Seller",
  },
  {
    id: 2,
    name: "Smartphone iPhone 14 Pro",
    price: 18999000,
    image: "https://picsum.photos/seed/phone1/300/300",
    category: "elektronik",
    description: "iPhone terbaru dengan fitur canggih",
    badge: "New",
  },
  {
    id: 3,
    name: "Kemeja Premium Pria",
    price: 299000,
    image: "https://picsum.photos/seed/shirt1/300/300",
    category: "fashion",
    description: "Kemeja formal berkualitas tinggi",
  },
  {
    id: 4,
    name: "Sepatu Sneakers Nike",
    price: 1299000,
    image: "https://picsum.photos/seed/shoes1/300/300",
    category: "fashion",
    description: "Sneakers original Nike",
    badge: "Trending",
  },
  {
    id: 5,
    name: "Paket Snack Premium",
    price: 99000,
    image: "https://picsum.photos/seed/food1/300/300",
    category: "makanan",
    description: "Aneka snack import",
  },
  {
    id: 6,
    name: "Madu Organik 500ml",
    price: 149000,
    image: "https://picsum.photos/seed/honey1/300/300",
    category: "kesehatan",
    description: "Madu murni organik",
  },
  {
    id: 7,
    name: "Tas Ransel Premium",
    price: 499000,
    image: "https://picsum.photos/seed/bag1/300/300",
    category: "fashion",
    description: "Tas ransel waterproof",
  },
  {
    id: 8,
    name: "Headphone Sony WH-1000XM4",
    price: 3999000,
    image: "https://picsum.photos/seed/headphone1/300/300",
    category: "elektronik",
    description: "Noise cancelling headphone",
    badge: "Premium",
  },
  {
    id: 9,
    name: "Vitamin C 1000mg",
    price: 89000,
    image: "https://picsum.photos/seed/vitamin1/300/300",
    category: "kesehatan",
    description: "Suplemen vitamin C",
  },
  {
    id: 10,
    name: "Kopi Arabica Premium",
    price: 189000,
    image: "https://picsum.photos/seed/coffee1/300/300",
    category: "makanan",
    description: "Kopi arabica grade A",
  },
  {
    id: 11,
    name: "Smartwatch Samsung Galaxy Watch",
    price: 2999000,
    image: "https://picsum.photos/seed/watch1/300/300",
    category: "elektronik",
    description: "Smartwatch dengan fitur lengkap",
  },
  {
    id: 12,
    name: "Jaket Parasut Premium",
    price: 399000,
    image: "https://picsum.photos/seed/jacket1/300/300",
    category: "fashion",
    description: "Jaket waterproof dan windproof",
  },
];

// Cart Management
let cart = JSON.parse(localStorage.getItem("cart")) || [];
let currentFilter = "all";

// Initialize
document.addEventListener("DOMContentLoaded", function () {
  renderProducts(products);
  updateCartUI();
  updateCheckoutSummary();
});

// Render Products
function renderProducts(productsToRender) {
  const container = document.getElementById("productContainer");
  container.innerHTML = "";

  productsToRender.forEach((product, index) => {
    const productCard = `
                    <div class="col-lg-3 col-md-4 col-sm-6" data-aos="fade-up" data-aos-delay="${
                      index * 50
                    }">
                        <div class="card product-card h-100">
                            <div class="product-image-container">
                                <img src="${
                                  product.image
                                }" class="product-image" alt="${product.name}">
                                ${
                                  product.badge
                                    ? `<span class="product-badge">${product.badge}</span>`
                                    : ""
                                }
                            </div>
                            <div class="product-body">
                                <h5 class="product-title">${product.name}</h5>
                                <p class="product-description">${
                                  product.description
                                }</p>
                                <div class="product-price">Rp ${formatNumber(
                                  product.price
                                )}</div>
                                <button class="btn-add-cart" onclick="addToCart(${
                                  product.id
                                })">
                                    <i class="fas fa-cart-plus me-2"></i> Add to Cart
                                </button>
                            </div>
                        </div>
                    </div>
                `;
    container.innerHTML += productCard;
  });
}

// Add to Cart
function addToCart(productId) {
  const product = products.find((p) => p.id === productId);
  const existingItem = cart.find((item) => item.id === productId);

  if (existingItem) {
    existingItem.quantity++;
  } else {
    cart.push({
      ...product,
      quantity: 1,
    });
  }

  saveCart();
  updateCartUI();
  showToast(`${product.name} ditambahkan ke keranjang!`, "success");
}

// Update Cart UI
function updateCartUI() {
  const cartItems = document.getElementById("cartItems");
  const cartBadge = document.getElementById("cartBadge");
  const cartFooter = document.getElementById("cartFooter");

  cartBadge.textContent = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  if (cart.length === 0) {
    cartItems.innerHTML = `
                    <div class="empty-cart">
                        <i class="fas fa-shopping-cart"></i>
                        <p>Keranjang belanja kosong</p>
                    </div>
                `;
    cartFooter.style.display = "none";
  } else {
    cartItems.innerHTML = "";
    let total = 0;

    cart.forEach((item) => {
      const subtotal = item.price * item.quantity;
      total += subtotal;

      cartItems.innerHTML += `
                        <div class="cart-item">
                            <div class="d-flex align-items-center">
                                <img src="${item.image}" alt="${
        item.name
      }" class="cart-item-image">
                                <div class="flex-grow-1 ms-3">
                                    <h6 class="mb-1 fw-semibold">${
                                      item.name
                                    }</h6>
                                    <div style="color: var(--primary-color); font-weight: 600;">Rp ${formatNumber(
                                      item.price
                                    )}</div>
                                </div>
                            </div>
                            <div class="d-flex align-items-center justify-content-between mt-3">
                                <div class="d-flex align-items-center gap-2">
                                    <button class="quantity-btn" onclick="updateQuantity(${
                                      item.id
                                    }, -1)">
                                        <i class="fas fa-minus fa-xs"></i>
                                    </button>
                                    <span class="px-3 fw-semibold">${
                                      item.quantity
                                    }</span>
                                    <button class="quantity-btn" onclick="updateQuantity(${
                                      item.id
                                    }, 1)">
                                        <i class="fas fa-plus fa-xs"></i>
                                    </button>
                                </div>
                                <button class="btn btn-sm btn-outline-danger rounded-pill" onclick="removeFromCart(${
                                  item.id
                                })">
                                    <i class="fas fa-trash"></i>
                                </button>
                            </div>
                        </div>
                    `;
    });

    document.getElementById("cartTotal").textContent = `Rp ${formatNumber(
      total
    )}`;
    cartFooter.style.display = "block";
  }

  updateCheckoutSummary();
}

// Update Quantity
function updateQuantity(productId, change) {
  const item = cart.find((item) => item.id === productId);
  if (item) {
    item.quantity += change;
    if (item.quantity <= 0) {
      removeFromCart(productId);
    } else {
      saveCart();
      updateCartUI();
    }
  }
}

// Remove from Cart
function removeFromCart(productId) {
  cart = cart.filter((item) => item.id !== productId);
  saveCart();
  updateCartUI();
  showToast("Produk dihapus dari keranjang", "info");
}

// Save Cart to LocalStorage
function saveCart() {
  localStorage.setItem("cart", JSON.stringify(cart));
}

// Toggle Cart Sidebar
function toggleCart() {
  const sidebar = document.querySelector(".cart-sidebar");
  const overlay = document.querySelector(".cart-overlay");

  sidebar.classList.toggle("active");
  overlay.classList.toggle("active");
}

// Go to Checkout
function goToCheckout() {
  toggleCart();
  document.getElementById("checkout").scrollIntoView({ behavior: "smooth" });
}

// Update Checkout Summary
function updateCheckoutSummary() {
  const summaryContainer = document.getElementById("checkoutSummary");
  const checkoutButton = document.getElementById("checkoutButton");

  if (cart.length === 0) {
    summaryContainer.innerHTML = `
                    <div class="empty-cart">
                        <i class="fas fa-shopping-cart"></i>
                        <p>Keranjang belanja kosong</p>
                    </div>
                `;
    checkoutButton.style.display = "none";
  } else {
    let html = '<div class="order-summary">';
    let total = 0;

    cart.forEach((item) => {
      const subtotal = item.price * item.quantity;
      total += subtotal;
      html += `
                        <div class="d-flex justify-content-between mb-3">
                            <div>
                                <div class="fw-semibold">${item.name}</div>
                                <small class="text-muted">${
                                  item.quantity
                                } x Rp ${formatNumber(item.price)}</small>
                            </div>
                            <div class="fw-semibold" style="color: var(--primary-color);">Rp ${formatNumber(
                              subtotal
                            )}</div>
                        </div>
                    `;
    });

    html += `
                    <hr>
                    <div class="d-flex justify-content-between fw-bold">
                        <div>Total:</div>
                        <div style="color: var(--primary-color); font-size: 1.2rem;">Rp ${formatNumber(
                          total
                        )}</div>
                    </div>
                </div>
                `;

    summaryContainer.innerHTML = html;
    checkoutButton.style.display = "block";
  }
}

// Process Checkout
function processCheckout() {
  const name = document.getElementById("customerName").value;
  const wa = document.getElementById("customerWA").value;
  const address = document.getElementById("customerAddress").value;
  const note = document.getElementById("customerNote").value;

  // Validation
  if (!name || !wa || !address) {
    Swal.fire({
      icon: "warning",
      title: "Data Belum Lengkap",
      text: "Silakan lengkapi semua field yang wajib diisi!",
      confirmButtonColor: "var(--primary-color)",
    });
    return;
  }

  if (cart.length === 0) {
    Swal.fire({
      icon: "warning",
      title: "Keranjang Kosong",
      text: "Silakan tambahkan produk ke keranjang terlebih dahulu!",
      confirmButtonColor: "var(--primary-color)",
    });
    return;
  }

  // Show loading
  document.getElementById("checkoutSpinner").style.display = "inline-block";

  // Generate WhatsApp message
  let message = `📦 *Pesanan Baru - BroStore*\n`;
  message += `------------------------------\n`;
  message += `Nama: ${name}\n`;
  message += `No. WA: ${wa}\n`;
  message += `Alamat: ${address}\n\n`;

  message += `🛒 Daftar Pesanan:\n`;
  let total = 0;
  cart.forEach((item, index) => {
    const subtotal = item.price * item.quantity;
    total += subtotal;
    message += `${index + 1}. ${item.name} x ${
      item.quantity
    } = Rp ${formatNumber(subtotal)}\n`;
  });

  message += `\n------------------------------\n`;
  message += `Total: Rp ${formatNumber(total)}\n`;
  if (note) {
    message += `Catatan: ${note}\n`;
  }
  message += `\nTerima kasih telah berbelanja!`;

  // Encode message for URL
  const encodedMessage = encodeURIComponent(message);
  const storeWA = "6281234567890"; // Ganti dengan nomor WhatsApp toko Anda
  const whatsappURL = `https://wa.me/${storeWA}?text=${encodedMessage}`;

  // Redirect to WhatsApp
  setTimeout(() => {
    window.open(whatsappURL, "_blank");
    document.getElementById("checkoutSpinner").style.display = "none";

    // Clear cart after successful checkout
    cart = [];
    saveCart();
    updateCartUI();

    // Show success message
    Swal.fire({
      icon: "success",
      title: "Pesanan Dikirim!",
      text: "Anda akan diarahkan ke WhatsApp untuk konfirmasi pesanan.",
      confirmButtonColor: "var(--primary-color)",
      timer: 3000,
    });

    // Reset form
    document.getElementById("checkoutForm").reset();
  }, 1000);
}

// Filter by Category
function filterByCategory(category) {
  const filtered = products.filter((p) => p.category === category);
  renderProducts(filtered);
  document.getElementById("products").scrollIntoView({ behavior: "smooth" });
  showToast(`Menampilkan produk kategori ${category}`, "info");
}

// Show All Products
function showAllProducts() {
  renderProducts(products);
  showToast("Menampilkan semua produk", "info");
}

// Sort Products
function sortProducts(sortBy) {
  let sorted = [...products];

  if (sortBy === "price-low") {
    sorted.sort((a, b) => a.price - b.price);
  } else if (sortBy === "price-high") {
    sorted.sort((a, b) => b.price - a.price);
  }

  renderProducts(sorted);
  showToast(
    `Produk diurutkan berdasarkan ${
      sortBy === "price-low" ? "harga terendah" : "harga tertinggi"
    }`,
    "info"
  );
}

// Format Number
function formatNumber(num) {
  return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
}

// Show Toast Notification
function showToast(message, type = "info") {
  const toastContainer = document.getElementById("toastContainer");
  const toastId = "toast-" + Date.now();

  const iconMap = {
    success: "fa-check-circle",
    error: "fa-times-circle",
    warning: "fa-exclamation-circle",
    info: "fa-info-circle",
  };

  const colorMap = {
    success: "var(--success-color)",
    error: "#ef4444",
    warning: "var(--secondary-color)",
    info: "var(--primary-color)",
  };

  const toast = `
                <div id="${toastId}" class="custom-toast" style="border-left-color: ${colorMap[type]};">
                    <i class="fas ${iconMap[type]} me-2" style="color: ${colorMap[type]};"></i>
                    <span>${message}</span>
                </div>
            `;

  toastContainer.innerHTML += toast;

  setTimeout(() => {
    const element = document.getElementById(toastId);
    if (element) {
      element.style.animation = "slideInRight 0.4s reverse";
      setTimeout(() => element.remove(), 400);
    }
  }, 3000);
}

// Smooth scroll for navigation links
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      target.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  });
});

// Add scroll effect to navbar
window.addEventListener("scroll", function () {
  const navbar = document.querySelector(".navbar");
  if (window.scrollY > 50) {
    navbar.style.padding = "0.5rem 0";
    navbar.style.boxShadow = "0 4px 30px rgba(0,0,0,0.1)";
  } else {
    navbar.style.padding = "1rem 0";
    navbar.style.boxShadow = "0 2px 20px rgba(0,0,0,0.08)";
  }
});
