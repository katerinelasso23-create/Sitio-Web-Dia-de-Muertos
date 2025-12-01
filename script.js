function mostrarSeccion(id) {
  document.querySelectorAll(".content").forEach(sec => sec.hidden = true);
  document.getElementById(id).hidden = false;
}

document.getElementById('tradicionesBtn').addEventListener('click', () => mostrarSeccion('tradiciones'));
document.getElementById('eventosBtn').addEventListener('click', () => mostrarSeccion('eventos'));
document.getElementById('galeriaBtn').addEventListener('click', () => mostrarSeccion('galeria'));
document.getElementById('peliculasBtn').addEventListener('click', () => mostrarSeccion('peliculas'));
// =============================
// SLIDER DE IMÁGENES
// =============================

const imagenesSlider = [
  "images/1.png",
  "images/2.jpg",
  "images/3.jpg",
  "images/4.jpg",
  "images/5.jpg"
];

let indice = 0;
const img = document.getElementById("sliderImg");
const btnPrev = document.getElementById("prevBtn");
const btnNext = document.getElementById("nextBtn");

btnNext.addEventListener("click", () => {
  indice = (indice + 1) % imagenesSlider.length;
  img.src = imagenesSlider[indice];
});

btnPrev.addEventListener("click", () => {
  indice = (indice - 1 + imagenesSlider.length) % imagenesSlider.length;
  img.src = imagenesSlider[indice];
});
// SLIDER AUTOMÁTICO
setInterval(() => {
  indice = (indice + 1) % imagenesSlider.length;
  img.src = imagenesSlider[indice];
}, 3000); // Cambia cada 3 segundos

// ===== MENÚ DESPLEGABLE CON MOUSEOVER / MOUSEOUT =====
const menuBtn = document.getElementById("menuBtn");
const menuList = document.getElementById("menuList");

menuBtn.addEventListener("mouseover", () => {
  menuList.hidden = false;
});

menuBtn.addEventListener("mouseout", () => {
  setTimeout(() => {
    if (!menuList.matches(":hover")) menuList.hidden = true;
  }, 200);
});

menuList.addEventListener("mouseover", () => {
  menuList.hidden = false;
});

menuList.addEventListener("mouseout", () => {
  menuList.hidden = true;
});
// Mensajes de bienvenida en distintos idiomas
const mensajes = {
  español: "Recordar es volver a vivir: ¡Bienvenidos!",
  ingles: "Remembering is reliving: Welcome!",
  frances: "Se souvenir, c'est revivre : Bienvenue!",
  aleman: "Erinnern heißt wiederleben: Willkommen!",
  italiano: "Ricordare è rivivere: Benvenuti!"
};
const bienvenida = document.getElementById("bienvenidaMsg");
const selector = document.getElementById("selectorIdioma");

// Mostrar mensaje por defecto en español
bienvenida.textContent = mensajes.español;

// Agregar evento a cada botón para cambiar el mensaje
selector.querySelectorAll("button").forEach(button => {
  button.addEventListener("click", () => {
    const idioma = button.getAttribute("data-lang");
    bienvenida.textContent = mensajes[idioma];
  });
});
// ===== MENSAJE SEGÚN HORA =====
const hora = new Date().getHours();

if (hora < 12) {
  bienvenida.textContent = "¡Buenos días! Recordar es volver a vivir.";
} else if (hora < 18) {
  bienvenida.textContent = "¡Buenas tardes! Recordar es volver a vivir.";
} else {
  bienvenida.textContent = "¡Buenas noches! Recordar es volver a vivir.";
}




