// DEMO ONLY: this is not real authentication.
const USER_KEY = "specora_user";
const loginForm = document.getElementById("login-form");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");

// Shows either the form or the welcome message
function showState() {
  const email = localStorage.getItem(USER_KEY);
  document.getElementById("signed-out").hidden = email !== null;
  document.getElementById("signed-in").hidden = email === null;
  document.getElementById("user-email").textContent = email || "";
  // Redraws the navigation once main.js is updated
  if (typeof renderHeader === "function") renderHeader();
}

function showError(input, message) {
  document.getElementById(`${input.id}-error`).textContent = message;
  input.setAttribute("aria-invalid", message !== "");
  return message === "";
}

loginForm.addEventListener("submit", event => {
  event.preventDefault();
  const email = emailInput.value.trim();
  let emailMessage = "";
  if (email === "") {
    emailMessage = "Enter your email address.";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    emailMessage = "Enter an email like name@example.com.";
  }
  const emailOk = showError(emailInput, emailMessage);
  const passwordOk = showError(passwordInput, passwordInput.value === "" ? "Enter a password." : "");
  if (!emailOk || !passwordOk) return;

  localStorage.setItem(USER_KEY, email); // the password is never saved
  loginForm.reset();
  passwordInput.type = "password";
  showState();
});

document.getElementById("show-password").addEventListener("change", event => {
  passwordInput.type = event.target.checked ? "text" : "password";
});

document.getElementById("sign-out-button").addEventListener("click", () => {
  localStorage.removeItem(USER_KEY); // removes only the sign-in, not the cart
  showState();
});

showState();