const PRODUCTS = [
  { id: 1, name: "Wireless Earbuds Pro", cat: "Audio", price: 1499, mrp: 2999, rating: "4.8", icon: "🎧", bg: "linear-gradient(135deg,#0284c7,#1e1b4b)", desc: "Active noise cancellation with deep bass and 30-hour battery life.", specs: ["35dB Active Noise Cancellation", "Bluetooth 5.3 + Low Latency Gaming Mode", "USB-C Fast Charge (10 min = 3 hrs)", "IPX5 Sweat & Splash Resistant"] },
  { id: 2, name: "Mechanical RGB Keyboard", cat: "Gaming", price: 2799, mrp: 4499, rating: "4.9", icon: "⌨️", bg: "linear-gradient(135deg,#7c3aed,#1e293b)", desc: "Compact 75% hot-swappable mechanical keyboard with tactile blue switches.", specs: ["18 Custom RGB Backlight Modes", "Hot-Swappable Mechanical Switches", "Detachable Type-C Braided Cable", "Full Anti-Ghosting N-Key Rollover"] },
  { id: 3, name: "Smart Watch AMOLED X", cat: "Wearables", price: 2499, mrp: 4999, rating: "4.6", icon: "⌚", bg: "linear-gradient(135deg,#059669,#0f172a)", desc: "1.43-inch AMOLED display with Bluetooth calling and 100+ sports modes.", specs: ["Always-On AMOLED 60Hz Display", "Heart Rate, SpO2 & Sleep Tracking", "7-Day Battery Backup", "IP68 Dust & Water Resistant"] },
  { id: 4, name: "Power Bank 20000mAh", cat: "Accessories", price: 1699, mrp: 2799, rating: "4.7", icon: "🔋", bg: "linear-gradient(135deg,#ea580c,#1e293b)", desc: "22.5W fast-charging pocket power bank with dual USB and Type-C ports.", specs: ["22.5W PD + QC 3.0 Fast Charge", "Charge 3 Devices Simultaneously", "LED Digital Battery Percentage", "12-Layer Circuit Protection"] },
  { id: 5, name: "Pro Gaming Mouse 7200 DPI", cat: "Gaming", price: 899, mrp: 1599, rating: "4.7", icon: "🖱️", bg: "linear-gradient(135deg,#db2777,#1e1b4b)", desc: "Ultra-lightweight honeycomb gaming mouse with 6 programmable buttons.", specs: ["Adjustable 800–7200 DPI Sensor", "68g Featherweight Ergonomic Design", "RGB Breathing Light Strip", "10 Million Clicks Lifespan"] },
  { id: 6, name: "Laptop Cooling Pad Dual", cat: "Accessories", price: 1199, mrp: 1999, rating: "4.5", icon: "💻", bg: "linear-gradient(135deg,#2563eb,#0f172a)", desc: "Silent dual-fan cooling stand with 5 adjustable height angles.", specs: ["Fits 13 to 17-inch Laptops", "Dual 140mm Ultra-Silent Fans", "2 Extra USB Passthrough Ports", "Anti-Slip Metal Mesh Surface"] }
];

const getCart = () => JSON.parse(localStorage.getItem("tk_cart") || "[]");
const saveCart = (c) => { localStorage.setItem("tk_cart", JSON.stringify(c)); renderNav(); };
const getUsers = () => JSON.parse(localStorage.getItem("tk_users") || "[]");
const saveUsers = (u) => localStorage.setItem("tk_users", JSON.stringify(u));
const getUser = () => JSON.parse(localStorage.getItem("tk_user") || "null");
const getOrders = () => JSON.parse(localStorage.getItem("tk_orders") || "[]");
const saveOrders = (o) => localStorage.setItem("tk_orders", JSON.stringify(o));

function showToast(msg) {
  let t = document.getElementById("toast");
  if (!t) { t = document.createElement("div"); t.id = "toast"; t.className = "toast"; document.body.appendChild(t); }
  t.textContent = msg;
  t.style.display = "block";
  clearTimeout(window._t);
  window._t = setTimeout(() => t.style.display = "none", 2200);
}

function addToCart(id, qty = 1) {
  const cart = getCart();
  const item = cart.find(i => i.id === id);
  if (item) item.qty += qty;
  else cart.push({ id, qty });
  saveCart(cart);
  showToast("Added to Cart!");
}

function logout() {
  localStorage.removeItem("tk_user");
  location.href = "index.html";
}

function renderNav() {
  const el = document.getElementById("navbar");
  if (!el) return;
  const count = getCart().reduce((s, i) => s + i.qty, 0);
  const user = getUser();
  el.innerHTML = `
    <a href="index.html" class="logo">TechKart</a>
    <div class="nav-links">
      <a href="index.html">Shop</a>
      <a href="cart.html">Cart <span class="badge">${count}</span></a>
      <a href="orders.html">Orders</a>
      ${user ? `<a href="#" onclick="logout()">Logout (${user.name.split(" ")[0]})</a>` : `<a href="auth.html" class="pill active">Login</a>`}
    </div>`;
}