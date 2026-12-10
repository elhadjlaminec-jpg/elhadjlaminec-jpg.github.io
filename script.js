// menu sur telephone
const burger = document.getElementById("burger");
const menu = document.getElementById("menu");

burger.addEventListener("click", () => {
  const ouvert = menu.classList.toggle("ouvert");
  burger.setAttribute("aria-expanded", ouvert);
});

menu.querySelectorAll("a").forEach((lien) => {
  lien.addEventListener("click", () => menu.classList.remove("ouvert"));
});

// annee du footer
document.getElementById("annee").textContent = new Date().getFullYear();

// petite animation quand les blocs arrivent a l'ecran
const elements = document.querySelectorAll(".bloc, .projet, .liste li");
const observateur = new IntersectionObserver((entrees) => {
  entrees.forEach((entree) => {
    if (entree.isIntersecting) {
      entree.target.classList.add("visible");
      observateur.unobserve(entree.target);
    }
  });
}, { threshold: 0.15 });

elements.forEach((el) => {
  el.classList.add("cache");
  observateur.observe(el);
});
