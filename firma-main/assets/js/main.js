// ================= INIT AOS =================
document.addEventListener("DOMContentLoaded", function () {
  AOS.init({
    duration: 1000,
    offset: 100,
    once: true,
    easing: "ease-out-cubic",
  });
});

// ================= LOADING =================
window.addEventListener("load", function () {
  const loadingOverlay = document.querySelector(".loading-overlay");
  if (loadingOverlay) {
    setTimeout(() => {
      loadingOverlay.classList.add("fade-out");
      setTimeout(() => {
        loadingOverlay.style.display = "none";
      }, 500);
    }, 1500);
  }
});

// ================= DARK MODE =================
// Terapkan tema SEGERA sebelum render untuk menghindari flash
(function () {
  const savedTheme = localStorage.getItem("theme") || "light";
  document.documentElement.setAttribute("data-theme", savedTheme);
})();

document.addEventListener("DOMContentLoaded", function () {
  const themeToggle = document.getElementById("themeToggle");
  const html = document.documentElement;

  // Sinkronkan ikon tombol dengan tema yang sedang aktif
  function updateToggleIcon() {
    if (!themeToggle) return;
    const isDark = html.getAttribute("data-theme") === "dark";
    // Ganti ikon jika pakai elemen <i> dengan class uil
    const icon = themeToggle.querySelector("i");
    if (icon) {
      icon.className = isDark ? "uil uil-sun" : "uil uil-moon";
    }
  }

  updateToggleIcon();

  if (themeToggle) {
    themeToggle.addEventListener("click", function () {
      const newTheme = html.getAttribute("data-theme") === "dark" ? "light" : "dark";
      html.setAttribute("data-theme", newTheme);
      localStorage.setItem("theme", newTheme); // ← simpan ke localStorage
      updateToggleIcon();
    });
  }
});

// ================= NAVBAR MOBILE FIX =================
document.addEventListener("DOMContentLoaded", function () {
  const navMenu = document.getElementById("navMenu");
  const menuBtn = document.getElementById("menuBtn");
  const navContainer = document.querySelector(".nav-container");
  const body = document.body;

  if (!menuBtn) return;

  // TOGGLE MENU
  menuBtn.addEventListener("click", function (e) {
    e.stopPropagation();

    navMenu.classList.toggle("active");

    if (navMenu.classList.contains("active")) {
      menuBtn.style.transform = "rotate(90deg)";
      menuBtn.style.background = "var(--primary-color)";
      menuBtn.style.color = "white";
    } else {
      menuBtn.style.transform = "rotate(0deg)";
      menuBtn.style.background = "";
      menuBtn.style.color = "";
    }
  });
  // CLOSE SAAT KLIK LINK
  document.querySelectorAll(".nav-link").forEach((link) => {
    link.addEventListener("click", () => {
      navMenu.classList.remove("active");
      body.style.overflow = "";
      menuBtn.style.transform = "rotate(0deg)";
    });
  });

  // CLOSE SAAT KLIK LUAR
  document.addEventListener("click", function (e) {
    if (navMenu.classList.contains("active") && !navContainer.contains(e.target)) {
      navMenu.classList.remove("active");
      body.style.overflow = "";
      menuBtn.style.transform = "rotate(0deg)";
    }
  });
});

// ================= SMOOTH SCROLL =================
document.addEventListener("DOMContentLoaded", function () {
  const navLinks = document.querySelectorAll(".nav-link");
  const sections = document.querySelectorAll("section[id]");

  navLinks.forEach((link) => {
    link.addEventListener("click", function (e) {
      e.preventDefault();
      const id = this.getAttribute("href").substring(1);
      const target = document.getElementById(id);

      if (target) {
        window.scrollTo({
          top: target.offsetTop - 80,
          behavior: "smooth",
        });
      }
    });
  });

  window.addEventListener("scroll", () => {
    let current = "";
    const scrollY = window.pageYOffset;

    sections.forEach((section) => {
      const top = section.offsetTop - 100;
      const height = section.offsetHeight;

      if (scrollY >= top && scrollY < top + height) {
        current = section.id;
      }
    });

    navLinks.forEach((link) => {
      link.classList.remove("active");
      if (link.getAttribute("href").includes(current)) {
        link.classList.add("active");
      }
    });
  });
});

// ================= SCROLL TO TOP =================
document.addEventListener("DOMContentLoaded", function () {
  const btn = document.getElementById("scrollToTop");

  window.addEventListener("scroll", () => {
    if (window.pageYOffset > 300) {
      btn.classList.add("show");
    } else {
      btn.classList.remove("show");
    }
  });

  btn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
});

// ================= NAVBAR EFFECT =================
document.addEventListener("DOMContentLoaded", function () {
  const navbar = document.querySelector(".navbar");

  if (!navbar) return;

  window.addEventListener("scroll", () => {
    let current = window.pageYOffset;

    if (current > 50) {
      navbar.style.boxShadow = "0 2px 20px rgba(0,0,0,0.1)";
    } else {
      navbar.style.boxShadow = "none";
    }

    navbar.style.transform = "translateY(0)";
  });
});

// ================= TYPING EFFECT =================
document.addEventListener("DOMContentLoaded", function () {
  const el = document.querySelector(".typing-text");
  if (!el) return;

  const text = "Firma Saputra";
  let i = 0;

  function type() {
    if (i < text.length) {
      el.textContent += text.charAt(i);
      i++;
      setTimeout(type, 100);
    }
  }

  setTimeout(type, 1500);
});