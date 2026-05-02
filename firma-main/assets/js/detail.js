// Initialize AOS (Animate On Scroll)
document.addEventListener('DOMContentLoaded', () => {
  AOS.init({
    duration: 1000,
    offset: 100,
    once: true,
    easing: 'ease-out-cubic'
  });

  initializeAllFeatures();  // Initialize all features after the DOM is ready
});

// Initialize all features in one function for clarity
function initializeAllFeatures() {
  initializeProgressBars();
  initializeFloatingActionButton();
  initializeScrollToTop();
  initializeGalleryLightbox();
  initializeTechTags();
  initializeFeatureItems();
  initializeParallaxEffects();
  initializeTooltips();
  initializeSmoothScrolling();
  initializeIntersectionObservers();
}

// Loading Animation
window.addEventListener('load', () => {
  const loadingOverlay = document.querySelector('.loading-overlay');
  if (loadingOverlay) {
    setTimeout(() => {
      loadingOverlay.classList.add('fade-out');
      setTimeout(() => {
        loadingOverlay.style.display = 'none';
      }, 500);
    }, 1000);
  }
});

// ================= DARK MODE (detail.js) =================
// Terapkan tema SEGERA sebelum render untuk menghindari flash
(function () {
  const savedTheme = localStorage.getItem("theme") || "light";
  document.documentElement.setAttribute("data-theme", savedTheme);
})();

document.addEventListener('DOMContentLoaded', function () {
    const html = document.documentElement;
    const themeToggle = document.getElementById("themeToggle");

    function updateToggleIcon() {
      if (!themeToggle) return;
      const isDark = html.getAttribute("data-theme") === "dark";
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
            localStorage.setItem("theme", newTheme);
            updateToggleIcon();
        });
    }
});

// Progress Bars Animation
function initializeProgressBars() {
  const progressSection = document.querySelector('.progress-section');
  if (!progressSection) return;

  const progressObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const progressFills = entry.target.querySelectorAll('.progress-fill');
        progressFills.forEach((fill, index) => {
          setTimeout(() => {
            const progress = fill.getAttribute('data-progress');
            fill.style.width = `${progress}%`;

            const percentageElement = fill.closest('.progress-item').querySelector('.progress-percentage');
            animateCounter(percentageElement, 0, parseInt(progress), 1000);
          }, index * 200);
        });
        progressObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  progressObserver.observe(progressSection);
}

function animateCounter(element, start, end, duration) {
  const startTime = performance.now();
  function updateCounter(currentTime) {
    const elapsed = currentTime - startTime;
    const progress = Math.min(elapsed / duration, 1);
    const easeOutQuart = 1 - Math.pow(1 - progress, 4);
    const current = Math.floor(start + (end - start) * easeOutQuart);
    element.textContent = `${current}%`;

    if (progress < 1) {
      requestAnimationFrame(updateCounter);
    }
  }

  requestAnimationFrame(updateCounter);
}

// Floating Action Button
function initializeFloatingActionButton() {
  const fabMain = document.querySelector('.fab-main');
  const floatingActions = document.querySelector('.floating-actions');
  const fabOptions = document.querySelectorAll('.fab-option');

  if (fabMain) {
    fabMain.addEventListener('click', () => {
      floatingActions.classList.toggle('active');
    });

    fabOptions.forEach((option, index) => {
      option.addEventListener('click', () => {
        const tooltip = option.getAttribute('data-tooltip');
        handleFabOptionClick(index);
        floatingActions.classList.remove('active');
        showNotification(`${tooltip} clicked!`, 'info');
      });
    });
  }

  // Close FAB menu when clicking outside
  document.addEventListener('click', (e) => {
    if (!floatingActions.contains(e.target)) {
      floatingActions.classList.remove('active');
    }
  });
}

function handleFabOptionClick(index) {
  switch(index) {
    case 0: shareProject(); break;
    case 1: downloadProjectPDF(); break;
    case 2: contactDeveloper(); break;
  }
}

