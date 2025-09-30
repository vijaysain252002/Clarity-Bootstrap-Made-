// 4 second tak loader dikhaye fir Part show ho
setTimeout(() => {
  document.getElementById("loader").style.display = "none";
  document.getElementById("content").classList.remove("hidden");
}, 1000);

// nav bar responsive desgin

const menuBtn = document.getElementById("menu-btn");
const mobileMenu = document.getElementById("mobile-menu");

menuBtn.addEventListener("click", () => {
  mobileMenu.classList.toggle("hidden");
});

// <!-- Transform Your Digital Presence  -->
function animateCounter(el, target, duration) {
  let start = 0;
  let increment = target / (duration / 20);

  let counter = setInterval(() => {
    start += increment;
    if (start >= target) {
      el.textContent = target;
      clearInterval(counter);
    } else {
      el.textContent = Math.floor(start);
    }
  }, 20);
}

window.onload = () => {
  document.querySelectorAll(".count").forEach((el) => {
    animateCounter(el, +el.dataset.target, 2000);
  });
};
