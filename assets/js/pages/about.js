
document.addEventListener("DOMContentLoaded", () => {
  const carousel = document.querySelector(".carousel");
  const images = carousel.querySelectorAll(".carousel-images img");
  const indicators = carousel.querySelectorAll(".carousel-indicators .indicator");

  let currentIndex = 0;
  let interval;

  function showSlide(index) {
    // Reset all
    images.forEach(img => img.classList.remove("active"));
    indicators.forEach(dot => dot.classList.remove("active"));

    // Show current
    images[index].classList.add("active");
    indicators[index].classList.add("active");

    currentIndex = index;
  }

  function nextSlide() {
    let newIndex = (currentIndex + 1) % images.length;
    showSlide(newIndex);
  }

  // Auto-slide every 5s
  function startAutoSlide() {
    interval = setInterval(nextSlide, 5000);
  }

  function stopAutoSlide() {
    clearInterval(interval);
  }

  // Manual control
  indicators.forEach((dot, index) => {
    dot.addEventListener("click", () => {
      stopAutoSlide();
      showSlide(index);
      startAutoSlide();
    });
  });

  // Initialize
  showSlide(currentIndex);
  startAutoSlide();
});
