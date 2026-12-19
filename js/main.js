// Menu no celular, cabeçalho com sombra ao rolar e animação de entrada das seções.
const topo = document.getElementById("topo");
const btn = document.querySelector(".menu-btn");
const menu = document.getElementById("menu");

btn.addEventListener("click", () => {
  const aberto = menu.classList.toggle("aberto");
  btn.setAttribute("aria-expanded", String(aberto));
  btn.setAttribute("aria-label", aberto ? "Fechar menu" : "Abrir menu");
});
menu.addEventListener("click", (e) => {
  if (e.target.closest("a")) {
    menu.classList.remove("aberto");
    btn.setAttribute("aria-expanded", "false");
  }
});

const aoRolar = () => topo.classList.toggle("rolou", window.scrollY > 8);
aoRolar();
window.addEventListener("scroll", aoRolar, { passive: true });

const itens = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
  document.documentElement.classList.add("anima");
  const obs = new IntersectionObserver(
    (entradas) =>
      entradas.forEach((en) => {
        if (en.isIntersecting) {
          en.target.classList.add("visivel");
          obs.unobserve(en.target);
        }
      }),
    { threshold: 0.12 }
  );
  itens.forEach((el) => obs.observe(el));
}
