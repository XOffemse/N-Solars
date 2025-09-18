
  document.addEventListener("DOMContentLoaded", () => {
    const sections = document.querySelectorAll("section[id]");
    const navLinks = document.querySelectorAll(".main-header .nav a");

    function activateLink() {
      let scrollPos = window.scrollY + 150; // offset for header height

      sections.forEach(section => {
        if (
          scrollPos >= section.offsetTop &&
          scrollPos < section.offsetTop + section.offsetHeight
        ) {
          navLinks.forEach(link => link.classList.remove("active"));
          const activeLink = document.querySelector(
            `.main-header .nav a[href="#${section.id}"]`
          );
          if (activeLink) activeLink.classList.add("active");
        }
      });
    }

    window.addEventListener("scroll", activateLink);
    activateLink(); // run on load
  });

