const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) entry.target.classList.add("is-visible");
    });
  },
  { threshold: 0.12 },
);

document.querySelectorAll(".reveal").forEach((element) => observer.observe(element));

const skillOutput = document.getElementById("skillOutput");
document.querySelectorAll(".interactive-buttons button").forEach((button) => {
  button.addEventListener("click", () => {
    document
      .querySelectorAll(".interactive-buttons button")
      .forEach((item) => item.classList.remove("is-active"));
    button.classList.add("is-active");
    skillOutput.textContent = button.dataset.copy;
  });
});

document.querySelectorAll(".archive-card").forEach((card) => {
  card.addEventListener("click", () => {
    card.classList.toggle("is-active");
  });

  card.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      card.classList.toggle("is-active");
    }
  });
});

const projectModal = document.getElementById("projectModal");
const projectBackdrop = document.getElementById("projectBackdrop");
const projectClose = document.getElementById("projectClose");
const detailCategory = document.getElementById("detailCategory");
const detailTitle = document.getElementById("detailTitle");
const detailPeriod = document.getElementById("detailPeriod");
const detailRole = document.getElementById("detailRole");
const detailTools = document.getElementById("detailTools");
const detailImage = document.getElementById("detailImage");
const detailDescription = document.getElementById("detailDescription");
const detailOutcome = document.getElementById("detailOutcome");

function openProject(card) {
  detailCategory.textContent = card.dataset.category;
  detailTitle.textContent = card.dataset.title;
  detailPeriod.textContent = card.dataset.period;
  detailRole.textContent = card.dataset.role;
  detailTools.textContent = card.dataset.tools;
  detailImage.src = card.dataset.image;
  detailImage.alt = card.dataset.title;
  detailDescription.textContent = card.dataset.description;
  detailOutcome.textContent = card.dataset.outcome;
  projectModal.classList.add("is-open");
  projectModal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closeProject() {
  projectModal.classList.remove("is-open");
  projectModal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

document.querySelectorAll(".project-card").forEach((card) => {
  card.addEventListener("click", () => openProject(card));
});

projectBackdrop.addEventListener("click", closeProject);
projectClose.addEventListener("click", closeProject);

const resumeModal = document.getElementById("resumeModal");
const resumeBackdrop = document.getElementById("resumeBackdrop");
const resumeClose = document.getElementById("resumeClose");
const openResume = document.getElementById("openResume");

function showResume() {
  resumeModal.classList.add("is-open");
  resumeModal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function hideResume() {
  resumeModal.classList.remove("is-open");
  resumeModal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

openResume.addEventListener("click", showResume);
resumeBackdrop.addEventListener("click", hideResume);
resumeClose.addEventListener("click", hideResume);

window.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    if (projectModal.classList.contains("is-open")) closeProject();
    if (resumeModal.classList.contains("is-open")) hideResume();
  }
});
