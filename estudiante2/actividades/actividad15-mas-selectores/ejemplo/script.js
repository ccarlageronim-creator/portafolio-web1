// ===== 1. getElementById =====
// Selecciona elementos únicos mediante su atributo id
const titulo = document.getElementById("titulo");
const resultado = document.getElementById("resultado");

document.getElementById("btnTitulo").addEventListener("click", function () {
  titulo.textContent = "¡Viaje por el Universo!";
  titulo.style.color = "#8ecae6";
  resultado.textContent = "Título cambiado con getElementById.";
});

// ===== 2. getElementsByClassName =====
// Devuelve una colección con todos los elementos de la clase "planeta"
const planetas = document.getElementsByClassName("planeta");

document.getElementById("btnResaltar").addEventListener("click", function () {
  for (let i = 0; i < planetas.length; i++) {
    planetas[i].classList.toggle("resaltado");
  }
  resultado.textContent = "Hay " + planetas.length + " planetas con la clase 'planeta'.";
});

// ===== 3. getElementsByTagName =====
// Devuelve una colección con todas las etiquetas de un mismo tipo
document.getElementById("btnParrafos").addEventListener("click", function () {
  const parrafos = document.getElementsByTagName("p");
  resultado.textContent = "La página tiene " + parrafos.length + " etiquetas <p>.";
});

document.getElementById("btnNombres").addEventListener("click", function () {
  const nombres = document.getElementsByTagName("h2");
  let lista = [];
  for (let i = 0; i < nombres.length; i++) {
    lista.push(nombres[i].textContent);
  }
  resultado.textContent = "Planetas: " + lista.join(", ") + ".";
});

// ===== 4. getElementsByName =====
// Devuelve los elementos que tienen el atributo name="filtro" (radio buttons)
const opciones = document.getElementsByName("filtro");

for (let i = 0; i < opciones.length; i++) {
  opciones[i].addEventListener("change", function () {
    const tipo = this.value;
    for (let j = 0; j < planetas.length; j++) {
      if (tipo === "todos" || planetas[j].classList.contains(tipo)) {
        planetas[j].style.display = "block";
      } else {
        planetas[j].style.display = "none";
      }
    }
    resultado.textContent = "Mostrando: " + tipo + ".";
  });
}
