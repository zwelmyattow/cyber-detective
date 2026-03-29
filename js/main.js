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

