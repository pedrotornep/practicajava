function upDate(previewPic) {

    console.log("Ratón sobre la imagen");
    console.log("Texto alternativo:", previewPic.alt);
    console.log("Dirección:", previewPic.src);

    let imagen = document.getElementById("image");

    imagen.style.backgroundImage = "url('" + previewPic.src + "')";
    imagen.textContent = previewPic.alt;
}

function unDo() {

    let imagen = document.getElementById("image");

    imagen.style.backgroundImage = "url('')";
    imagen.textContent = "Hover over an image below to display here.";
}