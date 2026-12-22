
 // ===============================
 // VÉRANE STORE - script.js
 // ===============================

 // ---------- PRODUCTS ----------
 const products = [
   { id: "hoodie", name: "VÉRANE Essential Hoodie", price: 120, image: "hoodie.jpg" },
   { id: "tracksuit", name: "VÉRANE Signature Tracksuit", price: 145, image: "tracksuit.jpg" },
   { id: "shirt", name: "VÉRANE Designer Shirt", price: 35, image: "shirt.jpg" },
   { id: "joggers", name: "VÉRANE Joggers", price: 85, image: "joggers.jpg" },

   { id: "mens-cardigan", name: "VÉRANE Men's Black Cardigan (Pre-order)", price: 225, image: "mens-cardigan.jpeg" },
   { id: "womens-cardigan", name: "VÉRANE Women's Pink Cardigan (Pre-order)", price: 225, image: "womens-cardigan.jpeg" },
   { id: "storm-windbreaker", name: "VÉRANE STORM Windbreaker (Pre-order)", price: 165, image: "storm-windbreaker.jpeg" },

   // ---------- NEW PRODUCTS ----------
   {
     id: "ice-shadow-glasses",
     name: "VÉRANE ICE SHADOW Glasses",
     price: 55,
     image: "Ice Shadow Rimless Sunglasses.png"
   },
   {
     id: "white-belt",
     name: "VÉRANE Signature White Belt",
     price: 65,
     image: "Luxury VR Monogram White Belt.png"
   },
   {
     id: "edge-ice-blue-shorts",
     name: "VÉRANE EDGE Ice Blue Shorts",
     price: 60,
     image: "Icy Blue VÉRANE Athletic Shorts.png"
   }
 ];

 // ---------- CART STATE ----------
 // cart = [{ id: "hoodie", qty: 2 }, ...]
 const CART_KEY = "verane-cart";
 let cart = loadCart();

 function loadCart() {
   try {
     const saved = JSON.parse(localStorage.getItem(CART_KEY));
     if (!Array.isArray(saved)) return [];
     return saved.filter(item => getProduct(item.id) && item.qty > 0);
   } catch (error) {
     return [];
   }
 }

 function saveCart() {
   try {
     localStorage.setItem(CART_KEY, JSON.stringify(cart));
   } catch (error) {
     // storage blocked, cart just won't persist
   }
 }

 // ---------- HELPERS ----------
 function getProduct(id) {
   return products.find(product => product.id === id);
 }

 function formatPrice(amount) {
   return "£" + amount.toFixed(2);
 }

 function getCartCount() {
   return cart.reduce((sum, item) => sum + item.qty, 0);
 }

 function getCartTotal() {
   return cart.reduce((sum, item) => sum + getProduct(item.id).price * item.qty, 0);
 }

 // ---------- SHOP GRID ----------
 function displayProducts() {
   const container = document.getElementById("products");
   if (!container) return;

   container.innerHTML = products.map(product => `
     <div class="product-card">
       <div class="product-image">
         <img src="${product.image}" alt="${product.name}" onerror="this.style.visibility='hidden'">
       </div>
       <h3>${product.name}</h3>
       <p class="price">${formatPrice(product.price)}</p>
       <button class="add-to-bag" onclick="addToCart('${product.id}')">ADD TO BAG</button>
     </div>
   `).join("");
 }

 // ---------- CART ACTIONS ----------
 function addToCart(id) {
   const existing = cart.find(item => item.id === id);

   if (existing) {
     existing.qty += 1;
   } else {
     cart.push({ id: id, qty: 1 });
   }

   refreshCart();
   showToast(getProduct(id).name + " added to your bag");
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

 function refreshCart() {
   saveCart();
   updateCartCount();
   renderCart();
 }

 function updateCartCount() {
   const counter = document.getElementById("cart-count");
   if (counter) counter.textContent = getCartCount();
 }

 // ---------- CART DRAWER ----------
 function renderCart() {
   const list = document.getElementById("cart-items");
   const total = document.getElementById("cart-total");
   const footer = document.getElementById("cart-footer");
   if (!list || !total || !footer) return;

   if (cart.length === 0) {
     list.innerHTML = '<p class="cart-empty">Your bag is empty.</p>';
     footer.style.display = "none";
     return;
   }

   footer.style.display = "block";

   list.innerHTML = cart.map(item => {
     const product = getProduct(item.id);
     return `
       <div class="cart-row">
         <img src="${product.image}" alt="${product.name}" onerror="this.style.visibility='hidden'">
         <div class="cart-info">
           <p class="cart-name">${product.name}</p>
           <p class="cart-price">${formatPrice(product.price)}</p>
           <div class="cart-qty">
             <button onclick="changeQty('${item.id}', -1)" aria-label="Decrease quantity">−</button>
             <span>${item.qty}</span>
             <button onclick="changeQty('${item.id}', 1)" aria-label="Increase quantity">+</button>
           </div>
         </div>
         <button class="cart-remove" onclick="removeFromCart('${item.id}')" aria-label="Remove item">✕</button>
       </div>
     `;
   }).join("");

   total.textContent = formatPrice(getCartTotal());
 }

 function showCart() {
   const drawer = document.getElementById("cart-drawer");
   if (drawer.classList.contains("open")) {
     closeCart();
   } else {
     renderCart();
     drawer.classList.add("open");
     document.getElementById("cart-overlay").classList.add("open");
   }
 }

 function closeCart() {
   document.getElementById("cart-drawer").classList.remove("open");
   document.getElementById("cart-overlay").classList.remove("open");
 }

 function checkout() {
   alert("Checkout is coming soon. Total: " + formatPrice(getCartTotal()));
 }

 // ---------- TOAST ----------
 let toastTimer;

 function showToast(message) {
   const toast = document.getElementById("toast");
   if (!toast) return;

   toast.textContent = message;
   toast.classList.add("show");

   clearTimeout(toastTimer);
   toastTimer = setTimeout(() => toast.classList.remove("show"), 2200);
 }

 // ---------- BUILD CART UI (no HTML changes needed) ----------
 function buildCartUI() {
   const style = document.createElement("style");
   style.textContent = `
     #cart-overlay { position: fixed; inset: 0; background: rgba(0,0,0,0.4); opacity: 0; pointer-events: none; transition: opacity 0.3s ease; z-index: 998; }
     #cart-overlay.open { opacity: 1; pointer-events: auto; }
     #cart-drawer { position: fixed; top: 0; right: 0; height: 100%; width: min(400px, 100%); background: #fff; color: #171717; transform: translateX(100%); transition: transform 0.35s ease; z-index: 999; display: flex; flex-direction: column; box-shadow: -10px 0 40px rgba(0,0,0,0.12); }
     #cart-drawer.open { transform: translateX(0); }
     .cart-header { display: flex; justify-content: space-between; align-items: center; padding: 25px; border-bottom: 1px solid #eee; letter-spacing: 3px; font-size: 13px; font-weight: 700; }
     .cart-header button { background: none; border: none; font-size: 20px; cursor: pointer; }
     #cart-items { flex: 1; overflow-y: auto; padding: 10px 25px; }
     .cart-empty { text-align: center; color: #777; margin-top: 60px; font-size: 14px; letter-spacing: 1px; }
     .cart-row { display: flex; gap: 15px; padding: 18px 0; border-bottom: 1px solid #f0f0f0; align-items: flex-start; }
     .cart-row img { width: 70px; height: 85px; object-fit: cover; background: #e8e8e8; }
     .cart-info { flex: 1; }
     .cart-name { font-size: 13px; font-weight: 600; letter-spacing: 1px; }
     .cart-price { font-size: 13px; color: #666; margin: 4px 0 10px; }
     .cart-qty { display: inline-flex; align-items: center; border: 1px solid #ddd; }
     .cart-qty button { width: 28px; height: 28px; background: none; border: none; cursor: pointer; font-size: 16px; }
     .cart-qty span { min-width: 28px; text-align: center; font-size: 13px; }
     .cart-remove { background: none; border: none; cursor: pointer; color: #999; font-size: 14px; }
     #cart-footer { padding: 25px; border-top: 1px solid #eee; display: none; }
     .cart-total-row { display: flex; justify-content: space-between; font-weight: 700; letter-spacing: 1px; margin-bottom: 18px; }
     #cart-footer .checkout-btn { width: 100%; padding: 15px; background: #171717; color: #fff; border: none; letter-spacing: 2px; font-size: 12px; cursor: pointer; }
     #cart-footer .clear-btn { width: 100%; padding: 12px; background: none; border: none; color: #777; font-size: 11px; letter-spacing: 2px; cursor: pointer; margin-top: 8px; }
     #toast { position: fixed; bottom: 30px; left: 50%; transform: translate(-50%, 20px); background: #171717; color: #fff; padding: 14px 26px; font-size: 12px; letter-spacing: 1.5px; opacity: 0; pointer-events: none; transition: all 0.3s ease; z-index: 1000; text-align: center; }
     #toast.show { opacity: 1; transform: translate(-50%, 0); }
   `;
   document.head.appendChild(style);

   const ui = document.createElement("div");
   ui.innerHTML = `
     <div id="cart-overlay" onclick="closeCart()"></div>
     <aside id="cart-drawer" aria-label="Shopping bag">
       <div class="cart-header">
         <span>YOUR BAG</span>
         <button onclick="closeCart()" aria-label="Close bag">✕</button>
       </div>
       <div id="cart-items"></div>
       <div id="cart-footer">
         <div class="cart-total-row"><span>TOTAL</span><span id="cart-total">£0.00</span></div>
         <button class="checkout-btn" onclick="checkout()">CHECKOUT</button>
         <button class="clear-btn" onclick="clearCart()">CLEAR BAG</button>
       </div>
     </aside>
     <div id="toast"></div>
   `;
   document.body.appendChild(ui);

   document.addEventListener("keydown", event => {
     if (event.key === "Escape") closeCart();
   });
 }

 // ---------- START ----------
 buildCartUI();
 displayProducts();
 updateCartCount();
 renderCart();
