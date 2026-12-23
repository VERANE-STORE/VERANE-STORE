
// ============================================
// VÉRANE STORE — SCRIPT.JS
// ============================================


// ============================================
// 1. PRODUCTS
// ============================================

const products = [
  // WINTER EDITION
  {
    id: "hoodie",
    name: "VÉRANE Essential Hoodie",
    price: 120,
    image: "hoodie.jpg",
    category: "winter"
  },
  {
    id: "tracksuit",
    name: "VÉRANE Signature Tracksuit",
    price: 145,
    image: "tracksuit.jpg",
    category: "winter"
  },
  {
    id: "joggers",
    name: "VÉRANE Joggers",
    price: 85,
    image: "joggers.jpg",
    category: "winter"
  },
  {
    id: "mens-cardigan",
    name: "VÉRANE Men's Black Cardigan (Pre-order)",
    price: 225,
    image: "mens-cardigan.jpeg",
    category: "winter"
  },
  {
    id: "womens-cardigan",
    name: "VÉRANE Women's Pink Cardigan (Pre-order)",
    price: 225,
    image: "womens-cardigan.jpeg",
    category: "winter"
  },
  {
    id: "storm-windbreaker",
    name: "VÉRANE STORM Windbreaker (Pre-order)",
    price: 165,
    image: "storm-windbreaker.jpeg",
    category: "winter"
  },

  // SUMMER EDITION
  {
    id: "shirt",
    name: "VÉRANE Designer Shirt",
    price: 35,
    image: "shirt.jpg",
    category: "summer"
  },
  {
    id: "edge-ice-blue-shorts",
    name: "VÉRANE EDGE Ice Blue Shorts",
    price: 60,
    image: "Icy Blue VÉRANE Athletic Shorts.png",
    category: "summer"
  },

  // NOIR ACCESSORIES
  {
    id: "ice-shadow-glasses",
    name: "VÉRANE ICE SHADOW Glasses",
    price: 55,
    image: "Ice Shadow Rimless Sunglasses.png",
    category: "accessories"
  },
  {
    id: "white-belt",
    name: "VÉRANE Signature White Belt",
    price: 65,
    image: "Luxury VR Monogram White Belt.png",
    category: "accessories"
  }
];


// ============================================
// 2. COLLECTION NAVIGATION
// ============================================

const collectionIds = {
  winter: "winter",
  summer: "summer",
  accessories: "accessories"
};

function openCollection(category) {
  const selector = document.getElementById("collections");
  const selectedId = collectionIds[category];

  if (!selector || !selectedId) {
    console.error("Collection selector or category not found:", category);
    return;
  }

  const selectedCollection = document.getElementById(selectedId);

  if (!selectedCollection) {
    console.error("Collection section not found:", selectedId);
    return;
  }

  selector.hidden = true;

  Object.values(collectionIds).forEach(id => {
    const section = document.getElementById(id);
    if (section) section.hidden = true;
  });

  selectedCollection.hidden = false;

  history.replaceState(null, "", "#" + category);

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
}


function backToCollections() {
  const selector = document.getElementById("collections");

  if (!selector) {
    console.error("Collections selector not found.");
    return;
  }

  Object.values(collectionIds).forEach(id => {
    const section = document.getElementById(id);
    if (section) section.hidden = true;
  });

  selector.hidden = false;

  history.replaceState(null, "", "#collections");

  selector.scrollIntoView({
    behavior: "smooth",
    block: "start"
  });
}


function restoreCollection() {
  const category = window.location.hash.replace("#", "");

  if (Object.prototype.hasOwnProperty.call(collectionIds, category)) {
    openCollection(category);
  }
}


// ============================================
// 3. IMAGE PATHS
// ============================================

function getImagePath(filename) {
  return filename;
}


// ============================================
// 4. CART STATE
// ============================================

const CART_KEY = "verane-cart";

function getProduct(id) {
  return products.find(product => product.id === id);
}


function loadCart() {
  try {
    const savedCart = JSON.parse(localStorage.getItem(CART_KEY));

    if (!Array.isArray(savedCart)) return [];

    return savedCart.filter(item => {
      return (
        item &&
        getProduct(item.id) &&
        Number.isInteger(item.qty) &&
        item.qty > 0
      );
    });
  } catch (error) {
    console.warn("Could not load saved cart:", error);
    return [];
  }
}


let cart = loadCart();


function saveCart() {
  try {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
  } catch (error) {
    console.warn("Could not save cart:", error);
  }
}


// ============================================
// 5. PRODUCT HELPERS
// ============================================

function formatPrice(amount) {
  return "£" + Number(amount).toFixed(2);
}


function getCartCount() {
  return cart.reduce((sum, item) => sum + item.qty, 0);
}


function getCartTotal() {
  return cart.reduce((sum, item) => {
    const product = getProduct(item.id);

    return sum + (product ? product.price * item.qty : 0);
  }, 0);
}


// ============================================
// 6. PRODUCT CARDS
// ============================================

