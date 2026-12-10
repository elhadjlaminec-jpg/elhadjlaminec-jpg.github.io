// 1. Menu pour téléphone : ouvrir / fermer
const burger = document.getElementById("burger");
const menu = document.getElementById("menu");

burger.addEventListener("click", () => {
  const ouvert = menu.classList.toggle("ouvert");
  burger.setAttribute("aria-expanded", ouvert);
});

// On referme le menu quand on clique sur un lien
menu.querySelectorAll("a").forEach((lien) => {
  lien.addEventListener("click", () => {
    menu.classList.remove("ouvert");
    burger.setAttribute("aria-expanded", false);
  });
});

// 2. L'année du pied de page se met à jour toute seule
document.getElementById("annee").textContent = new Date().getFullYear();

// 3. Les cartes apparaissent en douceur quand on fait défiler la page
const elements = document.querySelectorAll(".carte, .frise li");
const observateur = new IntersectionObserver((entrees) => {
  entrees.forEach((entree) => {
    if (entree.isIntersecting) {
      entree.target.classList.add("visible");
      observateur.unobserve(entree.target); // l'animation ne se joue qu'une fois
    }
  });
}, { threshold: 0.15 });

elements.forEach((element) => {
  element.classList.add("cache");
  observateur.observe(element);
});
