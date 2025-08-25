// Seleccionar elementos
const menuToggle = document.getElementById('menu-toggle');
const nav = document.querySelector('.nav');

// Evento click para abrir/cerrar menú
menuToggle.addEventListener('click', () => {
  nav.classList.toggle('active');
});