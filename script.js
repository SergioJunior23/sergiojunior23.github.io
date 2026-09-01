const carta = document.getElementById("carta");
const inicio = document.getElementById("inicio");
const cumpleanos = document.getElementById("cumpleanos");

const pantallaFotos = document.getElementById("pantallaFotos");
const pantallaFinal = document.getElementById("pantallaFinal");

const botonFotos = document.getElementById("botonFotos");
const botonFinal = document.getElementById("botonFinal");

const musica = document.getElementById("musica");
const musica2 = document.getElementById("musica2");


// =========================================
// PANTALLA 1 → PANTALLA 2
// =========================================

carta.addEventListener("click", function () {

    // Comenzar música 1
    musica.currentTime = 0;

    musica.play().catch(function () {
        console.log("No se pudo reproducir la primera música.");
    });

    // Ocultar carta
    inicio.style.opacity = "0";

    setTimeout(function () {

        inicio.style.display = "none";
        cumpleanos.style.display = "flex";

    }, 1000);

});


// =========================================
// PANTALLA 2 → PANTALLA 3
// =========================================

botonFotos.addEventListener("click", function () {

    cumpleanos.style.display = "none";

    pantallaFotos.style.display = "flex";

});


// =========================================
// PANTALLA 3 → PANTALLA FINAL
// =========================================

botonFinal.addEventListener("click", function () {

    // -------------------------------------
    // DETENER COMPLETAMENTE LA MÚSICA 1
    // -------------------------------------

    musica.pause();
    musica.currentTime = 0;

    // Evitar que vuelva a reproducirse
    musica.removeAttribute("autoplay");


    // -------------------------------------
    // CAMBIAR DE PANTALLA
    // -------------------------------------

    pantallaFotos.style.display = "none";

    pantallaFinal.style.display = "flex";


    // -------------------------------------
    // COMENZAR MÚSICA 2
    // -------------------------------------

    musica2.currentTime = 0;

    musica2.play().catch(function () {
        console.log("No se pudo reproducir la segunda música.");
    });

});