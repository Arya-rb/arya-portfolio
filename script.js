// Small interactions for Arya's portfolio
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
const themeToggle = document.getElementById("themeToggle");

menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

document.querySelectorAll(".nav-link").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("light");
  themeToggle.textContent = document.body.classList.contains("light") ? "☾" : "☼";
});

const roles = ["Machine Learning", "Deep Learning", "Computer Vision", "Generative AI"];
let roleIndex = 0;
const typedRole = document.getElementById("typedRole");
setInterval(() => {
  roleIndex = (roleIndex + 1) % roles.length;
  typedRole.textContent = roles[roleIndex];
}, 2200);

const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll(".reveal").forEach(item => revealObserver.observe(item));

const filterButtons = document.querySelectorAll(".filter-btn");
const projectCards = document.querySelectorAll(".project-card");
filterButtons.forEach(button => {
  button.addEventListener("click", () => {
    filterButtons.forEach(item => item.classList.remove("active"));
    button.classList.add("active");
    const filter = button.dataset.filter;
    projectCards.forEach(card => {
      card.hidden = filter !== "all" && card.dataset.category !== filter;
    });
  });
});

const projectInfo = {
  brain: {
    title: "Explainable AI-Based Brain Tumor Detection",
    description: "A YOLOv8-based system developed to analyze MRI images and support brain-tumor localization and classification. The project also includes explainability and similarity-search components.",
    points: [
      "MRI image preprocessing and analysis.",
      "YOLOv8-based tumor localization and classification.",
      "Explainable AI heatmaps to help interpret model output.",
      "Similarity search functionality.",
      "Streamlit interface built with Python, OpenCV and Ultralytics YOLO."
    ]
  },
  movie: {
    title: "AI-Powered Movie Recommendation System",
    description: "A content-based movie recommendation application that uses text features from movie metadata to identify and recommend similar titles.",
    points: [
      "Text preprocessing and metadata feature extraction.",
      "TF-IDF vectorization of movie information.",
      "Cosine similarity to compare movie representations.",
      "Interactive Streamlit application with semantic movie search."
    ]
  },
  email: {
    title: "Email Priority Classification System",
    description: "A text-classification project that assigns incoming email text to High, Medium or Low priority categories.",
    points: [
      "Text preprocessing to prepare email content.",
      "TF-IDF for converting text into numerical features.",
      "Naive Bayes classification model.",
      "Three output categories: High, Medium and Low priority."
    ]
  }
};

const modal = document.getElementById("projectModal");
const modalTitle = document.getElementById("modalTitle");
const modalDescription = document.getElementById("modalDescription");
const modalPoints = document.getElementById("modalPoints");
function closeModal() {
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
}
document.querySelectorAll("[data-project]").forEach(button => {
  button.addEventListener("click", () => {
    const info = projectInfo[button.dataset.project];
    modalTitle.textContent = info.title;
    modalDescription.textContent = info.description;
    modalPoints.innerHTML = "";
    info.points.forEach(point => {
      const li = document.createElement("li");
      li.textContent = point;
      modalPoints.appendChild(li);
    });
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
  });
});
document.getElementById("modalClose").addEventListener("click", closeModal);
modal.addEventListener("click", event => {
  if (event.target === modal) closeModal();
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape") closeModal();
});

window.addEventListener("scroll", () => {
  const scrollable = document.documentElement.scrollHeight - window.innerHeight;
  const progress = scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0;
  document.getElementById("scrollProgress").style.width = `${progress}%`;

  let current = "home";
  document.querySelectorAll("main section[id]").forEach(section => {
    if (window.scrollY >= section.offsetTop - 150) current = section.id;
  });
  document.querySelectorAll(".nav-link").forEach(link => {
    link.classList.toggle("active", link.getAttribute("href") === `#${current}`);
  });
});

document.getElementById("year").textContent = new Date().getFullYear();
