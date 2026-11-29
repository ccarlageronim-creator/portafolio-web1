// ==========================================================
// Portafolio de Deivy Alfredo Perez Rojas
// 1) Saludo que cambia de idioma en la portada.
// 2) Lista de actividades: al pasar el cursor (o enfocar con el
//    teclado) se actualiza el panel de vista previa.
// ==========================================================

(function () {
  "use strict";

  var reducirMovimiento = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // ---------- 1) Saludo en varios idiomas ----------
  var saludo = document.getElementById("saludo");

  if (saludo && !reducirMovimiento) {
    var saludos = [
      { texto: "Hola", idioma: "es" },
      { texto: "Hello", idioma: "en" },
      { texto: "你好", idioma: "zh" }
    ];
    var posicion = 0;

    setInterval(function () {
      posicion = (posicion + 1) % saludos.length;
      saludo.textContent = saludos[posicion].texto;
      saludo.setAttribute("lang", saludos[posicion].idioma);
    }, 2400);
  }

  // ---------- 2) Panel de vista previa de actividades ----------
  var tracks = document.querySelectorAll(".track");
  var panel = {
    img: document.getElementById("panel-img"),
    titulo: document.getElementById("panel-titulo"),
    meta: document.getElementById("panel-meta"),
    desc: document.getElementById("panel-desc"),
    enlace: document.getElementById("panel-enlace")
  };

  if (!tracks.length || !panel.img) {
    return;
  }

  function mostrar(track) {
    tracks.forEach(function (t) {
      t.classList.remove("activa");
    });
    track.classList.add("activa");

    panel.img.src = track.dataset.img;
    panel.img.alt = "Captura de " + track.dataset.titulo;
    panel.titulo.textContent = track.dataset.titulo;
    panel.meta.textContent = track.dataset.meta;
    panel.desc.textContent = track.dataset.desc;
    panel.enlace.href = track.href;
  }

  tracks.forEach(function (track) {
    track.addEventListener("mouseenter", function () {
      mostrar(track);
    });
    track.addEventListener("focus", function () {
      mostrar(track);
    });
  });

  // Al cargar, se muestra la primera actividad
  mostrar(tracks[0]);
})();
