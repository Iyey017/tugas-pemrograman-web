// Navbar
const menuToggle = document.querySelector(".menu-toggle");
const navMenu = document.querySelector(".nav-menu");

// Membuka saat logo humbarger di klik
menuToggle.addEventListener("click", function () {
  navMenu.classList.toggle("active");
  const isOpen = navMenu.classList.contains("active");
  menuToggle.setAttribute("aria-expanded", isOpen);
});

// Tertutup saat logo humbarger di klik
const navLinks = document.querySelectorAll(".nav menu a");

navLinks.forEach(function (link) {
  link.addEventListener("click", function () {
    navMenu.classList.remove("active");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

// Character

// story filter

// story modal

// contact
const contactForm = document.getElementById("contact-form");
contactForm.addEventListener("submit", function (event) {
  // Mencegah halaman refresh
  event.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();

  // Pesan bila input kosong
  if (!name || !email || !message) {
    alert("Isi yang kosong!!");
    return;
  }

  alert("Terima Kasih, " + name + "! Pesanmu akan kami dengarkan dengan baik.");
  contactForm.reset();
});