function createProductCard(product) {
  return `
    <div class="product-card">
      <div class="product-image">
        <img
          src="${getImagePath(product.image)}"
          alt="${product.name}"
          loading="lazy"
          onerror="this.style.visibility='hidden'"
        >
      </div>

      <h3>${product.name}</h3>

      <p class="price">${formatPrice(product.price)}</p>

      <button
        class="add-to-bag"
        onclick="addToCart('${product.id}')"
      >
        ADD TO BAG
      </button>
    </div>
  `;
}


// ============================================
// 7. DISPLAY COLLECTIONS
// ============================================

function displayCollection(category, containerId) {
  const container = document.getElementById(containerId);

  if (!container) {
    console.error("Product container not found:", containerId);
    return;
  }

  const collectionProducts = products.filter(product => {
    return product.category === category;
  });

  if (collectionProducts.length === 0) {
    container.innerHTML = `
      <p class="empty-collection">Collection coming soon.</p>
    `;
    return;
  }

  container.innerHTML = collectionProducts
    .map(product => createProductCard(product))
    .join("");
}


function displayProducts() {
  displayCollection("winter", "winter-products");
  displayCollection("summer", "summer-products");
  displayCollection("accessories", "accessories-products");
}


// ============================================
// 8. CART ACTIONS
// ============================================

function addToCart(id) {
  const product = getProduct(id);

  if (!product) return;

  const existingItem = cart.find(item => item.id === id);

  if (existingItem) {
    existingItem.qty += 1;
  } else {
    cart.push({
      id: id,
      qty: 1
    });
  }

  refreshCart();
  showToast(product.name + " added to your bag");
}


function changeQty(id, change) {
  const item = cart.find(entry => entry.id === id);

  if (!item) return;

  item.qty += change;

  if (item.qty <= 0) {
    cart = cart.filter(entry => entry.id !== id);
  }

  refreshCart();
}


function removeFromCart(id) {
  cart = cart.filter(item => item.id !== id);
  refreshCart();
}


function clearCart() {
  cart = [];
  refreshCart();
}


// ============================================
// 9. REFRESH CART
// ============================================

function refreshCart() {
  saveCart();
  updateCartCount();
  renderCart();
}


function updateCartCount() {
  const counter = document.getElementById("cart-count");

  if (counter) {
    counter.textContent = getCartCount();
  }
}


// ============================================
// 10. CART DRAWER
// ============================================

function renderCart() {
  const list = document.getElementById("cart-items");
  const total = document.getElementById("cart-total");
  const footer = document.getElementById("cart-footer");

  if (!list || !total || !footer) return;

  if (cart.length === 0) {
    list.innerHTML = `
      <p class="cart-empty">Your bag is empty.</p>
    `;

    footer.style.display = "none";
    total.textContent = formatPrice(0);
    return;
  }

  footer.style.display = "block";

  list.innerHTML = cart.map(item => {
    const product = getProduct(item.id);

    if (!product) return "";

    return `
      <div class="cart-row">
        <img
          src="${getImagePath(product.image)}"
          alt="${product.name}"
          onerror="this.style.visibility='hidden'"
        >

        <div class="cart-info">
          <p class="cart-name">${product.name}</p>
          <p class="cart-price">${formatPrice(product.price)}</p>

          <div class="cart-qty">
            <button
              onclick="changeQty('${item.id}', -1)"
              aria-label="Decrease quantity"
            >−</button>

            <span>${item.qty}</span>

            <button
              onclick="changeQty('${item.id}', 1)"
              aria-label="Increase quantity"
            >+</button>
          </div>
        </div>

        <button
          class="cart-remove"
          onclick="removeFromCart('${item.id}')"
          aria-label="Remove item"
        >✕</button>
      </div>
    `;
  }).join("");

  total.textContent = formatPrice(getCartTotal());
}


// ============================================
// 11. OPEN / CLOSE CART
// ============================================

function showCart() {
  const drawer = document.getElementById("cart-drawer");
  const overlay = document.getElementById("cart-overlay");

  if (!drawer || !overlay) return;

  if (drawer.classList.contains("open")) {
    closeCart();
    return;
  }

  renderCart();
  drawer.classList.add("open");
  overlay.classList.add("open");
}


function closeCart() {
  const drawer = document.getElementById("cart-drawer");
  const overlay = document.getElementById("cart-overlay");

  if (drawer) drawer.classList.remove("open");
  if (overlay) overlay.classList.remove("open");
}


// ============================================
// 12. CHECKOUT
// ============================================

function checkout() {
  if (cart.length === 0) return;

  alert(
    "VÉRANE checkout is coming soon.\n\n" +
    "Your total: " +
    formatPrice(getCartTotal())
  );
}


// ============================================
// 13. TOAST NOTIFICATION
// ============================================

let toastTimer = null;

function showToast(message) {
  const toast = document.getElementById("toast");

  if (!toast) return;

  toast.textContent = message;
  toast.classList.add("show");

  if (toastTimer) {
    clearTimeout(toastTimer);
  }

  toastTimer = setTimeout(() => {
    toast.classList.remove("show");
  }, 2200);
}