// Share Project Function
function shareProject() {
  if (navigator.share) {
    navigator.share({
      title: 'Fitness Tracker - Mobile App Project',
      text: 'Check out this amazing Fitness Tracker app project by Firma Saputra',
      url: window.location.href
    }).catch(console.error);
  } else {
    navigator.clipboard.writeText(window.location.href).then(() => {
      showNotification('Project URL copied to clipboard!', 'success');
    });
  }
}

// Download PDF Function
function downloadProjectPDF() {
  showNotification('PDF download feature coming soon!', 'info');
}

// Contact Developer Function
function contactDeveloper() {
  const mailtoLink = `mailto:firmasaputra2019@gmail.com?subject=Inquiry about Fitness Tracker Project&body=Hi Firma,%0D%0A%0D%0AI'm interested in discussing your Fitness Tracker project.%0D%0A%0D%0ABest regards`;
  window.location.href = mailtoLink;
}

// Scroll to Top Button
function initializeScrollToTop() {
  const scrollToTopBtn = document.getElementById('scrollToTop');
  if (!scrollToTopBtn) return;

  window.addEventListener('scroll', () => {
    scrollToTopBtn.classList.toggle('show', window.pageYOffset > 300);
  });

  scrollToTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

// Smooth Scrolling for Internal Links
function initializeSmoothScrolling() {
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const target = document.querySelector(link.getAttribute('href'));
      if (target) target.scrollIntoView({ behavior: 'smooth' });
    });
  });
}

// Tooltip System
function initializeTooltips() {
  document.querySelectorAll('[data-tooltip]').forEach(element => {
    element.addEventListener('mouseenter', () => {
      const tooltip = createTooltip(element.getAttribute('data-tooltip'));
      document.body.appendChild(tooltip);
      positionTooltip(tooltip, element);
    });
    element.addEventListener('mouseleave', () => {
      const tooltip = document.querySelector('.custom-tooltip');
      if (tooltip) tooltip.remove();
    });
    element.addEventListener('mousemove', (e) => {
      const tooltip = document.querySelector('.custom-tooltip');
      if (tooltip) positionTooltip(tooltip, element, e);
    });
  });
}

function createTooltip(text) {
  const tooltip = document.createElement('div');
  tooltip.className = 'custom-tooltip';
  tooltip.textContent = text;
  tooltip.style.cssText = `
    position: absolute;
    background: rgba(0, 0, 0, 0.8);
    color: white;
    padding: 0.5rem;
    border-radius: 4px;
    font-size: 0.875rem;
    opacity: 0;
    transition: opacity 0.2s ease;
    pointer-events: none;
  `;
  setTimeout(() => tooltip.style.opacity = '1', 10);
  return tooltip;
}

function positionTooltip(tooltip, element, mouseEvent) {
  const rect = element.getBoundingClientRect();
  let x = mouseEvent ? mouseEvent.clientX + 10 : rect.left + rect.width / 2;
  let y = mouseEvent ? mouseEvent.clientY - 30 : rect.top - 5;
  tooltip.style.left = `${x}px`;
  tooltip.style.top = `${y}px`;
}

// Notification System
function showNotification(message, type = 'info') {
  const notification = document.createElement('div');
  notification.className = `notification notification-${type}`;
  notification.innerHTML = `
    <div class="notification-content">
      <i class="uil ${type === 'success' ? 'uil-check-circle' : type === 'error' ? 'uil-times-circle' : 'uil-info-circle'}"></i>
      <span>${message}</span>
    </div>
  `;
  document.body.appendChild(notification);
  setTimeout(() => notification.remove(), 4000);
}

// Performance Optimized Scroll Handler (Throttled)
const throttledScrollHandler = throttle(() => {
  // Scroll-related logic here
}, 200);

window.addEventListener('scroll', throttledScrollHandler);

// Throttling function
function throttle(func, wait) {
  let timeout;
  return function (...args) {
    clearTimeout(timeout);
    timeout = setTimeout(() => func(...args), wait);
  };
}