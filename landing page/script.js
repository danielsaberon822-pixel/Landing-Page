/* ---------- Mobile menu ---------- */
var menuToggle = document.getElementById("menuToggle");
var navLinks = document.getElementById("navLinks");

menuToggle.onclick = function () {
  navLinks.classList.toggle("active");
};

var links = document.querySelectorAll(".nav-links a");
for (var i = 0; i < links.length; i++) {
  links[i].onclick = function () {
    navLinks.classList.remove("active");
  };
}

/* ---------- Hero background carousel ---------- */
var slides = document.querySelectorAll(".hero-slide");
var dotsBox = document.getElementById("heroDots");
var current = 0;
var dots = [];

function showSlide(n) {
  current = (n + slides.length) % slides.length;
  for (var i = 0; i < slides.length; i++) {
    slides[i].classList.toggle("active", i === current);
    dots[i].classList.toggle("active", i === current);
  }
}

for (var d = 0; d < slides.length; d++) {
  var dot = document.createElement("button");
  dot.setAttribute("aria-label", "Show background " + (d + 1));
  dot.onclick = (function (n) {
    return function () { showSlide(n); };
  })(d);
  dotsBox.appendChild(dot);
  dots.push(dot);
}

document.getElementById("heroPrev").onclick = function () { showSlide(current - 1); };
document.getElementById("heroNext").onclick = function () { showSlide(current + 1); };

/* Keyboard: left / right arrow keys */
document.addEventListener("keydown", function (e) {
  if (e.key === "ArrowLeft") showSlide(current - 1);
  if (e.key === "ArrowRight") showSlide(current + 1);
});

/* Touch: swipe left / right on the hero */
var hero = document.getElementById("home");
var startX = null;
hero.addEventListener("touchstart", function (e) {
  startX = e.touches[0].clientX;
}, { passive: true });
hero.addEventListener("touchend", function (e) {
  if (startX === null) return;
  var diff = e.changedTouches[0].clientX - startX;
  if (Math.abs(diff) > 50) showSlide(diff < 0 ? current + 1 : current - 1);
  startX = null;
}, { passive: true });

showSlide(0);
