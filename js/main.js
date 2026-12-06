const btn = document.getElementById("menuBtn");
const nav = document.getElementById("nav");

btn.addEventListener("click", function () {
  nav.classList.toggle("open");
});
