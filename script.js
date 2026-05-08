const categories = [
  "Sandwich",
  "Burger",
  "Pizza",
  "Jain Pizza",
  "Pasta",
  "Chinese Starters",
  "Maggie",
  "Shakes",
  "Coffee",
  "Desserts",
  "Beverages"
];

const menu = [
  item("Sandwich", "Masala Sandwich", "Classic masala filling in toasted bread.", [39, 69]),
  item("Sandwich", "Masala Cheese Sandwich", "Masala sandwich upgraded with melted cheese.", [69, 89]),
  item("Sandwich", "Indori Masala Sandwich", "Indori-style spice blend with fresh vegetables.", [59, 79]),
  item("Sandwich", "Indori Masala Cheese Sandwich", "Indori masala with a rich cheese layer.", [79, 99]),
  item("Sandwich", "Veg Sandwich", "Fresh vegetable sandwich with house chutney.", [49, 69]),
  item("Sandwich", "Veg Cheese Sandwich", "Vegetable sandwich with creamy cheese.", [69, 89]),
  item("Sandwich", "Peri Peri Sandwich", "Spicy peri peri seasoning and crunchy veg.", [79, 99]),
  item("Sandwich", "Peri Peri Veg Cheese Sandwich", "Peri peri veg sandwich with extra cheese.", [99, 119]),
  item("Sandwich", "Cheese Chutney Sandwich", "Cheese and signature chutney in toasted bread.", [79, 99]),
  item("Sandwich", "Chilli Cheese Sandwich", "Large spicy chilli cheese sandwich.", 119),
  item("Sandwich", "Corn Cheese Sandwich", "Sweet corn with creamy cheese filling.", [89, 109]),
  item("Sandwich", "Paneer Cheese Sandwich", "Paneer and cheese packed in a grilled sandwich.", [99, 119]),
  item("Sandwich", "Paneer Tandoori Sandwich", "Tandoori paneer with cafe spices.", [99, 119]),
  item("Sandwich", "Paneer Makhani Cheese Sandwich", "Paneer makhani with cheese.", [99, 119]),
  item("Sandwich", "Paneer Tikka Sandwich", "Large paneer tikka sandwich.", 119),
  item("Sandwich", "Raspberry Sandwich", "Sweet and savory cafe-style special.", 119),
  item("Sandwich", "Special Two Brothers Jumbo Sandwich", "Signature jumbo sandwich for big hunger.", [100, 120]),
  item("Sandwich", "Jain Corn Cheese Sandwich", "Jain-friendly corn cheese sandwich.", 119),
  item("Sandwich", "Jain Paneer Cheese Sandwich", "Jain-friendly paneer cheese sandwich.", 129),
  item("Sandwich", "Jain Special Jumbo Sandwich", "Jain-friendly jumbo special.", 129),

  item("Burger", "Aaloo Tikki Burger", "Crispy aloo tikki with sauces.", 49),
  item("Burger", "Veg Aloo Tikki Burger", "Veg loaded aloo tikki burger.", 69),
  item("Burger", "Veg Cheese Tikki Burger", "Veg tikki burger with cheese.", 89),
  item("Burger", "Veg Paneer Tikki Burger", "Paneer tikki burger with fresh toppings.", 89),
  item("Burger", "Veg Paneer Tikki Cheese Burger", "Paneer tikki with melted cheese.", 99),
  item("Burger", "Paneer Makhani Cheese Burger", "Paneer makhani sauce and cheese.", 109),
  item("Burger", "Paneer Tandoori Cheese Burger", "Tandoori paneer with cheese.", 109),
  item("Burger", "Mexican Cheese Burger", "Mexican-style cheese burger.", 109),
  item("Burger", "Two Brothers Special Burger", "Cafe signature loaded burger.", 99),

  item("Pizza", "Margarita", "Classic cheese pizza.", [99, 169]),
  item("Pizza", "Veg Cheese Pizza", "Vegetables with cheese.", [99, 169]),
  item("Pizza", "Veg Loaded Pizza", "Loaded vegetable toppings.", [149, 199]),
  item("Pizza", "Corn Cheese Pizza", "Corn and cheese topping.", [119, 199]),
  item("Pizza", "Paneer Cheese Pizza", "Paneer and cheese pizza.", [169, 229]),
  item("Pizza", "Paneer Tandoori Pizza", "Tandoori paneer pizza.", [179, 249]),
  item("Pizza", "Paneer Makhani Pizza", "Paneer makhani pizza.", [189, 259]),
  item("Pizza", "Cheese Burst", "Extra cheese burst base.", [199, 299]),
  item("Pizza", "Pepe Paneer Pizza", "Paneer pizza with peppery flavor.", [179, 239]),
  item("Pizza", "Mexican Delight Pizza", "Mexican-style loaded pizza.", [189, 259]),
  item("Pizza", "Two Brothers Special Pizza", "Signature pizza with premium toppings.", [199, 299]),

  item("Jain Pizza", "Jain Margarita", "Jain classic cheese pizza.", [109, 179]),
  item("Jain Pizza", "Jain Veg Cheese Pizza", "Jain vegetable cheese pizza.", [109, 179]),
  item("Jain Pizza", "Jain Veg Loaded Pizza", "Jain loaded vegetable toppings.", [159, 209]),
  item("Jain Pizza", "Jain Corn Cheese Pizza", "Jain corn and cheese pizza.", [129, 209]),
  item("Jain Pizza", "Jain Paneer Cheese Pizza", "Jain paneer and cheese pizza.", [179, 239]),
  item("Jain Pizza", "Jain Paneer Tandoori Pizza", "Jain tandoori paneer pizza.", [189, 259]),
  item("Jain Pizza", "Jain Paneer Makhani Pizza", "Jain paneer makhani pizza.", [199, 269]),
  item("Jain Pizza", "Jain Cheese Burst", "Jain extra cheese burst pizza.", [209, 309]),
  item("Jain Pizza", "Jain Pepe Paneer Pizza", "Jain paneer pizza with peppery flavor.", [189, 249]),
  item("Jain Pizza", "Jain Two Brothers Special Pizza", "Jain signature pizza.", [199, 299]),

  item("Pasta", "White Sauce Pasta", "Creamy white sauce pasta.", 119),
  item("Pasta", "White Sauce Baked Cheese Pasta", "White sauce pasta baked with cheese.", 149),
  item("Pasta", "Red Sauce Pasta", "Tangy red sauce pasta.", 119),
  item("Pasta", "Red Sauce Baked Cheese Pasta", "Red sauce pasta baked with cheese.", 149),
  item("Pasta", "Hot Garlic Pasta", "Hot garlic pasta with bold spice.", 129),
  item("Pasta", "Hot Garlic Baked Cheese Pasta", "Hot garlic pasta baked with cheese.", 149),

  item("Chinese Starters", "Manchurian Gravy", "Veg manchurian in gravy.", 119),
  item("Chinese Starters", "Manchurian Dry", "Dry manchurian starter.", 129),
  item("Chinese Starters", "Veg Fried Rice", "Classic veg fried rice.", 119),
  item("Chinese Starters", "Manchurian Fried Rice", "Fried rice with manchurian.", 139),
  item("Chinese Starters", "Corn Fried Rice", "Fried rice with sweet corn.", 129),
  item("Chinese Starters", "Schezwan Fried Rice", "Spicy schezwan fried rice.", 119),
  item("Chinese Starters", "Paneer Fried Rice", "Fried rice with paneer.", 149),
  item("Chinese Starters", "Mushroom Fried Rice", "Fried rice with mushroom.", 149),
  item("Chinese Starters", "Mixed Fried Rice", "Loaded mixed fried rice.", 159),
  item("Chinese Starters", "Chilli Paneer", "Spicy chilli paneer starter.", 169),
  item("Chinese Starters", "Chilli Paneer Gravy", "Chilli paneer with gravy.", 159),
  item("Chinese Starters", "Veg Noodles", "Classic veg noodles.", 89),
  item("Chinese Starters", "Veg Paneer Noodles", "Veg noodles with paneer.", 129),
  item("Chinese Starters", "Hakka Noodles", "Street-style hakka noodles.", 89),
  item("Chinese Starters", "Paneer Hakka Noodles", "Hakka noodles with paneer.", 129),
  item("Chinese Starters", "Schezwan Noodles", "Spicy schezwan noodles.", 99),
  item("Chinese Starters", "Paneer Schezwan Noodles", "Schezwan noodles with paneer.", 139),
  item("Chinese Starters", "Manchurian Noodles", "Noodles with manchurian.", 129),
  item("Chinese Starters", "Chilli Potato", "Crispy chilli potato.", 149),
  item("Chinese Starters", "Honey Chilli Potato", "Sweet and spicy honey chilli potato.", 159),
  item("Chinese Starters", "Chinese Macaroni", "Chinese-style macaroni.", 99),

  item("Maggie", "Plain Maggie", "Simple comfort bowl.", 49),
  item("Maggie", "Masala Maggie", "Classic masala Maggie.", 59),
  item("Maggie", "Double Masala Maggie", "Extra masala Maggie.", 69),
  item("Maggie", "Veg Maggie", "Maggie with vegetables.", 59),
  item("Maggie", "Veg Cheese Maggie", "Veg Maggie with cheese.", 79),
  item("Maggie", "Corn Maggie", "Maggie with corn.", 69),
  item("Maggie", "Corn Cheese Maggie", "Corn Maggie with cheese.", 79),
  item("Maggie", "Punjabi Tadka Maggie", "Punjabi tadka flavor.", 79),
  item("Maggie", "Schezwan Maggie", "Spicy schezwan Maggie.", 79),
  item("Maggie", "Chilli Garlic Maggie", "Chilli garlic Maggie.", 79),
  item("Maggie", "Paneer Maggie", "Paneer loaded Maggie.", 79),
  item("Maggie", "Paneer Cheese Maggie", "Paneer Maggie with cheese.", 89),
  item("Maggie", "Two Brothers Special Maggie", "Cafe special loaded Maggie.", 99),

  item("Shakes", "Chocolate Shake", "Thick chilled chocolate shake.", 99),
  item("Shakes", "Oreo Shake", "Creamy Oreo shake.", 119),
  item("Coffee", "Hot Coffee", "Fresh cafe-style hot coffee.", 49),
  item("Coffee", "Cold Coffee", "Chilled coffee with a smooth finish.", 89),
  item("Desserts", "Brownie", "Rich chocolate brownie.", 99),
  item("Desserts", "Ice Cream Cup", "Simple chilled dessert cup.", 69),
  item("Beverages", "Fresh Lime Soda", "Refreshing lime soda.", 59),
  item("Beverages", "Mineral Water", "Packaged drinking water.", 20)
];

