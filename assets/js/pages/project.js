const track = document.querySelector(".projects-track");
const cards = Array.from(track.children);
const prevBtn = document.querySelector(".carousel-btn.prev");
const nextBtn = document.querySelector(".carousel-btn.next");

let currentIndex = 0;

/* Update carousel view */
function updateCarousel() {
  const isMobile = window.innerWidth <= 768; // mobile breakpoint

  cards.forEach((card, index) => {
    card.classList.remove("active");
    if (index === currentIndex) {
      card.classList.add("active");
    }
  });

  if (!isMobile) {
    // Desktop: center the active card
    const cardWidth = cards[0].offsetWidth + 40; // width + margin
    const offset = (track.offsetWidth / 2) - (cardWidth / 2) - (currentIndex * cardWidth);
    track.style.transform = `translateX(${offset}px)`;
  } else {
    // Mobile: reset transform, active card is centered via CSS
    track.style.transform = `translateX(0)`;
  }
}

/* Button events */
nextBtn.addEventListener("click", () => {
  currentIndex = (currentIndex + 1) % cards.length;
  updateCarousel();
});

prevBtn.addEventListener("click", () => {
  currentIndex = (currentIndex - 1 + cards.length) % cards.length;
  updateCarousel();
});

/* Initialize on page load & resize */
window.addEventListener("load", updateCarousel);
window.addEventListener("resize", updateCarousel);
