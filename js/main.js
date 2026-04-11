<<<<<<< HEAD
const clickSound = new Audio("sounds/click.wav");
const correctSound = new Audio("sounds/correct.wav");
const errorSound = new Audio("sounds/error.wav");
const successSound = new Audio("sounds/success.wav");

// Load saved setting FIRST
let soundEnabled = localStorage.getItem("sound") !== "false";


function playClick() {
  if (!soundEnabled) return;
  clickSound.currentTime = 0;
  clickSound.play();
}


// Page navigation
function goToPage(page) {
  playClick();

  document.body.classList.add("fade-out");

  setTimeout(() => {
    window.location.href = page;
  }, 200);
}


// DOM READY
document.addEventListener("DOMContentLoaded", () => {

  // footer year
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // highlight nav
  const current = location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".nav-links a").forEach(a => {
    if (a.getAttribute("href") === current) {
      a.classList.add("active");
    }
  });

  // GLOBAL button click sound
  document.addEventListener("click", (e) => {
    if (!soundEnabled) return;

    if (e.target.tagName === "BUTTON" || e.target.tagName === "A") {
      clickSound.currentTime = 0;
      clickSound.play();
    }
  });

  // SOUND TOGGLE BUTTON
  const toggleBtn = document.getElementById("soundToggle");

  if (toggleBtn) {
    toggleBtn.textContent = soundEnabled ? "🔊" : "🔇";

    toggleBtn.addEventListener("click", () => {
      soundEnabled = !soundEnabled;
      localStorage.setItem("sound", soundEnabled);
      toggleBtn.textContent = soundEnabled ? "🔊" : "🔇";
    });
  }
  const hamburgerBtn = document.getElementById("hamburgerBtn");
  const navLinks = document.getElementById("navLinks");
  const hamburgerIcon = document.getElementById("hamburgerIcon");

  if (hamburgerBtn && navLinks) {
    hamburgerBtn.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("show");

      // change icon
      hamburgerIcon.textContent = isOpen ? "✖" : "☰";
    });

    // close menu when clicking link
    document.querySelectorAll(".nav-links a").forEach(link => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("show");
        hamburgerIcon.textContent = "☰";
      });
    });
  }

});
=======
function goToPage(page) {
  // small fade-out before navigating (simple animation)
  document.body.classList.add("fade-out");

  setTimeout(() => {
    window.location.href = page;
  }, 200);
}

// Set footer year
document.addEventListener("DOMContentLoaded", () => {
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Highlight active nav link
  const current = location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".nav-links a").forEach(a => {
    const href = a.getAttribute("href");
    if (href === current) a.classList.add("active");
  });
});

>>>>>>> 57f9a92daf33eea8abeec393998b63c1cbece7a7