const statusFlow = ["New Order", "Accepted", "Preparing", "Ready to Serve", "Served"];
let activeCategory = "Sandwich";
let cart = readStore("twoBrothersCart", []);
let orders = [];
let orderHistory = [];
let isAdminLoggedIn = false;
let db = null;
let auth = null;
let liveOrdersUnsubscribe = null;
let historyUnsubscribe = null;

const tabsEl = document.querySelector("#categoryTabs");
const menuGridEl = document.querySelector("#menuGrid");
const cartDrawer = document.querySelector("#cartDrawer");
const drawerScrim = document.querySelector("#drawerScrim");
const cartItemsEl = document.querySelector("#cartItems");
const checkoutItemsEl = document.querySelector("#checkoutItems");
const ordersBoardEl = document.querySelector("#ordersBoard");
const historyBoardEl = document.querySelector("#historyBoard");
const historyTotalEl = document.querySelector("#historyTotal");
const adminLoginForm = document.querySelector("#adminLoginForm");
const adminPanel = document.querySelector("#adminPanel");
const adminLoginMessage = document.querySelector("#adminLoginMessage");
const firebaseConfig = window.TWO_BROTHERS_FIREBASE_CONFIG || {};
const firebaseReady = Boolean(
  window.firebase &&
  firebaseConfig.apiKey &&
  firebaseConfig.projectId &&
  !firebaseConfig.apiKey.includes("PASTE") &&
  !firebaseConfig.projectId.includes("PASTE")
);

