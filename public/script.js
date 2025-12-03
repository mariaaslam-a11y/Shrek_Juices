(function () {
  const savedTheme = localStorage.getItem("theme") || "light";
  document.documentElement.setAttribute("data-theme", savedTheme);
  document.body.classList.add("theme-ready"); // unlocks transitions
})();

// Toggle Theme
document.addEventListener("DOMContentLoaded", () => {
  const themeToggle = document.getElementById("themeToggle");
  if (!themeToggle) return;

  function updateThemeIcon(theme) {
    const iconClass = theme === "light" ? "fa-moon" : "fa-sun";
    themeToggle.innerHTML = `<i class="fas ${iconClass}"></i>`;
  }

  function updateNavbar(theme) {
    const navbar = document.querySelector(".navbar");
    if (!navbar) return;
    navbar.classList.toggle("navbar-dark", theme === "dark");
    navbar.classList.toggle("navbar-light", theme === "light");
  }

  themeToggle.addEventListener("click", () => {
    const current = document.documentElement.getAttribute("data-theme");
    const newTheme = current === "light" ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", newTheme);
    localStorage.setItem("theme", newTheme);
    updateThemeIcon(newTheme);
    updateNavbar(newTheme);
    // Optional: slight pulse animation
    themeToggle.style.transform = "scale(1.2)";
    setTimeout(() => (themeToggle.style.transform = ""), 300);
  });

  // Initialize icon & navbar
  const saved = localStorage.getItem("theme") || "light";
  updateThemeIcon(saved);
  updateNavbar(saved);
});

// Scroll animations with stagger
function checkScroll() {
  document.querySelectorAll(".animate-on-scroll").forEach((el, i) => {
    const elTop = el.getBoundingClientRect().top;
    if (elTop < window.innerHeight - 100) {
      setTimeout(() => el.classList.add("visible"), i * 100);
    }
  });
}
window.addEventListener("scroll", checkScroll);
checkScroll();

// Juice droplets with horizontal drift
function createDroplets() {
  const container = document.getElementById("droplets");
  if (!container) return;
  for (let i = 0; i < 20; i++) {
    const droplet = document.createElement("div");
    droplet.className = "droplet";
    const leftPos = Math.random() * 100;
    const drift = (Math.random() - 0.5) * 100;
    droplet.style.left = `${leftPos}%`;
    droplet.style.setProperty("--dx", drift);
    droplet.style.animationDuration = `${Math.random() * 4 + 3}s`;
    droplet.style.animationDelay = `${Math.random() * 2}s`;
    droplet.style.width = `${Math.random() * 8 + 8}px`;
    droplet.style.height = droplet.style.width;
    container.appendChild(droplet);
  }
}
createDroplets();

// Menu tabs
document.querySelectorAll("#menuTabs .btn").forEach((button) => {
  button.addEventListener("click", function () {
    document
      .querySelectorAll("#menuTabs .btn")
      .forEach((b) => b.classList.remove("active"));
    this.classList.add("active");
    const cat = this.dataset.category;
    document.querySelectorAll(".menu-category").forEach((s) => {
      s.classList.toggle("d-none", s.dataset.category !== cat);
      s.classList.toggle("active", s.dataset.category === cat);
    });
  });
});

// Order popup
document.querySelectorAll(".order-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    const popup = document.getElementById("orderPopup");
    if (popup) popup.style.display = "flex";
  });
});

// Close popups
document.querySelectorAll(".close-btn, .order-close").forEach((btn) => {
  btn.addEventListener("click", () => {
    const popup = btn.closest(".popup-modal");
    if (popup) popup.style.display = "none";
  });
});

// Form submission (improved UX)
document.querySelectorAll("form").forEach((form) => {
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const submitBtn = form.querySelector('button[type="submit"]');
    submitBtn.textContent = "Sending...";
    submitBtn.disabled = true;
    setTimeout(() => {
      submitBtn.textContent = "Sent!";
      submitBtn.classList.add("btn-success");
      setTimeout(() => {
        form.reset();
        submitBtn.textContent =
          form.id === "feedbackForm" ? "Submit Feedback" : "Send Message";
        submitBtn.classList.remove("btn-success");
        submitBtn.disabled = false;
      }, 1500);
    }, 800);
  });
});
document
  .getElementById("feedbackForm")
  .addEventListener("submit", function (e) {
    e.preventDefault(); // Prevent actual form submission (no page reload)

    // Show the feedback popup
    document.getElementById("feedbackPopup").style.display = "flex";
  });

// Close popup when clicking "Close" button or X
const closeButtons = document.querySelectorAll(".close-btn, #popupCloseBtn");
closeButtons.forEach((button) => {
  button.addEventListener("click", () => {
    document.getElementById("feedbackPopup").style.display = "none";
  });
});

// Optional: Close if user clicks outside the popup content
document
  .getElementById("feedbackPopup")
  .addEventListener("click", function (e) {
    if (e.target === this) {
      this.style.display = "none";
    }
  });