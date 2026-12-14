const form = document.querySelector("form");
const fields = Object.keys(rules).map((name) => document.getElementById(name));
const showBox = document.querySelector("#show");
const joinView = document.querySelector("#join");
const doneView = document.querySelector("#done");
const doneTitle = document.querySelector("#done-title");

const values = () => Object.fromEntries(fields.map((field) => [field.id, field.value]));

// The browser's own bubbles stay on when this script fails to load.
form.noValidate = true;

function errorFor(field) {
  const existing = document.getElementById(`${field.id}-error`);
  if (existing) return existing;
  const line = document.createElement("p");
  line.id = `${field.id}-error`;
  line.className = "error";
  line.hidden = true;
  line.innerHTML = '<svg viewBox="0 0 16 21" aria-hidden="true"><path d="M8 3 15.5 17H.5z" fill="currentColor"/><path d="M8 8v4.5M8 14v1.6" stroke="#fff" stroke-width="1.8"/></svg><span></span>';
  field.after(line);
  return line;
}

// The browser may refuse an address that the rules accept, so its own check comes second.
function problem(field) {
  field.setCustomValidity("");
  const message = check(field.id, values()) || (field.validity.valid ? "" : "Check this for a typing mistake.");
  field.setCustomValidity(message);
  return message;
}

function show(field) {
  const message = problem(field);
  const line = errorFor(field);
  const hints = [field.dataset.hint, message && line.id].filter(Boolean).join(" ");
  line.querySelector("span").textContent = message;
  line.hidden = !message;
  if (message) field.setAttribute("aria-invalid", "true");
  else field.removeAttribute("aria-invalid");
  if (hints) field.setAttribute("aria-describedby", hints);
  else field.removeAttribute("aria-describedby");
  return message;
}

function fly(field) {
  const good = field.value.trim() !== "" && !problem(field);
  document.querySelector(`[data-kite="${field.id}"]`).classList.toggle("up", good);
}

for (const field of fields) {
  field.dataset.hint = field.getAttribute("aria-describedby") ?? "";

  // "change" fires on leaving a field that was edited, so tabbing past an empty one is not a mistake.
  field.addEventListener("change", () => {
    show(field);
    if (field.id === "password" && form.confirm.value) show(form.confirm);
  });

  field.addEventListener("input", () => {
    if (field.hasAttribute("aria-invalid")) show(field);
    if (field.id === "password" && form.confirm.hasAttribute("aria-invalid")) show(form.confirm);
    fly(field);
    if (field.id === "password") fly(form.confirm);
  });

  // Browsers can put values back after a reload.
  fly(field);
}

function showPasswords(visible) {
  form.password.type = form.confirm.type = visible ? "text" : "password";
}

showBox.addEventListener("change", () => showPasswords(showBox.checked));

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const wrong = fields.filter((field) => show(field));
  if (wrong.length) {
    wrong[0].focus();
    return;
  }
  const name = form["first-name"].value.trim();
  form.reset();
  showPasswords(false);
  doneTitle.textContent = `${name}, every field checks out`;
  joinView.hidden = true;
  doneView.hidden = false;
  doneTitle.focus();
  window.scrollTo(0, 0);
});

document.querySelector("#restart").addEventListener("click", () => {
  fields.forEach(fly);
  doneView.hidden = true;
  joinView.hidden = false;
  form["first-name"].focus();
});

showPasswords(showBox.checked);
