// Ejemplo 1: usando getElementById
const mensaje = document.getElementById("mensaje");
const boton = document.getElementById("boton");

boton.addEventListener("click", function () {
  mensaje.textContent = "¡Estoy construyendo con LEGO!";
});

// Ejemplo 2: usando getElementsByClassName
const mensajeClase = document.getElementsByClassName("mensaje-clase")[0];
const botonClase = document.getElementsByClassName("boton-clase")[0];

botonClase.addEventListener("click", function () {
  mensajeClase.textContent = "¡Los bloques LEGO tienen muchos colores!";
});

// Ejemplo 3: usando getElementsByTagName
const botonEtiqueta = document.getElementById("boton-etiqueta");

botonEtiqueta.addEventListener("click", function () {
  const parrafos = document.getElementsByTagName("p");

  for (let i = 0; i < parrafos.length; i++) {
    parrafos[i].textContent = "¡Me acaban de cambiar todos los parrafos!";
  }
});

// Ejemplo 4: usando getElementsByName
const figura = document.getElementsByName("figura")[0];
const botonNombre = document.getElementsByName("boton-nombre")[0];

botonNombre.addEventListener("click", function () {
  figura.value = "¡Mi construcción LEGO!";
});
