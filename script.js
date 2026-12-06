
// ========================================
// THE JC MOTOR CLUB
// INTERACTIVITY
// ========================================

// MOBILE MENU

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


// SCROLL REVEAL ANIMATIONS

const revealElements = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(entries => {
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


// OPEN PERSONAL LETTER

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
    }, 300);
  });
}

