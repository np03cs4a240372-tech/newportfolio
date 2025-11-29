// Menu Toggle
const menuBtn = document.getElementById("menu-button");
const nav = document.querySelector(".nav-links");

menuBtn.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuBtn.setAttribute("aria-expanded", open);
  menuBtn.textContent = open ? "✕" : "☰";
});


// Contact Form Validation
const form = document.getElementById("contact-form");
const msg = document.getElementById("form-message");

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();

  if (!name || !email) {
    msg.textContent = "Please fill out all required fields.";
    msg.style.color = "red";
    return;
  }

  msg.textContent = "Thank you for your message! I will respond soon.";
  msg.style.color = "limegreen";

  form.reset();
});
