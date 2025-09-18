document.addEventListener("DOMContentLoaded", function () {
  const faders = document.querySelectorAll(".fade-in-section");

  const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px"
  };

  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if(entry.isIntersecting){
        const children = entry.target.children;
        Array.from(children).forEach((child, i) => {
          child.style.setProperty('--stagger-index', i);
        });
        entry.target.classList.add("is-visible");
        obs.unobserve(entry.target);
      }
    });
  }, observerOptions);

  faders.forEach(fader => observer.observe(fader));
});
