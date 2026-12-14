const CART_KEY = "specora_cart";

// The cart is saved like this: [{ id: "cpu-1", quantity: 2 }]
function getCart() {
  try {
    const saved = JSON.parse(localStorage.getItem(CART_KEY));
    return Array.isArray(saved) ? saved : [];
  } catch (error) {
    return [];
  }
}

function saveCart(cart) {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
  // New: redraw the navigation so its count stays current
  if (typeof renderHeader === "function") renderHeader();
}

function addToCart(id) {
  const cart = getCart();
  const item = cart.find(entry => entry.id === id);
  if (item) {
    item.quantity += 1;
  } else {
    cart.push({ id: id, quantity: 1 });
  }
  saveCart(cart);
}

function getCartCount() {
  return getCart().reduce((total, item) => total + item.quantity, 0);
}