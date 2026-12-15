const ORDER_KEY = "specora_last_order";
const form = document.getElementById("checkout-form");

// One check for each field; an empty message means it passed
const rules = {
  name: value => value ? "" : "Enter your full name.",
  email: value => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) ? "" : "Enter an email like name@example.com.",
  phone: value => /^(09|\+639)\d{9}$/.test(value.replace(/[\s-]/g, "")) ? "" : "Enter a number like 09123456789.",
  address: value => value ? "" : "Enter your billing address."
};

function setText(id, text) {
  document.getElementById(id).textContent = text;
}

function formatPeso(amount) {
  return "₱" + amount.toLocaleString("en-PH");
}

// Joins the saved cart with the product details
function getOrderLines() {
  return getCart().map(entry => {
    const product = products.find(p => p.id === entry.id);
    return product && { name: product.name, category: product.category, price: product.price, quantity: entry.quantity };
  }).filter(Boolean);
}

function getTotal(lines) {
  return lines.reduce((sum, line) => sum + line.price * line.quantity, 0);
}

function linesHtml(lines) {
  return lines.map(line => `
    <div class="order-line">
      <img src="assets/images/parts.svg#${line.category}" alt="" width="72" height="48">
      <p><strong>${line.name}</strong><br>
      ${line.quantity} × ${formatPeso(line.price)} = ${formatPeso(line.price * line.quantity)}</p>
    </div>`).join("");
}

// Shows either the checkout form or the confirmation
function showPage() {
  const order = JSON.parse(localStorage.getItem(ORDER_KEY));
  const confirmed = location.hash === "#confirmation" && order !== null;
  document.getElementById("checkout-view").hidden = confirmed;
  document.getElementById("confirmation-view").hidden = !confirmed;

  if (confirmed) {
    setText("order-ref", order.reference);
    setText("order-name", order.name);
    setText("order-payment", order.payment);
    setText("confirmed-total", formatPeso(order.total));
    document.getElementById("confirmed-items").innerHTML = linesHtml(order.lines);
    window.scrollTo(0, 0);
    return;
  }

  const lines = getOrderLines();
  document.getElementById("checkout-empty").hidden = lines.length > 0;
  document.getElementById("checkout-content").hidden = lines.length === 0;
  document.getElementById("order-summary").innerHTML = linesHtml(lines);
  setText("order-total", formatPeso(getTotal(lines)));
}

function checkField(id) {
  const field = document.getElementById(id);
  const message = rules[id](field.value.trim());
  setText(`${id}-error`, message);
  field.setAttribute("aria-invalid", message !== "");
  return message === "";
}

form.addEventListener("submit", event => {
  event.preventDefault();
  const invalid = Object.keys(rules).filter(id => !checkField(id));
  if (invalid.length > 0) {
    document.getElementById(invalid[0]).focus();
    return;
  }

  const lines = getOrderLines();
  if (lines.length === 0) {
    showPage();
    return;
  }

  // Email, phone and address are deliberately not saved
  const order = {
    reference: "SPC-" + Date.now().toString().slice(-8),
    name: document.getElementById("name").value.trim(),
    payment: form.elements.payment.value,
    lines: lines,
    total: getTotal(lines)
  };
  localStorage.setItem(ORDER_KEY, JSON.stringify(order));
  saveCart([]); // empties the cart only after the order is saved
  form.reset();
  location.hash = "confirmation";
});

form.addEventListener("input", event => {
  if (event.target.getAttribute("aria-invalid") === "true") checkField(event.target.id);
});

window.addEventListener("hashchange", showPage);
window.addEventListener("pageshow", showPage);