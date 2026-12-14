const itemsBox = document.getElementById("cart-items");

function formatPeso(amount) {
  return "₱" + amount.toLocaleString("en-PH");
}

function showCart() {
  // Match each saved id with its product details
  const rows = getCart()
    .map(entry => ({ product: products.find(p => p.id === entry.id), quantity: entry.quantity }))
    .filter(row => row.product);

  itemsBox.innerHTML = rows.map(({ product, quantity }) => `
    <article class="card cart-item">
      <img src="assets/images/parts.svg#${product.category}" alt="${pcParts[product.category].name} illustration" width="150" height="100">
      <div>
        <h2>${product.name}</h2>
        <p class="cart-category">${pcParts[product.category].name}</p>
        <p>${formatPeso(product.price)} each</p>
      </div>
      <div class="quantity">
        <button type="button" data-action="decrease" data-id="${product.id}" aria-label="Decrease quantity of ${product.name}" ${quantity === 1 ? "disabled" : ""}>−</button>
        <span>${quantity}</span>
        <button type="button" data-action="increase" data-id="${product.id}" aria-label="Increase quantity of ${product.name}">+</button>
      </div>
      <p class="line-total">Subtotal: <strong>${formatPeso(product.price * quantity)}</strong></p>
      <button type="button" class="remove" data-action="remove" data-id="${product.id}">Remove</button>
    </article>`).join("");

  const total = rows.reduce((sum, row) => sum + row.product.price * row.quantity, 0);
  document.getElementById("cart-total").textContent = formatPeso(total);
  document.getElementById("cart-empty").hidden = rows.length > 0;
  document.getElementById("cart-summary").hidden = rows.length === 0;
}

itemsBox.addEventListener("click", event => {
  const button = event.target.closest("button[data-action]");
  if (!button) return;
  const { action, id } = button.dataset;
  let cart = getCart();

  if (action === "remove") {
    cart = cart.filter(entry => entry.id !== id);
  } else {
    const entry = cart.find(item => item.id === id);
    if (!entry) return;
    entry.quantity = Math.max(1, entry.quantity + (action === "increase" ? 1 : -1));
  }
  saveCart(cart);
  showCart();
});

// Draws the cart when the page opens, including after the Back button
window.addEventListener("pageshow", showCart);