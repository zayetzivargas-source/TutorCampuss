// Inicializa tutores base si no existen aún en localStorage
function inicializarDatosBase() {
    if (!localStorage.getItem("tutoresPerfil")) {
        const tutoresIniciales = [
            {
                correo: "ana.mat@tutorias.com",
                nombre: "Ana Morales",
                materia: "Cálculo",
                descripcion: "Apoyo en derivadas, integrales y resolución de ejercicios paso a paso.",
                foto: "https://via.placeholder.com/150/f8bbd0/333333?text=Ana"
            },
            {
                correo: "luis.prog@tutorias.com",
                nombre: "Luis Herrera",
                materia: "Programación",
                descripcion: "Lógica de programación, estructuras de datos, Java y desarrollo web.",
                foto: "https://via.placeholder.com/150/e1bee7/333333?text=Luis"
            },
            {
                correo: "sofia.bd@tutorias.com",
                nombre: "Sofía Navarro",
                materia: "Bases de Datos",
                descripcion: "Diseño entidad-relación, normalización y consultas SQL.",
                foto: "https://via.placeholder.com/150/fce4ec/333333?text=Sofia"
            }
        ];
        localStorage.setItem("tutoresPerfil", JSON.stringify(tutoresIniciales));
    }

    if (!localStorage.getItem("sesionesTutorias")) {
        localStorage.setItem("sesionesTutorias", JSON.stringify([]));
    }
}

function obtenerCuentas() {
    return JSON.parse(sessionStorage.getItem("cuentas")) || [];
}

function guardarCuentas(cuentas) {
    sessionStorage.setItem("cuentas", JSON.stringify(cuentas));
}

function obtenerUsuarioActual() {
    return JSON.parse(sessionStorage.getItem("usuarioActual")) || null;
}

function cerrarSesion() {
    sessionStorage.removeItem("usuarioActual");
    window.location.href = "index.html";
}

inicializarDatosBase();