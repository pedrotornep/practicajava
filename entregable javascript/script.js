
"use strict";

// Mensaje que aparece inicialmente
const mensajeOriginal = "Pasa el ratón o selecciona una imagen para mostrarla aquí.";


// Función para mostrar la imagen seleccionada
function upDate(previewPic) {

    console.log("Evento detectado");
    console.log("Texto:", previewPic.alt);
    console.log("Imagen:", previewPic.src);

    let imagen = document.getElementById("image");

    imagen.textContent = previewPic.alt;

    imagen.style.backgroundImage = "url('" + previewPic.src + "')";
}


// Función para restaurar la imagen original
function unDo() {

    let imagen = document.getElementById("image");

    imagen.style.backgroundImage = "url('')";

    imagen.textContent = mensajeOriginal;
}


// Función para agregar tabindex a las imágenes
function addTabIndex() {

    console.log("Página cargada correctamente");

    let imagenes = document.querySelectorAll(".preview");

    for (let i = 0; i < imagenes.length; i++) {

        imagenes[i].setAttribute("tabindex", "0");

    }
}


// Seleccionar todas las imágenes
let imagenes = document.querySelectorAll(".preview");


// Agregar eventos a cada imagen
imagenes.forEach(function(imagen) {

    imagen.addEventListener("mouseover", function() {
        upDate(imagen);
    });

    imagen.addEventListener("mouseleave", unDo);

    imagen.addEventListener("focus", function() {
        upDate(imagen);
    });

    imagen.addEventListener("blur", unDo);

});


// Ejecutar cuando cargue la página
window.addEventListener("load", addTabIndex);