if (firebaseReady) {
  firebase.initializeApp(firebaseConfig);
  db = firebase.firestore();
  auth = firebase.auth();
  auth.onAuthStateChanged(user => {
    if (user) {
      showAdminPanel();
    } else {
      hideAdminPanel();
    }
  });
} else {
  adminLoginMessage.textContent = "Firebase is not configured yet. Paste your config in firebase-config.js.";
}

document.body.classList.add("loading");

window.addEventListener("load", () => {
  const loader = document.querySelector("#introLoader");

  window.setTimeout(() => {
    document.body.classList.remove("loading");
    document.body.classList.add("ready");
    loader.classList.add("hide");
  }, 2100);
});

function item(category, name, description, prices) {
  const id = `${category}-${name}`.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
  const priceOptions = Array.isArray(prices)
    ? prices.map((price, index) => ({ label: index === 0 ? "Regular" : "Large", price }))
    : [{ label: "Only", price: prices }];
  return { id, category, name, description, priceOptions };
}

function readStore(key, fallback) {
  try {
    return JSON.parse(localStorage.getItem(key)) ?? fallback;
  } catch {
    return fallback;
  }
}

function writeStore(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

function formatMoney(value) {
  return `Rs. ${value}`;
}

function renderCategories() {
  tabsEl.innerHTML = categories.map(category => `
    <button class="${category === activeCategory ? "active" : ""}" type="button" data-category="${category}">
      ${category}
    </button>
  `).join("");
}

function renderMenu() {
  const visibleItems = menu.filter(food => food.category === activeCategory);
  menuGridEl.innerHTML = visibleItems.map(food => {
    const priceText = food.priceOptions.map(option => `${option.label}: ${formatMoney(option.price)}`).join(" / ");
    const options = food.priceOptions.map(option => `
      <option value="${option.price}">${option.label} - ${formatMoney(option.price)}</option>
    `).join("");
    return `
      <article class="menu-card">
        <div class="menu-body">
          <div class="menu-title-row">
            <h3>${food.name}</h3>
            <span class="price">${priceText}</span>
          </div>
          <p class="description">${food.description}</p>
          <label>
            Size / Price
            <select data-price-select="${food.id}">${options}</select>
          </label>
          <button class="btn btn-primary" type="button" data-add="${food.id}">Add to Cart</button>
        </div>
      </article>
    `;
  }).join("");
}

function renderCart() {
  const totalItems = cart.reduce((sum, line) => sum + line.quantity, 0);
  const totalPrice = cart.reduce((sum, line) => sum + line.price * line.quantity, 0);

  document.querySelector("#cartCount").textContent = totalItems;
  document.querySelector("#cartTotal").textContent = formatMoney(totalPrice);
  document.querySelector("#checkoutTotal").textContent = formatMoney(totalPrice);

  if (!cart.length) {
    cartItemsEl.className = "cart-items empty-state";
    cartItemsEl.textContent = "No items selected yet.";
    checkoutItemsEl.className = "checkout-items empty-state";
    checkoutItemsEl.textContent = "Your cart is empty.";
    return;
  }

  cartItemsEl.className = "cart-items";
  checkoutItemsEl.className = "checkout-items";
  cartItemsEl.innerHTML = cart.map(renderCartLine).join("");
  checkoutItemsEl.innerHTML = cart.map(line => `
    <div class="checkout-line">
      <div>
        <span class="line-name">${line.name}</span>
        <span class="line-meta">${line.size} | ${line.quantity} x ${formatMoney(line.price)}</span>
      </div>
      <strong>${formatMoney(line.price * line.quantity)}</strong>
    </div>
  `).join("");
}

function renderCartLine(line) {
  return `
    <div class="cart-line">
      <div>
        <span class="line-name">${line.name}</span>
        <span class="line-meta">${line.size} | ${formatMoney(line.price)} each</span>
      </div>
      <div class="quantity-controls">
        <button class="quantity-btn" data-qty="${line.key}" data-delta="-1" type="button">-</button>
        <strong>${line.quantity}</strong>
        <button class="quantity-btn" data-qty="${line.key}" data-delta="1" type="button">+</button>
        <button class="quantity-btn remove-btn" data-remove="${line.key}" type="button">x</button>
      </div>
    </div>
  `;
}

function addToCart(foodId) {
  const food = menu.find(entry => entry.id === foodId);
  const select = document.querySelector(`[data-price-select="${foodId}"]`);
  const price = Number(select.value);
  const selectedOption = food.priceOptions.find(option => option.price === price);
  const key = `${foodId}-${selectedOption.label}-${price}`;
  const existingLine = cart.find(line => line.key === key);

  if (existingLine) {
    existingLine.quantity += 1;
  } else {
    cart.push({
      key,
      id: food.id,
      name: food.name,
      category: food.category,
      size: selectedOption.label,
      price,
      quantity: 1
    });
  }

  writeStore("twoBrothersCart", cart);
  renderCart();
  openCart();
}

function updateQuantity(key, delta) {
  cart = cart.map(line => line.key === key ? { ...line, quantity: line.quantity + delta } : line)
    .filter(line => line.quantity > 0);
  writeStore("twoBrothersCart", cart);
  renderCart();
}

function removeLine(key) {
  cart = cart.filter(line => line.key !== key);
  writeStore("twoBrothersCart", cart);
  renderCart();
}

function openCart() {
  cartDrawer.classList.add("open");
  drawerScrim.classList.add("open");
}

function closeCart() {
  cartDrawer.classList.remove("open");
  drawerScrim.classList.remove("open");
}

async function placeOrder(event) {
  event.preventDefault();
  const tableNumber = document.querySelector("#tableNumber").value.trim();
  const customerName = document.querySelector("#customerName").value.trim();
  const message = document.querySelector("#orderMessage");

  if (!firebaseReady) {
    message.textContent = "Firebase is not configured yet. Paste your config in firebase-config.js before using this in store.";
    return;
  }

  if (!cart.length) {
    message.textContent = "Please add at least one food item before placing the order.";
    return;
  }

  if (!tableNumber) {
    message.textContent = "Please enter your table number for food serving.";
    return;
  }

  const order = {
    id: `TB-${Date.now().toString().slice(-6)}`,
    tableNumber,
    customerName: customerName || "Guest",
    items: cart,
    total: cart.reduce((sum, line) => sum + line.price * line.quantity, 0),
    status: "New Order",
    time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    date: todayKey(),
    createdAtMs: Date.now(),
    createdAt: firebase.firestore.FieldValue.serverTimestamp()
  };

  try {
    await db.collection("orders").add(order);
    cart = [];
    writeStore("twoBrothersCart", cart);
    event.target.reset();
    message.textContent = `Order ${order.id} placed for table ${tableNumber}.`;
    renderCart();
    closeCart();
  } catch (error) {
    message.textContent = `Order could not be placed: ${friendlyFirebaseError(error)}`;
  }
}

function renderOrders() {
  if (!isAdminLoggedIn) {
    return;
  }

  if (!orders.length) {
    ordersBoardEl.innerHTML = `<div class="empty-state">No incoming orders yet. Use the customer checkout or add a demo order.</div>`;
    return;
  }

  ordersBoardEl.innerHTML = orders.map(order => `
    <article class="order-card">
      <div class="order-meta">
        <div>
          <div class="order-id">${order.id}</div>
          <strong>Table ${order.tableNumber}</strong>
          <div class="line-meta">${order.customerName} | ${order.time}</div>
        </div>
        <span class="status-badge">${order.status}</span>
      </div>
      <ul class="order-items">
        ${order.items.map(line => `<li>${line.quantity} x ${line.name} <span class="line-meta">${line.size}</span></li>`).join("")}
      </ul>
      <div class="total-row">
        <span>Total Price</span>
        <strong>${formatMoney(order.total)}</strong>
      </div>
      <div class="status-actions">
        ${statusFlow.map(status => `
          <button class="${status === order.status ? "active" : ""}" type="button" data-status="${status}" data-order="${order.id}">
            ${status}
          </button>
        `).join("")}
        <button class="complete-btn" type="button" data-complete="${order.id}">Served & Completed</button>
      </div>
    </article>
  `).join("");
}

async function updateOrderStatus(orderId, status) {
  const order = orders.find(entry => entry.id === orderId);
  if (!order || !order.firebaseDocId) return;
  await db.collection("orders").doc(order.firebaseDocId).update({ status });
}

async function addDemoOrder() {
  if (!firebaseReady || !isAdminLoggedIn) return;

  const demoItems = [
    { key: "demo-1", name: "Two Brothers Special Pizza", size: "Large", price: 299, quantity: 1 },
    { key: "demo-2", name: "Cold Coffee", size: "Only", price: 89, quantity: 2 }
  ];

  await db.collection("orders").add({
    id: `TB-${Date.now().toString().slice(-6)}`,
    tableNumber: Math.floor(Math.random() * 12) + 1,
    customerName: "Demo Customer",
    items: demoItems,
    total: demoItems.reduce((sum, line) => sum + line.price * line.quantity, 0),
    status: "New Order",
    time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    date: todayKey(),
    createdAtMs: Date.now(),
    createdAt: firebase.firestore.FieldValue.serverTimestamp()
  });
}

function todayKey() {
  return new Date().toISOString().slice(0, 10);
}

async function completeOrder(orderId) {
  const order = orders.find(entry => entry.id === orderId);
  if (!order || !order.firebaseDocId) return;

  const { firebaseDocId, ...orderData } = order;
  const completedOrder = {
    ...orderData,
    status: "Served & Completed",
    completedTime: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    completedAtMs: Date.now(),
    completedAt: firebase.firestore.FieldValue.serverTimestamp(),
    date: todayKey()
  };

  const orderRef = db.collection("orders").doc(order.firebaseDocId);
  const historyRef = db.collection("orderHistory").doc();
  const batch = db.batch();
  batch.set(historyRef, completedOrder);
  batch.delete(orderRef);
  await batch.commit();
}

function renderHistory() {
  if (!isAdminLoggedIn) {
    return;
  }

  const todayOrders = orderHistory.filter(order => order.date === todayKey());
  const total = todayOrders.reduce((sum, order) => sum + order.total, 0);
  historyTotalEl.textContent = formatMoney(total);

  if (!todayOrders.length) {
    historyBoardEl.innerHTML = `<div class="empty-state">No completed orders recorded today.</div>`;
    return;
  }

  historyBoardEl.innerHTML = todayOrders.map(order => `
    <article class="order-card">
      <div class="order-meta">
        <div>
          <div class="order-id">${order.id}</div>
          <strong>Table ${order.tableNumber}</strong>
          <div class="line-meta">${order.customerName} | Ordered ${order.time} | Completed ${order.completedTime}</div>
        </div>
        <span class="status-badge">${order.status}</span>
      </div>
      <ul class="order-items">
        ${order.items.map(line => `<li>${line.quantity} x ${line.name} <span class="line-meta">${line.size}</span></li>`).join("")}
      </ul>
      <div class="total-row">
        <span>Total Price</span>
        <strong>${formatMoney(order.total)}</strong>
      </div>
    </article>
  `).join("");
}

async function clearTodayHistory() {
  if (!firebaseReady || !isAdminLoggedIn) return;

  const todayOrders = orderHistory.filter(order => order.date === todayKey() && order.firebaseDocId);
  const batch = db.batch();
  todayOrders.forEach(order => {
    batch.delete(db.collection("orderHistory").doc(order.firebaseDocId));
  });
  await batch.commit();
}

async function loginAdmin(event) {
  event.preventDefault();
  const email = document.querySelector("#adminUser").value.trim();
  const password = document.querySelector("#adminPassword").value.trim();

  if (!firebaseReady) {
    adminLoginMessage.textContent = "Firebase is not configured yet. Paste your config in firebase-config.js.";
    return;
  }

  try {
    await auth.signInWithEmailAndPassword(email, password);
    adminLoginMessage.textContent = "";
  } catch (error) {
    adminLoginMessage.textContent = "Invalid staff login. Create this staff user in Firebase Authentication.";
  }
}

async function logoutAdmin() {
  if (auth) {
    await auth.signOut();
  }
}

function showAdminPanel() {
  isAdminLoggedIn = false;
  isAdminLoggedIn = true;
  adminLoginForm.classList.add("hidden");
  adminPanel.classList.remove("hidden");
  subscribeLiveOrders();
  subscribeHistory();
}

function hideAdminPanel() {
  isAdminLoggedIn = false;
  adminPanel.classList.add("hidden");
  adminLoginForm.classList.remove("hidden");
  adminLoginForm.reset();
  ordersBoardEl.innerHTML = "";
  historyBoardEl.innerHTML = "";
  historyTotalEl.textContent = formatMoney(0);

  if (liveOrdersUnsubscribe) {
    liveOrdersUnsubscribe();
    liveOrdersUnsubscribe = null;
  }

  if (historyUnsubscribe) {
    historyUnsubscribe();
    historyUnsubscribe = null;
  }
}

function subscribeLiveOrders() {
  if (!firebaseReady || liveOrdersUnsubscribe) return;

  liveOrdersUnsubscribe = db.collection("orders").onSnapshot(snapshot => {
    orders = snapshot.docs
      .map(doc => ({ firebaseDocId: doc.id, ...doc.data() }))
      .sort((a, b) => (b.createdAtMs || 0) - (a.createdAtMs || 0));
    renderOrders();
  }, error => {
    ordersBoardEl.innerHTML = `<div class="empty-state">Could not load live orders: ${friendlyFirebaseError(error)}</div>`;
  });
}

function subscribeHistory() {
  if (!firebaseReady || historyUnsubscribe) return;

  historyUnsubscribe = db.collection("orderHistory")
    .where("date", "==", todayKey())
    .onSnapshot(snapshot => {
      orderHistory = snapshot.docs
        .map(doc => ({ firebaseDocId: doc.id, ...doc.data() }))
        .sort((a, b) => (b.completedAtMs || 0) - (a.completedAtMs || 0));
      renderHistory();
    }, error => {
      historyBoardEl.innerHTML = `<div class="empty-state">Could not load order history: ${friendlyFirebaseError(error)}</div>`;
    });
}

function friendlyFirebaseError(error) {
  if (!error) {
    return "unknown Firebase error.";
  }

  const code = error.code || "unknown";
  if (code === "permission-denied") {
    return "permission denied. Publish the Firestore rules from firebase-rules.txt.";
  }

  if (code === "unavailable") {
    return "Firebase is unavailable. Check internet connection and try again.";
  }

  if (code === "failed-precondition") {
    return "Firestore needs an index or setup step. Open Firebase Console for the required link.";
  }

  return `${code}. ${error.message || "Check Firebase Console setup."}`;
}

tabsEl.addEventListener("click", event => {
  const button = event.target.closest("[data-category]");
  if (!button) return;
  activeCategory = button.dataset.category;
  renderCategories();
  renderMenu();
});

menuGridEl.addEventListener("click", event => {
  const button = event.target.closest("[data-add]");
  if (!button) return;
  addToCart(button.dataset.add);
});

cartItemsEl.addEventListener("click", event => {
  const quantityButton = event.target.closest("[data-qty]");
  const removeButton = event.target.closest("[data-remove]");

  if (quantityButton) {
    updateQuantity(quantityButton.dataset.qty, Number(quantityButton.dataset.delta));
  }

  if (removeButton) {
    removeLine(removeButton.dataset.remove);
  }
});

ordersBoardEl.addEventListener("click", event => {
  const button = event.target.closest("[data-order]");
  const completeButton = event.target.closest("[data-complete]");

  if (button) {
    updateOrderStatus(button.dataset.order, button.dataset.status);
  }

  if (completeButton) {
    completeOrder(completeButton.dataset.complete);
  }
});

document.querySelector("#cartToggle").addEventListener("click", openCart);
document.querySelector("#closeCart").addEventListener("click", closeCart);
drawerScrim.addEventListener("click", closeCart);
document.querySelector("#checkoutBtn").addEventListener("click", closeCart);
document.querySelector("#checkoutForm").addEventListener("submit", placeOrder);
document.querySelector("#seedOrderBtn").addEventListener("click", addDemoOrder);
document.querySelector("#clearHistoryBtn").addEventListener("click", clearTodayHistory);
document.querySelector("#adminLogoutBtn").addEventListener("click", logoutAdmin);
adminLoginForm.addEventListener("submit", loginAdmin);

renderCategories();
renderMenu();
renderCart();
