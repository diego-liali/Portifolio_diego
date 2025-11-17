// Alternar tema claro/escuro
const toggle = document.getElementById("toggleTema");
const body = document.body;

toggle.addEventListener("click", () => {
    body.classList.toggle("light-mode");

    const icon = toggle.querySelector("i");
    icon.classList.toggle("fa-sun");
    icon.classList.toggle("fa-moon");
});

// Menu hambúrguer
const menuToggle = document.getElementById("menuToggle");
const nav = document.getElementById("menu");

menuToggle.addEventListener("click", () => {
    nav.classList.toggle("active");
});

// FECHAR o menu ao clicar em um link
document.querySelectorAll("#menu a").forEach(link => {
    link.addEventListener("click", () => {
        nav.classList.remove("active");
    });
});