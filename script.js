const imagen = document.getElementById("imagen");
const panel = document.getElementById("panel");
const cerrar = document.getElementById("cerrar");

// Abrir panel con clase show (fade-in)
imagen.addEventListener("click", () => {
    panel.classList.add("show");
});

// Cerrar panel
cerrar.addEventListener("click", () => {
    panel.classList.remove("show");
});
