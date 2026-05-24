/* ------------------------------
   MOBILE MENU TOGGLE
--------------------------------*/
const menuBtn = document.querySelector(".mobile-menu-toggle");
const navLinks = document.querySelector(".nav-links");

menuBtn.addEventListener("click", () => {
  navLinks.style.display =
    navLinks.style.display === "flex" ? "none" : "flex";
});

/* ------------------------------
   CAROUSEL CONTROLS
--------------------------------*/
const carousel = document.querySelector(".carousel");
const leftArrow = document.querySelector(".arrow.left");
const rightArrow = document.querySelector(".arrow.right");

rightArrow.addEventListener("click", () => {
  carousel.scrollBy({ left: 300, behavior: "smooth" });
});

leftArrow.addEventListener("click", () => {
  carousel.scrollBy({ left: -300, behavior: "smooth" });
});
