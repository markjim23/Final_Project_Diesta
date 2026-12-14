const list = document.getElementById("component-list");
const jumpLinks = document.getElementById("jump-links");

// Repeat once for each part in components-data.js
Object.entries(pcParts).forEach(([key, part]) => {
  jumpLinks.innerHTML += `<a href="#${key}">${part.name}</a>`;

  list.innerHTML += `
    <article class="card component" id="${key}">
      <img src="assets/images/parts.svg#${key}" alt="Illustration of the ${part.name}" width="300" height="200">
      <div>
        <h2>${part.name}</h2>
        <p class="full-name">${part.fullName}</p>
        <p>${part.what}</p>
        <h3>Primary function</h3><p>${part.job}</p>
        <h3>Why it matters</h3><p>${part.why}</p>
        <h3>Basic specifications</h3>
        <ul>${part.specs.map(spec => `<li>${spec}</li>`).join("")}</ul>
        <h3>Real-world examples</h3><p>${part.examples}</p>
        <a class="back-to-top" href="#jump-links">Back to component list</a>
      </div>
    </article>`;
});