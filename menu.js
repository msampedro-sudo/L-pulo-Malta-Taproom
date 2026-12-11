const botonesDetalle = document.querySelectorAll(".btn-detalle");

botonesDetalle.forEach(function (boton) {
    boton.addEventListener("click", function () {
        const idDetalle = boton.getAttribute("data-target");
        const panelDetalle = document.getElementById(idDetalle);

        if (!panelDetalle) {
            return;
        }

        if (panelDetalle.style.display === "none") {
            panelDetalle.style.display = "block";
            boton.textContent = "Ocultar detalles";
        } else {
            panelDetalle.style.display = "none";
            boton.textContent = "Ver detalles";
        }
    });
});