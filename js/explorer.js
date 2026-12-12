const dialog = document.getElementById("part-dialog");
// Every drawing group and button that has data-part="..."
const clickables = document.querySelectorAll("[data-part]");

function setText(id, text) {
  document.getElementById(id).textContent = text;
}

function openPart(key) {
  const info = pcParts[key];
  setText("dialog-title", info.name);
  setText("dialog-full", info.fullName);
  setText("dialog-what", info.what);
  setText("dialog-job", info.job);
  setText("dialog-why", info.why);
  setText("dialog-examples", info.examples);
  document.getElementById("dialog-specs").innerHTML =
    info.specs.map(spec => `<li>${spec}</li>`).join("");

  // Copy this part's drawing into the popup and zoom in on it
  const art = document.querySelector(`#part-${key} .art`);
  const box = art.getBBox();
  const picture = document.getElementById("dialog-picture");
  picture.setAttribute("viewBox", `${box.x - 20} ${box.y - 20} ${box.width + 40} ${box.height + 40}`);
  picture.innerHTML = art.innerHTML;

  // Highlight the chosen drawing and button
  clickables.forEach(item => item.classList.toggle("selected", item.dataset.part === key));
  dialog.showModal();
}

clickables.forEach(item => {
  item.addEventListener("click", () => openPart(item.dataset.part));
  item.addEventListener("keydown", event => {
    // Real buttons already handle Enter and Space; SVG groups need help
    if (item.tagName !== "BUTTON" && (event.key === "Enter" || event.key === " ")) {
      event.preventDefault();
      openPart(item.dataset.part);
    }
  });
});

// Clicking the dark area outside the popup closes it
dialog.addEventListener("click", event => {
  if (event.target === dialog) dialog.close();
});