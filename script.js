
// FROSTCODE — Interactive experience

// Snowfall
const snow = document.getElementById("snow");

if (snow && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const count = window.innerWidth < 600 ? 30 : 65;

  for (let i = 0; i < count; i++) {
    const flake = document.createElement("span");
    flake.className = "snowflake";
    flake.textContent = ["❄", "❅", "·", "✧"][Math.floor(Math.random() * 4)];

    flake.style.left = Math.random() * 100 + "%";
    flake.style.fontSize = (8 + Math.random() * 13) + "px";
    flake.style.animationDuration = (9 + Math.random() * 17) + "s";
    flake.style.animationDelay = (-Math.random() * 20) + "s";

    snow.appendChild(flake);
  }
}

// Reveal animations
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll(".reveal").forEach(element => {
  observer.observe(element);
});

// Mobile navigation
const menuButton = document.getElementById("menuButton");
const nav = document.getElementById("nav");

menuButton?.addEventListener("click", () => {
  nav.classList.toggle("open");
  menuButton.textContent = nav.classList.contains("open") ? "✕" : "☰";
});

nav?.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuButton.textContent = "☰";
  });
});

// Back to top
const toTop = document.getElementById("toTop");

window.addEventListener("scroll", () => {
  toTop?.classList.toggle("visible", window.scrollY > 500);
});

toTop?.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

// Smooth section navigation
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener("click", event => {
    const target = document.querySelector(link.getAttribute("href"));

    if (target) {
      event.preventDefault();
      target.scrollIntoView({ behavior: "smooth" });
    }
  });
});

console.log(
  "%c FROSTCODE %c BETA 0.1 ",
  "background:#5799e5;color:#071321;font-weight:bold;padding:6px;",
  "background:#101725;color:#9fcaff;padding:6px;"
);
console.log("Welcome to the world of code. ❄");
