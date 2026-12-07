/* GG Esports - PEC 5
   Orden del archivo:
   1. Elementos del DOM (se seleccionan una sola vez)
   2. Variables
   3. Funciones
   4. Eventos
*/

/* ========== 1. ELEMENTOS DEL DOM ========== */

const cuerpo = document.body;
const cabecera = document.getElementById("cabecera");

// menú
const menuBoton = document.getElementById("menu-boton");
const menuNav = document.getElementById("menu-principal");
const menuEnlaces = menuNav.getElementsByTagName("a");
const botonArriba = document.getElementById("boton-arriba");

// preguntas frecuentes (index)
const faqItems = document.querySelectorAll(".faq__item");
const faqBotones = document.querySelectorAll(".faq__button");

// filtro de torneos (torneos)
const filtroBotones = document.querySelectorAll(".filter__button");
const torneos = document.querySelectorAll(".tournament");

// galería y lightbox (comunidad)
const galeriaBotones = document.querySelectorAll(".gallery__button");
const galeriaImagenes = document.querySelectorAll(".gallery__img");
const galeriaTextos = document.querySelectorAll(".gallery__caption");
const lightbox = document.getElementById("lightbox");
const lightboxImagen = document.getElementById("lightbox-imagen");
const lightboxTexto = document.getElementById("lightbox-texto");
const lightboxCerrar = document.getElementById("lightbox-cerrar");
const lightboxAnterior = document.getElementById("lightbox-anterior");
const lightboxSiguiente = document.getElementById("lightbox-siguiente");

// reproductor de jugadas (comunidad)
const clipBotones = document.querySelectorAll(".play-card__button");
const clipTitulos = document.querySelectorAll(".play-card__title");
const clipModal = document.getElementById("clip-modal");
const clipVideo = document.getElementById("clip-video");
const clipTexto = document.getElementById("clip-texto");
const clipCerrar = document.getElementById("clip-cerrar");

// formularios (reservas, torneos y contacto)
const formularios = document.querySelectorAll(".form__body");

/* ========== 2. VARIABLES ========== */

const anchoMovil = 900; // mismo punto de corte que el @media del CSS
const scrollCabecera = 20; // píxeles para que la cabecera tenga sombra
const scrollBoton = 400; // píxeles para que aparezca el botón de subir
let imagenActual = 0; // posición de la imagen abierta en el lightbox
let clipActual = 0; // posición de la jugada abierta en el reproductor

/* ========== 3. FUNCIONES ========== */

/* --- menú hamburguesa --- */

function abrirMenu() {
  menuNav.classList.add("site-nav--open");
  menuBoton.classList.add("site-header__burger--open");
  menuBoton.setAttribute("aria-expanded", "true");
  menuBoton.setAttribute("aria-label", "Cerrar menú");
}

function cerrarMenu() {
  menuNav.classList.remove("site-nav--open");
  menuBoton.classList.remove("site-header__burger--open");
  menuBoton.setAttribute("aria-expanded", "false");
  menuBoton.setAttribute("aria-label", "Abrir menú");
}

function alternarMenu() {
  if (menuNav.classList.contains("site-nav--open")) {
    cerrarMenu();
  } else {
    abrirMenu();
  }
}

function ajustarMenu() {
  // si la ventana pasa a ser de escritorio, el menú móvil se cierra
  if (window.innerWidth > anchoMovil) {
    cerrarMenu();
  }
}

/* --- scroll: sombra de la cabecera y botón de volver arriba --- */

function controlarScroll() {
  if (window.scrollY > scrollCabecera) {
    cabecera.classList.add("site-header--scrolled");
  } else {
    cabecera.classList.remove("site-header--scrolled");
  }

  if (window.scrollY > scrollBoton) {
    botonArriba.classList.add("to-top--visible");
  } else {
    botonArriba.classList.remove("to-top--visible");
  }
}

function subirArriba() {
  window.scrollTo(0, 0);
}

/* --- acordeón de preguntas frecuentes --- */

function cerrarTodasLasPreguntas() {
  for (let i = 0; i < faqItems.length; i++) {
    faqItems[i].classList.remove("faq__item--open");
    faqBotones[i].setAttribute("aria-expanded", "false");
  }
}

function alternarPregunta(indice) {
  const estabaAbierta = faqItems[indice].classList.contains("faq__item--open");

  // solo puede haber una pregunta abierta a la vez
  cerrarTodasLasPreguntas();

  if (!estabaAbierta) {
    faqItems[indice].classList.add("faq__item--open");
    faqBotones[indice].setAttribute("aria-expanded", "true");
  }
}

/* --- filtro de torneos --- */

