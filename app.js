const proyectos = [
    {
        id: "envios",
        titulo: "Envios",
        categoria: "Movil",
        imagen: "assets/images/Envios.png",
        descripcion: "Aplicación móvil desarrollada con Flutter como práctica para experimentar con el consumo de APIs. Permite configurar las características de un paquete y realizar cotizaciones de envío mediante un servicio externo.",
        etiquetas: ["Flutter", "Dart", "API REST"]
    },
    {
        id: "jardines",
        titulo: "PaginaJardines",
        categoria: "Web",
        imagen: "assets/images/PaginaJardines.png",
        descripcion: "Sitio web institucional desarrollado para promocionar un establecimiento que ofrece servicios médicos especializados. Presenta información sobre sus servicios, especialistas e instalaciones.",
        etiquetas: ["Angular", "TypeScript", "Bootstrap"]
    },
    {
        id: "pokeapi",
        titulo: "PokeAPI",
        categoria: "Web",
        imagen: "assets/images/PokeAPI.png",
        descripcion: "Proyecto web desarrollado para poner en práctica el consumo de APIs mediante JavaScript. Permite consultar y mostrar información de Pokémon utilizando PokeAPI.",
        etiquetas: ["HTML", "CSS", "JavaScript"]
    },
    {
        id: "pychat",
        titulo: "PyChat",
        categoria: "Backend",
        imagen: "assets/images/PyChat.png",
        descripcion: "Aplicación de chat similar a Discord o WhatsApp, desarrollada en Python mediante una arquitectura cliente-servidor. Permite conectar diferentes computadoras, consultar usuarios conectados y conservar un historial de mensajes.",
        etiquetas: ["Python", "Sockets", "Cliente-Servidor"]
    },
    {
        id: "sop ortec",
        titulo: "SoporTec",
        categoria: "Web",
        imagen: "assets/images/SoporTec.jpeg",
        descripcion: "Sistema web diseñado para registrar y administrar servicios de reparación de equipos de cómputo. Permite controlar solicitudes, reparaciones realizadas e historial de mantenimiento.",
        etiquetas: ["HTML", "PHP", "MySQL"]
    }
];

const contenedor = document.getElementById("proyectos");
const plantilla = document.getElementById("plantilla-proyectos").content;

// Crear tarjetas
proyectos.forEach(proyecto => {

    const clon = plantilla.cloneNode(true);

    clon.querySelector(".tarjeta").id = proyecto.id;
    clon.querySelector(".tarjeta").classList.add(proyecto.categoria);

    clon.querySelector(".img").src = proyecto.imagen;
    clon.querySelector(".img").alt = proyecto.titulo;

    clon.querySelector(".titulo").textContent = proyecto.titulo;
    clon.querySelector(".categoria").textContent = proyecto.categoria;
    clon.querySelector(".desc").textContent = proyecto.descripcion;

    clon.querySelector(".chip1").textContent = proyecto.etiquetas[0];
    clon.querySelector(".chip2").textContent = proyecto.etiquetas[1];
    clon.querySelector(".chip3").textContent = proyecto.etiquetas[2];

    contenedor.appendChild(clon);
});

// Filtros
let categoriaActiva = "Todos";

function filtrarCat(categoria) {

    categoriaActiva = categoria;

    const tarjetas = document.querySelectorAll(".tarjeta");

    tarjetas.forEach(tarjeta => {

        const coincide = categoriaActiva === "Todos" ||
            tarjeta.classList.contains(categoriaActiva);

        if (coincide) {
            tarjeta.style.display = "grid";

            tarjeta.classList.remove("animar");
            void tarjeta.offsetWidth;
            tarjeta.classList.add("animar");

        } else {
            tarjeta.style.display = "none";
        }

    });
}



const botonOscuro = document.querySelector(".mod-osc");

botonOscuro.addEventListener("click", () => {

    document.body.classList.toggle("modo-oscuro");

    const activo = document.body.classList.contains("modo-oscuro");

    botonOscuro.querySelector("span").textContent =
        activo ? "claro" : "oscuro";

    botonOscuro.querySelector("i").className =
        activo ? "fa-solid fa-sun" : "fa-solid fa-cloud-moon";

});
