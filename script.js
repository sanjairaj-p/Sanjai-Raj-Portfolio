// === Smooth Scroll for Nav Links (index only) ===
document.querySelectorAll('nav a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    const href = this.getAttribute("href");
    if (href.startsWith("#")) {
      e.preventDefault();
      const target = document.querySelector(href);
      if (target) {
        window.scrollTo({
          top: target.offsetTop - 60,
          behavior: "smooth",
        });
      }
    }
  });
});

// === Animate Skill Bars when visible ===
const skillsSection = document.querySelector("#skills");
const skillBars = document.querySelectorAll(".progress");

if (skillsSection) {
  function animateSkills() {
    const sectionTop = skillsSection.getBoundingClientRect().top;
    const screenHeight = window.innerHeight;
    if (sectionTop < screenHeight - 100) {
      skillBars.forEach((bar) => {
        bar.style.width = bar.classList.contains("html")
          ? "90%"
          : bar.classList.contains("css")
          ? "80%"
          : bar.classList.contains("js")
          ? "60%"
          :bar.classList.contains("ui")
          ? "80%"
          :bar.classList.contains("py")
          ? "60%"
          :bar.classList.contains("sql")
          ? "60%"
          : "80";
      });
      window.removeEventListener("scroll", animateSkills);
    }
  }
  window.addEventListener("scroll", animateSkills);
}

// === Navbar behavior (only hide on project pages) ===
const nav = document.querySelector("nav");
let lastScrollY = window.scrollY;
const isProjectPage =
  window.location.pathname.includes("project1") ||
  window.location.pathname.includes("project2");

if (isProjectPage) {
  window.addEventListener("scroll", () => {
    if (window.scrollY > lastScrollY) {
      nav.classList.add("nav-hidden");
    } else {
      nav.classList.remove("nav-hidden");
    }
    lastScrollY = window.scrollY;
  });
}

// === Active Link Highlight ===
const sections = document.querySelectorAll("section[id]");
const navLinks = document.querySelectorAll(".nav-links a");

function activateLinkOnScroll() {
  let scrollY = window.pageYOffset;

  if (sections.length > 0) {
    sections.forEach((section) => {
      const sectionHeight = section.offsetHeight;
      const sectionTop = section.offsetTop - 120;
      const sectionId = section.getAttribute("id");
      const link = document.querySelector(`.nav-links a[href*=${sectionId}]`);
      if (!link) return;

      if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
        link.classList.add("active-link");
      } else {
        link.classList.remove("active-link");
      }
    });
  }
}

// Run highlight only on index page
if (!isProjectPage) {
  window.addEventListener("scroll", activateLinkOnScroll);
  activateLinkOnScroll();
  const homeLink = document.querySelector('.nav-links a[href="#home"]');
  if (homeLink) homeLink.classList.add("active-link");
}

// Keep "Projects" highlighted for project pages
if (isProjectPage) {
  const projectLink = document.querySelector('.nav-links a[href*="projects"]');
  if (projectLink) projectLink.classList.add("active-link");
}

// === Open project pages ===
function openProject(page) {
  window.location.href = page;
}
