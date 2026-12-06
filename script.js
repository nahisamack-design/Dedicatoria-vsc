
// =========================================
// THE JC MOTOR CLUB
// JAVASCRIPT
// =========================================

// MENÚ PARA TELÉFONOS

const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
        navLinks.classList.toggle("open");

        menuToggle.textContent =
            navLinks.classList.contains("open") ? "✕" : "☰";
    });

    navLinks.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", () => {
            navLinks.classList.remove("open");
            menuToggle.textContent = "☰";
        });
    });
}


// ANIMACIONES AL DESPLAZARSE

const revealElements = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.12
    });

    revealElements.forEach(element => {
        observer.observe(element);
    });
} else {
    revealElements.forEach(element => {
        element.classList.add("visible");
    });
}


// ABRIR LA CARTA ESPECIAL

const openLetterButton = document.getElementById("openLetter");
const letterCard = document.getElementById("letterCard");

if (openLetterButton && letterCard) {
    openLetterButton.addEventListener("click", () => {
        letterCard.classList.add("open");

        openLetterButton.textContent = "LETTER UNLOCKED ✦";
        openLetterButton.disabled = true;

        setTimeout(() => {
            letterCard.scrollIntoView({
                behavior: "smooth",
                block: "center"
            });
        }, 250);
    });
}


// AÑO AUTOMÁTICO EN CASO DE AGREGARLO AL FOOTER

const currentYear = new Date().getFullYear();
document.querySelectorAll(".current-year").forEach(element => {
    element.textContent = currentYear;
});
