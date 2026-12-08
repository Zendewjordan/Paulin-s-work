// Mobile menu toggle
const menuBtn = document.getElementById("menuBtn");
const nav = document.getElementById("nav");
if (menuBtn && nav) {
  menuBtn.addEventListener("click", () => nav.classList.toggle("open"));
}

// Simple form handling (demo only - nothing is sent anywhere)
document.querySelectorAll("form[data-demo]").forEach((form) => {
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const msg = form.querySelector(".form-msg");
    if (msg) msg.classList.add("show");
    form.reset();
  });
});