// ============================================
// 14. BUILD CART INTERFACE
// ============================================

function buildCartUI() {
  // Prevent duplicate cart interfaces.
  if (document.getElementById("cart-drawer")) return;

  const style = document.createElement("style");

  style.textContent = `
    #cart-overlay {
      position: fixed;
      inset: 0;
      background: rgba(0,0,0,0.4);
      opacity: 0;
      pointer-events: none;
      transition: opacity 0.3s ease;
      z-index: 998;
    }

    #cart-overlay.open {
      opacity: 1;
      pointer-events: auto;
    }

    #cart-drawer {
      position: fixed;
      top: 0;
      right: 0;
      height: 100%;
      width: min(400px, 100%);
      background: #fff;
      color: #171717;
      transform: translateX(100%);
      transition: transform 0.35s ease;
      z-index: 999;
      display: flex;
      flex-direction: column;
      box-shadow: -10px 0 40px rgba(0,0,0,0.12);
    }

    #cart-drawer.open {
      transform: translateX(0);
    }

    .cart-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 25px;
      border-bottom: 1px solid #eee;
      letter-spacing: 3px;
      font-size: 13px;
      font-weight: 700;
    }

    .cart-header button {
      background: none;
      border: none;
      font-size: 20px;
      cursor: pointer;
      color: #171717;
    }

    #cart-items {
      flex: 1;
      overflow-y: auto;
      padding: 10px 25px;
    }

    .cart-empty {
      text-align: center;
      color: #777;
      margin-top: 60px;
      font-size: 14px;
      letter-spacing: 1px;
    }

    .cart-row {
      display: flex;
      gap: 15px;
      padding: 18px 0;
      border-bottom: 1px solid #f0f0f0;
      align-items: flex-start;
    }

    .cart-row img {
      width: 70px;
      height: 85px;
      object-fit: contain;
      background: #f5f5f5;
    }

    .cart-info {
      flex: 1;
    }

    .cart-name {
      font-size: 13px;
      font-weight: 600;
      letter-spacing: 1px;
    }

    .cart-price {
      font-size: 13px;
      color: #666;
      margin: 4px 0 10px;
    }

    .cart-qty {
      display: inline-flex;
      align-items: center;
      border: 1px solid #ddd;
    }

    .cart-qty button {
      width: 28px;
      height: 28px;
      background: none;
      border: none;
      color: #171717;
      cursor: pointer;
      font-size: 16px;
    }

    .cart-qty span {
      min-width: 28px;
      text-align: center;
      font-size: 13px;
    }

    .cart-remove {
      background: none;
      border: none;
      cursor: pointer;
      color: #999;
      font-size: 14px;
    }

    #cart-footer {
      padding: 25px;
      border-top: 1px solid #eee;
      display: none;
    }

    .cart-total-row {
      display: flex;
      justify-content: space-between;
      font-weight: 700;
      letter-spacing: 1px;
      margin-bottom: 18px;
    }

    #cart-footer .checkout-btn {
      width: 100%;
      padding: 15px;
      background: #171717;
      color: #fff;
      border: none;
      letter-spacing: 2px;
      font-size: 12px;
      cursor: pointer;
    }

    #cart-footer .clear-btn {
      width: 100%;
      padding: 12px;
      background: none;
      border: none;
      color: #777;
      font-size: 11px;
      letter-spacing: 2px;
      cursor: pointer;
      margin-top: 8px;
    }

    #toast {
      position: fixed;
      bottom: 30px;
      left: 50%;
      transform: translate(-50%, 20px);
      background: #171717;
      color: #fff;
      padding: 14px 26px;
      font-size: 12px;
      letter-spacing: 1.5px;
      opacity: 0;
      pointer-events: none;
      transition: all 0.3s ease;
      z-index: 1000;
      text-align: center;
    }

    #toast.show {
      opacity: 1;
      transform: translate(-50%, 0);
    }
  `;

  document.head.appendChild(style);

  const ui = document.createElement("div");

  ui.innerHTML = `
    <div id="cart-overlay" onclick="closeCart()"></div>

    <aside
      id="cart-drawer"
      aria-label="Shopping bag"
      aria-modal="true"
    >
      <div class="cart-header">
        <span>YOUR BAG</span>

        <button
          onclick="closeCart()"
          aria-label="Close bag"
        >✕</button>
      </div>

      <div id="cart-items"></div>

      <div id="cart-footer">
        <div class="cart-total-row">
          <span>TOTAL</span>
          <span id="cart-total">£0.00</span>
        </div>

        <button
          class="checkout-btn"
          onclick="checkout()"
        >CHECKOUT</button>

        <button
          class="clear-btn"
          onclick="clearCart()"
        >CLEAR BAG</button>
      </div>
    </aside>

    <div id="toast"></div>
  `;

  document.body.appendChild(ui);

  document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
      closeCart();
    }
  });
}


// ============================================
// 15. START STORE
// ============================================

function startStore() {
  buildCartUI();
  displayProducts();
  updateCartCount();
  renderCart();
  restoreCollection();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", startStore);
} else {
  startStore();
}
