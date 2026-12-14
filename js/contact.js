const form = document.getElementById("contact-form");
const success = document.getElementById("form-success");
const fields = form.querySelectorAll("input, textarea");

// Means: text @ text . text, with no spaces
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Shows an error under a field and returns true if the field is fine
function checkField(field) {
  const value = field.value.trim();
  let message = "";
  if (value === "") {
    message = "This field is required.";
  } else if (field.type === "email" && !emailPattern.test(value)) {
    message = "Enter an email like name@example.com.";
  }
  document.getElementById(`${field.id}-error`).textContent = message;
  field.setAttribute("aria-invalid", message !== "");
  return message === "";
}

form.addEventListener("submit", event => {
  event.preventDefault(); // stops the page from reloading
  const invalid = [...fields].filter(field => !checkField(field));
  success.hidden = invalid.length > 0;
  if (invalid.length > 0) {
    invalid[0].focus();
  } else {
    form.reset();
  }
});

// Update the error while the visitor is correcting a field
fields.forEach(field => {
  field.addEventListener("input", () => {
    success.hidden = true;
    if (field.getAttribute("aria-invalid") === "true") checkField(field);
  });
});