// Gestion du menu responsive et thème
const hamburger = document.getElementById("hamburger");
const navLinks = document.getElementById("navLinks");
const themeToggle = document.getElementById("themeToggle");

const savedTheme = localStorage.getItem("theme");
if (savedTheme === "dark") document.body.classList.add("dark-mode");

themeToggle?.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");
  const isDark = document.body.classList.contains("dark-mode");
  localStorage.setItem("theme", isDark ? "dark" : "light");
});

hamburger?.addEventListener("click", () => {
  hamburger.classList.toggle("active");
  navLinks.classList.toggle("active");
});

navLinks?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    hamburger.classList.remove("active");
    navLinks.classList.remove("active");
  });
});

// Auto-close du menu mobile quand on clique en dehors de la navbar
window.addEventListener("click", (event) => {
  const target = event.target;
  if (
    navLinks?.classList.contains("active") &&
    target !== hamburger &&
    !hamburger?.contains(target) &&
    target !== navLinks &&
    !navLinks?.contains(target)
  ) {
    hamburger.classList.remove("active");
    navLinks.classList.remove("active");
  }
});

// Smooth scroll via comportement natif (set dans CSS) + support JS
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", (e) => {
    const targetId = anchor.getAttribute("href");
    if (!targetId || targetId === "#") return;
    const target = document.querySelector(targetId);
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  });
});

// Ajout d'une animation de fade-in au scroll
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.2 },
);

document.querySelectorAll(".fade-in").forEach((section) => {
  observer.observe(section);
});

// Navbar active en scroll
const sections = document.querySelectorAll("main section[id]");
window.addEventListener("scroll", () => {
  const scrollPosition = window.scrollY + 120;
  sections.forEach((section) => {
    const top = section.offsetTop;
    const bottom = top + section.offsetHeight;
    const link = document.querySelector(`.nav-links a[href="#${section.id}"]`);

    if (scrollPosition >= top && scrollPosition <= bottom) {
      link?.classList.add("active");
    } else {
      link?.classList.remove("active");
    }
  });
});

// Retour en haut automatique si menu fermé
window.addEventListener("resize", () => {
  if (window.innerWidth > 768) {
    navLinks.classList.remove("active");
    hamburger.classList.remove("active");
  }
});

// Barre de progression de scroll
const scrollProgress = document.getElementById("scrollProgress");
const scrollProgressInner = scrollProgress?.querySelector(
  ".scroll-progress-inner",
);
const updateProgressBar = () => {
  const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
  const docHeight =
    document.documentElement.scrollHeight -
    document.documentElement.clientHeight;
  const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
  if (scrollProgressInner) {
    scrollProgressInner.style.width = `${Math.min(Math.max(progress, 0), 100)}%`;
  }
};
window.addEventListener("scroll", updateProgressBar);
window.addEventListener("resize", updateProgressBar);
updateProgressBar();

// Raccourci pour verification rapide des notifications de message
// Eventuellement extensions futures (carte perf, analytics etc.)
