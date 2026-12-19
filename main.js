// MENÚ MÓVIL
const menuBtn = document.getElementById("menu-btn");
const navLinks = document.getElementById("nav-links");
const menuBtnIcon = menuBtn.querySelector("i");

function setMenu(open) {
  navLinks.classList.toggle("open", open);
  menuBtn.setAttribute("aria-expanded", open);
  menuBtn.setAttribute("aria-label", open ? "Cerrar menú" : "Abrir menú");
  menuBtnIcon.setAttribute("class", open ? "ri-close-line" : "ri-menu-line");
}

menuBtn.addEventListener("click", () => {
  setMenu(!navLinks.classList.contains("open"));
});

navLinks.addEventListener("click", (e) => {
  if (e.target.closest("a")) setMenu(false);
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") setMenu(false);
});

// BARRA DE NAVEGACIÓN CON SOMBRA AL HACER SCROLL
const siteNav = document.getElementById("site-nav");
if (siteNav) {
  const onScroll = () => siteNav.classList.toggle("scrolled", window.scrollY > 8);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });
}

// AÑO ACTUAL EN EL PIE DE PÁGINA
document.querySelectorAll(".year").forEach((el) => {
  el.textContent = new Date().getFullYear();
});

// APARICIÓN SUAVE DEL CONTENIDO AL HACER SCROLL
const revealEls = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
  );
  revealEls.forEach((el) => observer.observe(el));
} else {
  revealEls.forEach((el) => el.classList.add("visible"));
}

// TABLA CON PAGINACIÓN (solo en páginas que cargan jQuery y DataTables, como admision.html)
if (window.jQuery && jQuery.fn.DataTable) $(document).ready(function () {
  $('#tablaResultados').DataTable({
    pageLength: 10,
    lengthChange: false,
    responsive: true,
    info: false,
    language: {
      search: "Buscar:",
      lengthMenu: "Mostrar _MENU_ registros",
      paginate: {
        next: "Siguiente",
        previous: "Anterior"
      },
      zeroRecords: "No se encontraron resultados"
    }
  });
});
