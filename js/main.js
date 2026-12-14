// The navigation lives here so every page can share it.
const pages = [
  { name: "Home", file: "index.html", ready: true },
  { name: "Components", file: "components.html", ready: true },
  { name: "Products", file: "products.html", ready: true },
  { name: "Guide", file: "guide.html", ready: true },
  { name: "About", file: "about.html", ready: true },
  { name: "Contact", file: "contact.html", ready: true },
  { name: "Cart", file: "cart.html", ready: true },
  { name: "Sign in", file: "login.html", ready: true }
];

const currentPage = window.location.pathname.split("/").pop() || "index.html";

// Reads the same saved cart that cart.js writes
function navCartCount() {
  try {
    const cart = JSON.parse(localStorage.getItem("specora_cart")) || [];
    return cart.reduce((total, item) => total + item.quantity, 0);
  } catch (error) {
    return 0;
  }
}

function buildLink(page) {
  // When signed in, "Sign in" becomes "Sign out"
  if (page.file === "login.html" && localStorage.getItem("specora_user")) {
    return `<li><a href="login.html" id="sign-out">Sign out</a></li>`;
  }
  if (!page.ready) {
    return `<li><span class="soon" title="Coming soon">${page.name}</span></li>`;
  }
  const activeClass = page.file === currentPage ? "active" : "";
  const label = page.file === "cart.html" ? `Cart (${navCartCount()})` : page.name;
  return `<li><a class="${activeClass}" href="${page.file}">${label}</a></li>`;
}

function renderHeader() {
  document.getElementById("site-header").innerHTML = `
    <nav class="nav container">
      <a class="logo" href="index.html">SPECORA</a>
      <ul class="nav-links">${pages.map(buildLink).join("")}</ul>
    </nav>
  `;
  const signOutLink = document.getElementById("sign-out");
  if (signOutLink) {
    signOutLink.addEventListener("click", () => localStorage.removeItem("specora_user"));
  }
}

renderHeader();
window.addEventListener("pageshow", renderHeader); // refreshes after Back
document.getElementById("site-footer").innerHTML =
  "<p>SPECORA is an academic project for learning PC hardware.</p>";