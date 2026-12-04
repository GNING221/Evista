
/* =================================
   AFFICHER / MASQUER MOT DE PASSE
================================= */

const passwordInput = document.getElementById("password");
const togglePassword = document.getElementById("togglePassword");

togglePassword.addEventListener("click", function () {

    const icon = this.querySelector("i");

    if (passwordInput.type === "password") {

        passwordInput.type = "text";

        icon.classList.remove("fa-eye");
        icon.classList.add("fa-eye-slash");

    } else {

        passwordInput.type = "password";

        icon.classList.remove("fa-eye-slash");
        icon.classList.add("fa-eye");

    }

});

/* =================================
   ANNEE AUTOMATIQUE
================================= */

document.getElementById("year").textContent =
    new Date().getFullYear();

/* =================================
   CONNEXION
================================= */

// La connexion Firebase sera ajoutée ici.
