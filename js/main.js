// The navigation lives here so every page can share it.
// When we finish a page, change its "ready" value to true.
const pages = [
  { name: "Home", file: "index.html", ready: true },
  { name: "Components", file: "components.html", ready: false },
  { name: "Products", file: "products.html", ready: false },
  { name: "Guide", file: "guide.html", ready: false },
  { name: "About", file: "about.html", ready: false },
  { name: "Contact", file: "contact.html", ready: false },
  { name: "Cart", file: "cart.html", ready: false },
  { name: "Sign in", file: "login.html", ready: false }
];

// The file name of the page we are on, for example "about.html".
const currentPage = window.location.pathname.split("/").pop() || "index.html";

// Turns one page from the list into one navigation item.
function buildLink(page) {
  if (!page.ready) {
    return `<li><span class="soon" title="Coming soon">${page.name}</span></li>`;
  }
  const activeClass = page.file === currentPage ? "active" : "";
  return `<li><a class="${activeClass}" href="${page.file}">${page.name}</a></li>`;
}

document.getElementById("site-header").innerHTML = `
  <nav class="nav container">
    <a class="logo" href="index.html">SPECORA</a>
    <ul class="nav-links">${pages.map(buildLink).join("")}</ul>
  </nav>
`;

document.getElementById("site-footer").innerHTML =
  "<p>SPECORA is an academic project for learning PC hardware.</p>";