const formReserva = document.getElementById("formReserva");
const contenedorMensaje = document.getElementById("confirmacionReserva");

if (formReserva && contenedorMensaje) {
    formReserva.addEventListener("submit", async function (evento) {
        evento.preventDefault();

        const nombre = document.getElementById("nombre").value.trim();
        const telefono = document.getElementById("telefono").value.trim();
        const fecha = document.getElementById("fecha").value;
        const horario = document.getElementById("horario").value;
        const personas = document.getElementById("personas").value;
        const comentarios = document.getElementById("comentarios").value.trim();

        if (!nombre || !telefono || !fecha || !personas) {
            contenedorMensaje.innerHTML = `
                <div class="alert border-danger text-white shadow-sm" style="background-color: #2B1414;" role="alert">
                    <strong class="text-warning">Campos incompletos:</strong> Por favor llena <strong>Nombre completo</strong>, <strong>Teléfono o WhatsApp</strong>, <strong>Fecha</strong> y <strong>Número de personas</strong> para confirmar tu mesa.
                </div>
            `;
            return;
        }

        const datosFormulario = new FormData(formReserva);

        try {
            const respuesta = await fetch(formReserva.action, {
                method: "POST",
                body: datosFormulario,
                headers: {
                    "Accept": "application/json"
                }
            });

            if (respuesta.ok) {
                const notaExtra = comentarios
                    ? `<p class="mb-0 text-white"><strong class="text-warning">Comentarios:</strong> ${comentarios}</p>`
                    : "";

                contenedorMensaje.innerHTML = `
                    <div class="p-3 rounded-3 shadow-sm" style="background-color: #242424; border: 1px solid #F5A623; color: #FFFFFF;" role="alert">
                        <h5 class="fw-bold mb-2" style="color: #F5A623;">¡Solicitud de reservación registrada!</h5>
                        <p class="mb-2 text-white">Gracias, <strong style="color: #F5A623;">${nombre}</strong>. Tu mesa en <strong style="color: #F5A623;">Lúpulo &amp; Malta Taproom</strong> quedó solicitada con estos datos:</p>
                        <ul class="mb-2 text-white">
                            <li><strong style="color: #F5A623;">Fecha:</strong> ${fecha}</li>
                            <li><strong style="color: #F5A623;">Horario:</strong> ${horario} (tolerancia de 15 minutos)</li>
                            <li><strong style="color: #F5A623;">Personas:</strong> ${personas}</li>
                            <li><strong style="color: #F5A623;">WhatsApp de contacto:</strong> ${telefono}</li>
                        </ul>
                        ${notaExtra}
                    </div>
                `;
                formReserva.reset();
            } else {
                contenedorMensaje.innerHTML = `
                    <div class="alert border-danger text-white shadow-sm" style="background-color: #2B1414;" role="alert">
                        <strong class="text-warning">Error al enviar:</strong> No se pudo conectar con Formspree. Intenta de nuevo.
                    </div>
                `;
            }
        } catch (error) {
            contenedorMensaje.innerHTML = `
                <div class="alert border-danger text-white shadow-sm" style="background-color: #2B1414;" role="alert">
                    <strong class="text-warning">Error de red:</strong> Verifica tu conexión a internet e intenta nuevamente.
                </div>
            `;
        }
    });
}