// Mobile menu
var menuBtn = document.getElementById("menuBtn");
var nav = document.getElementById("nav");

menuBtn.addEventListener("click", function () {
  var open = nav.classList.toggle("open");
  menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
});

nav.addEventListener("click", function (e) {
  if (e.target.tagName === "A") {
    nav.classList.remove("open");
    menuBtn.setAttribute("aria-expanded", "false");
  }
});

// Photo viewer
var lightbox = document.getElementById("lightbox");
var lightboxImg = document.getElementById("lightboxImg");
var closeBtn = document.getElementById("closeBtn");

function openPhoto(img) {
  lightboxImg.src = img.src;
  lightboxImg.alt = img.alt;
  lightbox.classList.add("open");
  lightbox.setAttribute("aria-hidden", "false");
}

function closePhoto() {
  lightbox.classList.remove("open");
  lightbox.setAttribute("aria-hidden", "true");
}

document.querySelectorAll("img[data-zoom]").forEach(function (img) {
  img.addEventListener("click", function () { openPhoto(img); });
});

closeBtn.addEventListener("click", closePhoto);
lightbox.addEventListener("click", function (e) {
  if (e.target === lightbox) closePhoto();
});
document.addEventListener("keydown", function (e) {
  if (e.key === "Escape") closePhoto();
});

// Footer year
document.getElementById("year").textContent = new Date().getFullYear();
