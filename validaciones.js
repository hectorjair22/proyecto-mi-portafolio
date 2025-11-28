let mensajeEditando = null; // Variable para almacenar el mensaje en edición

document.getElementById("form-contacto").addEventListener("submit", async (event) => {
    event.preventDefault();

    const nombre = document.getElementById("nombre").value;
    const email = document.getElementById("email").value;
    const mensaje = document.getElementById("mensaje").value;

    if (!nombre || !email || !mensaje) {
        alert("Por favor completa todos los campos.");
        return;
    }

    try {
        let response;
        if (mensajeEditando) {
            // Si estamos editando, actualizamos el mensaje
            response = await fetch(`http://localhost:5000/contacto/${mensajeEditando}`, {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ nombre, email, mensaje }),
            });

            mensajeEditando = null; // Reiniciar la variable
            document.getElementById("btn-enviar").innerText = "Enviar";
        } else {
            // Si no, creamos un nuevo mensaje
            response = await fetch("http://localhost:5000/contacto", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ nombre, email, mensaje }),
            });
        }

        const result = await response.json();

        if (response.ok) {
            document.getElementById("mensaje-exito").style.display = "block";
            document.getElementById("form-contacto").reset();
            cargarMensajes(); // Recargar la tabla
        } else {
            alert(result.error);
        }
    } catch (error) {
        console.error("Error al enviar/editar el mensaje:", error);
    }
});

async function cargarMensajes() {
    try {
        const response = await fetch("http://localhost:5000/contacto");
        const mensajes = await response.json();

        const tabla = document.getElementById("tabla-mensajes");
        tabla.innerHTML = "";
        mensajes.forEach(m => {
            tabla.innerHTML += `
                <tr>
                    <td>${m.nombre}</td>
                    <td>${m.email}</td>
                    <td>${m.mensaje}</td>
                    <td>
                        <button onclick="editarMensaje(${m.id}, '${m.nombre}', '${m.email}', '${m.mensaje}')">Editar</button>
                        <button onclick="eliminarMensaje(${m.id})">Eliminar</button>
                    </td>
                </tr>
            `;
        });
    } catch (error) {
        console.error("Error al cargar los mensajes:", error);
    }
}

async function eliminarMensaje(id) {
    if (!confirm("¿Seguro que quieres eliminar este mensaje?")) return;

    try {
        const response = await fetch(`http://localhost:5000/contacto/${id}`, { method: "DELETE" });

        if (response.ok) {
            alert("Mensaje eliminado con éxito.");
            cargarMensajes();
        } else {
            alert("Error al eliminar el mensaje.");
        }
    } catch (error) {
        console.error("Error al eliminar el mensaje:", error);
    }
}

function editarMensaje(id, nombre, email, mensaje) {
    document.getElementById("nombre").value = nombre;
    document.getElementById("email").value = email;
    document.getElementById("mensaje").value = mensaje;

    mensajeEditando = id;
    document.getElementById("btn-enviar").innerText = "Actualizar";
}

// Cargar mensajes cuando se abre la página
document.addEventListener("DOMContentLoaded", cargarMensajes);

// swiper para el testimonio
var swiper = new Swiper(".mySwiper", {
    loop: true,
    autoplay: {
        delay: 3000,
        disableOnInteraction: false,
    },
    navigation: {
        nextEl: ".swiper-button-next",
        prevEl: ".swiper-button-prev",
    },
    pagination: {
        el: ".swiper-pagination",
        clickable: true,
    },
    slidesPerView: 2, /* Muestra solo un testimonio a la vez */
    spaceBetween: 20, /* Espacio entre los testimonios */
});

