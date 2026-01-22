const buttons = document.querySelectorAll("[data-target]");
const sections = document.querySelectorAll(".section");

// Gestion des boutons pour afficher une section
buttons.forEach(button => {
  button.addEventListener("click", () => {
    const targetId = button.dataset.target;

    // 1️⃣ cacher toutes les sections
    sections.forEach(section => {
      section.classList.add("hidden");
      section.classList.remove("show");
    });

    // 2️⃣ afficher uniquement la section demandée
    const targetSection = document.getElementById(targetId);
    targetSection.classList.remove("hidden");
    targetSection.classList.add("show");

    // 3️⃣ scroll vers la section
    targetSection.scrollIntoView({ behavior: "smooth" });
  });
});

// Gestion du clic sur le nom (hors boucle)
const heroName = document.getElementById("hero-name");
heroName.addEventListener("click", () => {
  // cacher toutes les sections
  sections.forEach(section => {
    section.classList.add("hidden");
    section.classList.remove("show");
  });

  // scroll vers le nom
  heroName.scrollIntoView({ behavior: "smooth" });
});