function filtrarTorneos(evento) {
  const botonPulsado = evento.currentTarget;
  const juegoElegido = botonPulsado.getAttribute("data-filter");

  filtroBotones.forEach(function (boton) {
    boton.classList.remove("filter__button--active");
    boton.setAttribute("aria-pressed", "false");
  });
  botonPulsado.classList.add("filter__button--active");
  botonPulsado.setAttribute("aria-pressed", "true");

  torneos.forEach(function (torneo) {
    const juegoTorneo = torneo.getAttribute("data-game");

    if (juegoElegido === "todos" || juegoElegido === juegoTorneo) {
      torneo.classList.remove("tournament--hidden");
    } else {
      torneo.classList.add("tournament--hidden");
    }
  });
}

/* --- lightbox de la galería --- */

function lightboxAbierto() {
  return lightbox !== null && lightbox.classList.contains("lightbox--open");
}

function mostrarImagen(indice) {
  imagenActual = indice;
  lightboxImagen.setAttribute("src", galeriaImagenes[indice].getAttribute("src"));
  lightboxImagen.setAttribute("alt", galeriaImagenes[indice].getAttribute("alt"));
  lightboxTexto.innerText = galeriaTextos[indice].innerText;
}

function abrirLightbox(indice) {
  mostrarImagen(indice);
  lightbox.classList.add("lightbox--open");
  cuerpo.classList.add("no-scroll");
  lightboxCerrar.focus();
}

function cerrarLightbox() {
  lightbox.classList.remove("lightbox--open");
  cuerpo.classList.remove("no-scroll");
  galeriaBotones[imagenActual].focus();
}

function imagenSiguiente() {
  // el % hace que después de la última vuelva a la primera
  mostrarImagen((imagenActual + 1) % galeriaImagenes.length);
}

function imagenAnterior() {
  mostrarImagen((imagenActual - 1 + galeriaImagenes.length) % galeriaImagenes.length);
}

function cerrarSiEsElFondo(evento) {
  if (evento.target === lightbox) {
    cerrarLightbox();
  }
}

/* --- reproductor de jugadas --- */

function clipAbierto() {
  return clipModal !== null && clipModal.classList.contains("lightbox--open");
}

function abrirClip(indice) {
  clipActual = indice;
  clipVideo.setAttribute("poster", clipBotones[indice].getAttribute("data-poster"));
  // el vídeo tiene autoplay, así que empieza solo al cargar el src
  clipVideo.setAttribute("src", clipBotones[indice].getAttribute("data-video"));
  clipTexto.innerText = clipTitulos[indice].innerText;
  clipModal.classList.add("lightbox--open");
  cuerpo.classList.add("no-scroll");
  clipCerrar.focus();
}

function cerrarClip() {
  // se para el vídeo y se quita el src para que no siga sonando
  clipVideo.pause();
  clipVideo.removeAttribute("src");
  clipVideo.load();
  clipModal.classList.remove("lightbox--open");
  cuerpo.classList.remove("no-scroll");
  clipBotones[clipActual].focus();
}

function cerrarClipSiEsElFondo(evento) {
  if (evento.target === clipModal) {
    cerrarClip();
  }
}

/* --- teclado (menú, lightbox y reproductor) --- */

function gestionarTeclado(evento) {
  switch (evento.key) {
    case "Escape":
      cerrarMenu();
      if (lightboxAbierto()) {
        cerrarLightbox();
      }
      if (clipAbierto()) {
        cerrarClip();
      }
      break;
    case "ArrowLeft":
      if (lightboxAbierto()) {
        imagenAnterior();
      }
      break;
    case "ArrowRight":
      if (lightboxAbierto()) {
        imagenSiguiente();
      }
      break;
  }
}

/* --- validación de formularios --- */

function dosDigitos(numero) {
  return numero < 10 ? "0" + numero : String(numero);
}

function obtenerHoy() {
  // fecha de hoy con el formato de los input date: 2026-12-02
  const ahora = new Date();
  return `${ahora.getFullYear()}-${dosDigitos(ahora.getMonth() + 1)}-${dosDigitos(ahora.getDate())}`;
}

