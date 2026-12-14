const grid = document.getElementById("product-grid");
const searchBox = document.getElementById("search");
const filterBar = document.getElementById("filters");
let activeCategory = "all";

// Create the filter buttons from the six part names
filterBar.innerHTML = ["all", ...Object.keys(pcParts)].map(key =>
  `<button type="button" data-category="${key}">${key === "all" ? "All" : pcParts[key].name}</button>`
).join("");

function markActiveFilter() {
  filterBar.querySelectorAll("button").forEach(button => {
    button.classList.toggle("active", button.dataset.category === activeCategory);
  });
}

// Show only products that match both the category and the search
function showProducts() {
  const term = searchBox.value.trim().toLowerCase();
  const matches = products.filter(product => {
    const text = `${product.name} ${pcParts[product.category].name} ${product.description}`.toLowerCase();
    return (activeCategory === "all" || product.category === activeCategory) && text.includes(term);
  });

  grid.innerHTML = matches.map(product => `
    <article class="card product">
      <img src="assets/images/parts.svg#${product.category}" alt="${pcParts[product.category].name} illustration" width="300" height="200">
      <p class="category">${pcParts[product.category].name}</p>
      <h2>${product.name}</h2>
      <p class="description">${product.description}</p>
      <p class="price">₱${product.price.toLocaleString("en-PH")}</p>
      <button type="button" class="button" data-id="${product.id}">Add to Cart</button>
    </article>`).join("");

  document.getElementById("no-results").hidden = matches.length > 0;
}

function updateCartCount() {
  document.getElementById("cart-count").textContent = getCartCount();
}

filterBar.addEventListener("click", event => {
  const button = event.target.closest("button");
  if (!button) return;
  activeCategory = button.dataset.category;
  markActiveFilter();
  showProducts();
});

searchBox.addEventListener("input", showProducts);

grid.addEventListener("click", event => {
  const button = event.target.closest("button[data-id]");
  if (!button) return;
  addToCart(button.dataset.id);
  updateCartCount();
  button.textContent = "Added ✓";
  setTimeout(() => button.textContent = "Add to Cart", 1000);
});

markActiveFilter();
showProducts();
updateCartCount();