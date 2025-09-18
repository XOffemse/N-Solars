// Select elements
const mobileMenuIcon = document.querySelector('.mobile-menu-icon i'); // Hamburger icon
const mobileNav = document.querySelector('.mobile-nav');
const mobileCloseIcon = document.querySelector('.mobile-close-icon'); // Close icon inside slider
const mobileNavLinks = document.querySelectorAll('.mobile-nav ul li a');

// Function to open/close menu
function toggleMobileMenu() {
  mobileNav.classList.toggle('active');

  // Toggle icon between bars and xmark (only for the top hamburger icon)
  if (mobileMenuIcon.classList.contains('fa-bars')) {
    mobileMenuIcon.classList.remove('fa-bars');
    mobileMenuIcon.classList.add('fa-xmark');
  } else {
    mobileMenuIcon.classList.remove('fa-xmark');
    mobileMenuIcon.classList.add('fa-bars');
  }
}

// Click hamburger icon
document.querySelector('.mobile-menu-icon').addEventListener('click', toggleMobileMenu);

// Click close icon inside slider
mobileCloseIcon.addEventListener('click', () => {
  mobileNav.classList.remove('active');
  mobileMenuIcon.classList.remove('fa-xmark');
  mobileMenuIcon.classList.add('fa-bars');
});

// Close slider when a link is clicked
mobileNavLinks.forEach(link => {
  link.addEventListener('click', () => {
    mobileNav.classList.remove('active');
    mobileMenuIcon.classList.remove('fa-xmark');
    mobileMenuIcon.classList.add('fa-bars');
  });
});

// Optional: close slider when clicking outside
document.addEventListener('click', (e) => {
  if (!mobileNav.contains(e.target) && !document.querySelector('.mobile-menu-icon').contains(e.target)) {
    mobileNav.classList.remove('active');
    mobileMenuIcon.classList.remove('fa-xmark');
    mobileMenuIcon.classList.add('fa-bars');
  }
});
