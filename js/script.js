// Navbar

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
