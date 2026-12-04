
// =================================
// CONFIGURATION EVISTA MAKUP
// =================================

// Remplacer par le numéro WhatsApp du salon
const whatsappNumber = "221781106463";

// =================================
// MENU MOBILE
// =================================

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
const menuIcon = menuToggle.querySelector("i");

menuToggle.addEventListener("click", () => {

  const isOpen = navLinks.classList.toggle("show");

  menuToggle.setAttribute("aria-expanded", isOpen);

  menuIcon.classList.toggle("fa-bars", !isOpen);
  menuIcon.classList.toggle("fa-times", isOpen);

});

// Fermer le menu après un clic

document.querySelectorAll(".nav-link, .nav-button").forEach(link => {

  link.addEventListener("click", () => {

    navLinks.classList.remove("show");

    menuToggle.setAttribute("aria-expanded", "false");

    menuIcon.classList.add("fa-bars");
    menuIcon.classList.remove("fa-times");

  });

});


// =================================
// NAVIGATION ACTIVE
// =================================

const sections = document.querySelectorAll("section[id]");
const navigationLinks = document.querySelectorAll(".nav-link");

window.addEventListener("scroll", () => {

  let current = "";

  sections.forEach(section => {

    const sectionTop = section.offsetTop - 120;

    if (window.scrollY >= sectionTop) {
      current = section.getAttribute("id");
    }

  });

  navigationLinks.forEach(link => {

    link.classList.remove("active");

    if (link.getAttribute("href") === "#" + current) {
      link.classList.add("active");
    }

  });

});


// =================================
// COMMANDES PRODUITS WHATSAPP
// =================================

document.querySelectorAll(".product-order").forEach(button => {

  button.addEventListener("click", (e) => {

    e.preventDefault();

    const product = button.dataset.product;

    const message = `Bonjour Evista Makup, je souhaite avoir des informations sur : ${product}.`;

    const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

    window.open(url, "_blank");

  });

});


// =================================
// FORMULAIRE DE RENDEZ-VOUS
// =================================

const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", (e) => {

  e.preventDefault();

  const nom = document.getElementById("nom").value.trim();

  const telephone = document.getElementById("telephone").value.trim();

  const service = document.getElementById("service").value;

  const date = document.getElementById("date").value;

  const messageClient = document.getElementById("message").value.trim();

  const message = `
Bonjour Evista Makup !

Je souhaite prendre un rendez-vous.

Nom : ${nom}
Téléphone : ${telephone}
Prestation : ${service}
Date souhaitée : ${date}

Message : ${messageClient}
  `;

   const whatsappNumber = "221781106463";
  const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

  window.open(url, "_blank");

});


// =================================
// WHATSAPP FLOTTANT
// =================================

document.getElementById("whatsappFloat").href =
  `https://wa.me/${whatsappNumber}?text=${encodeURIComponent("Bonjour Evista Makup, je souhaite avoir des renseignements sur vos services.")}`;

document.querySelector(".social-links a[aria-label='WhatsApp']").href =
  `https://wa.me/221781106463`;


// =================================
// DATE AUTOMATIQUE FOOTER
// =================================

document.getElementById("year").textContent =
  new Date().getFullYear();