// devuelve el texto del error, o "" si el campo está bien
function obtenerError(control) {
  // en las contraseñas no se quitan los espacios
  const valor = control.type === "password" ? control.value : control.value.trim();

  if (control.type === "checkbox") {
    if (control.required && !control.checked) {
      return "Debes aceptar para continuar";
    }
    return "";
  }

  if (control.required && valor === "") {
    return "Este campo es obligatorio";
  }

  // si es opcional y está vacío no hay nada que validar
  if (valor === "") {
    return "";
  }

  if (control.minLength > 0 && valor.length < control.minLength) {
    return `Debe tener al menos ${control.minLength} caracteres`;
  }

  // campos que tienen que ser iguales a otro (repetir contraseña)
  const idOtroCampo = control.getAttribute("data-igual");
  if (idOtroCampo !== null && valor !== document.getElementById(idOtroCampo).value) {
    return "Las contraseñas no coinciden";
  }

  switch (control.type) {
    case "email":
      if (!valor.includes("@") || !valor.includes(".")) {
        return "Escribe un email válido (ejemplo: nombre@correo.com)";
      }
      break;
    case "tel":
      if (valor.split(" ").join("").length < 9) {
        return "El teléfono debe tener al menos 9 números";
      }
      break;
    case "number":
      if (Number(valor) < 1 || Number(valor) > 20) {
        return "Indica entre 1 y 20 jugadores";
      }
      break;
    case "date":
      if (valor < obtenerHoy()) {
        return "La fecha no puede ser anterior a hoy";
      }
      break;
  }

  return "";
}

// sube por el HTML hasta encontrar el contenedor .form__field del campo
function buscarCampo(elemento) {
  let actual = elemento;

  while (actual !== null && !actual.classList.contains("form__field")) {
    actual = actual.parentElement;
  }
  return actual;
}

function mostrarError(campo, control, texto) {
  // el mensaje es siempre el último hijo del campo
  campo.lastElementChild.innerText = texto;

  if (texto === "") {
    control.classList.remove("form__control--error");
    control.setAttribute("aria-invalid", "false");
  } else {
    control.classList.add("form__control--error");
    control.setAttribute("aria-invalid", "true");
  }
}

function validarFormulario(evento) {
  evento.preventDefault();

  const formulario = evento.currentTarget;
  const campos = formulario.getElementsByClassName("form__field");
  const mensajeExito = formulario.lastElementChild;
  let errores = 0;
  let primerControlConError = null;

  for (let i = 0; i < campos.length; i++) {
    const control = campos[i].querySelector("[name]");
    const texto = obtenerError(control);

    mostrarError(campos[i], control, texto);

    if (texto !== "") {
      errores++;
      if (primerControlConError === null) {
        primerControlConError = control;
      }
    }
  }

  if (errores > 0) {
    mensajeExito.classList.remove("form__success--visible");
    primerControlConError.focus();
  } else {
    mensajeExito.innerText = formulario.getAttribute("data-exito");
    mensajeExito.classList.add("form__success--visible");
    formulario.reset();
  }
}

function limpiarError(evento) {
  const campo = buscarCampo(evento.target);

  if (campo !== null) {
    mostrarError(campo, evento.target, "");
  }
  evento.currentTarget.lastElementChild.classList.remove("form__success--visible");
}

/* ========== 4. EVENTOS ========== */

// menú, scroll y teclado (en todas las páginas)
menuBoton.addEventListener("click", alternarMenu);
for (let i = 0; i < menuEnlaces.length; i++) {
  menuEnlaces[i].addEventListener("click", cerrarMenu);
}
window.addEventListener("resize", ajustarMenu);
window.addEventListener("scroll", controlarScroll);
botonArriba.addEventListener("click", subirArriba);
document.addEventListener("keydown", gestionarTeclado);

// acordeón (solo hay preguntas en index)
faqBotones.forEach(function (boton, indice) {
  boton.addEventListener("click", function () {
    alternarPregunta(indice);
  });
});

// filtro (solo hay torneos en torneos)
filtroBotones.forEach(function (boton) {
  boton.addEventListener("click", filtrarTorneos);
});

// lightbox (solo hay galería en comunidad)
if (lightbox !== null) {
  galeriaBotones.forEach(function (boton, indice) {
    boton.addEventListener("click", function () {
      abrirLightbox(indice);
    });
  });
  lightboxCerrar.addEventListener("click", cerrarLightbox);
  lightboxAnterior.addEventListener("click", imagenAnterior);
  lightboxSiguiente.addEventListener("click", imagenSiguiente);
  lightbox.addEventListener("click", cerrarSiEsElFondo);
}

// reproductor de jugadas (solo hay tarjetas en comunidad)
if (clipModal !== null) {
  clipBotones.forEach(function (boton, indice) {
    boton.addEventListener("click", function () {
      abrirClip(indice);
    });
  });
  clipCerrar.addEventListener("click", cerrarClip);
  clipModal.addEventListener("click", cerrarClipSiEsElFondo);
}

// formularios
formularios.forEach(function (formulario) {
  formulario.addEventListener("submit", validarFormulario);
  formulario.addEventListener("input", limpiarError);
  formulario.addEventListener("change", limpiarError);
});

// por si la página se recarga con el scroll a mitad
controlarScroll();
