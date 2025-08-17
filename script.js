// navbar hamburger menu
const hamburger = document.querySelector('.hamburger');
const links = document.querySelector('.hamburger-links');
hamburger.addEventListener('click', () => {
  links.classList.toggle('show');
});
// Hero part1
document.addEventListener("DOMContentLoaded", () => {
  const heroContent = document.querySelector(".hero-content");
  const heroImage = document.querySelector(".hero-image");
  function checkHeroVisibility() {
    const triggerBottom = window.innerHeight * 0.85;
    [heroContent, heroImage].forEach(el => {
      const boxTop = el.getBoundingClientRect().top;
      if (boxTop < triggerBottom) {
        el.classList.add("show");
      }
    });
  }
  window.addEventListener("scroll", checkHeroVisibility);
  checkHeroVisibility(); 
});
// Why Choose Xtragleam part2
document.addEventListener("scroll", () => {
  const target = document.querySelector(".why-right");
  const targetPosition = target.getBoundingClientRect().top;
  const windowHeight = window.innerHeight;
  if (targetPosition < windowHeight - 100 && targetPosition > 0) {
    target.classList.add("show");
  } else {
    target.classList.remove("show");
  }
});
// Discover Our Best-Sellers part3 "favorite"
  document.querySelectorAll('.favorite').forEach(fav => {
    fav.addEventListener('click', function () {
      this.classList.toggle('active');
      this.textContent = this.classList.contains('active') ? '♥' : '♡';
    });
  });
//testimonial part4
    (function () {
    const grid = document.querySelector('.testimonial-grid');
    if (!grid) return;

    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          grid.classList.add('in-view'); 
          io.disconnect();              
        }
      });
    }, { threshold: 0.15 });
    io.observe(grid);
  })();
  // timer part5
  let countDownTime = new Date().getTime() + (12 * 60 * 60 * 1000);
  function updateCountdown() {
    let now = new Date().getTime();
    let distance = countDownTime - now;

    if (distance < 0) {
      document.getElementById("timer").innerHTML = "Offer Ended";
      return;
    }
    let hours = Math.floor((distance / (1000 * 60 * 60)) % 24);
    let minutes = Math.floor((distance / (1000 * 60)) % 60);
    let seconds = Math.floor((distance / 1000) % 60);
    document.getElementById("timer").innerHTML =
      `${hours}hrs ${minutes}mins ${seconds}secs`;
  }
  setInterval(updateCountdown, 1000);