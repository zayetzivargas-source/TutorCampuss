/* ==========================================================
   TutorCampus - lógica compartida por todas las páginas
   ========================================================== */

const MATERIAS = [
  "Ingles",
  "Ética profesional",
  "Aplicaciones web",
  "Desarrollo de aplicaciones móviles",
  "Cálculo de varias variables",
  "Análisis y diseño de software",
  "Estructura de datos"
];

const TUTORES_BASE = [
  {
    correo: "jperez@tutorcampus.edu",
    nombre: "J. Pérez",
    materia: "Aplicaciones web",
    calificacion: "4.9 ★",
    descripcion: "Apoyo en HTML, CSS, JavaScript y desarrollo web paso a paso.",
    foto: "../img/tutor.png"
  },
  {
    correo: "mlopez@tutorcampus.edu",
    nombre: "M. López",
    materia: "Cálculo de varias variables",
    calificacion: "4.8 ★",
    descripcion: "Derivadas parciales, gradientes, integrales múltiples y ejercicios guiados.",
    foto: "../img/tutor.png"
  },
  {
    correo: "rgarcia@tutorcampus.edu",
    nombre: "R. García",
    materia: "Estructura de datos",
    calificacion: "4.9 ★",
    descripcion: "Listas, colas, árboles, recursividad y lógica de programación.",
    foto: "../img/tutor.png"
  },
  {
    correo: "cmendoza@tutorcampus.edu",
    nombre: "C. Mendoza",
    materia: "Análisis y diseño de software",
    calificacion: "4.7 ★",
    descripcion: "Diagramas UML, requisitos, arquitectura y buenas prácticas de diseño.",
    foto: "../img/tutor.png"
  }
];

// Cuenta de administrador (se crea sola la primera vez que se abre el sitio)
const ADMIN_CUENTA = {
  nombre: "Admin",
  email: "admin@utl.com",
  password: "12345678",
  rol: "Admin"
};

/* ---------- Utilidades ---------- */

function getBasePath() {
  return window.location.pathname.includes("/html/") ? "../" : "";
}

// Lee JSON del storage sin romper la página si el dato está dañado
function leerJSON(storage, clave, porDefecto) {
  try {
    const valor = JSON.parse(storage.getItem(clave));
    return valor ?? porDefecto;
  } catch {
    return porDefecto;
  }
}

// Evita que texto escrito por usuarios se interprete como HTML
function escapeHTML(texto) {
  return String(texto ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

// "2026-11-26" -> "26/11/2026"
function formatearFecha(fechaISO) {
  if (!fechaISO || !fechaISO.includes("-")) return fechaISO || "";
  const [a, m, d] = fechaISO.split("-");
  return `${d}/${m}/${a}`;
}

function hoyISO() {
  const hoy = new Date();
  hoy.setMinutes(hoy.getMinutes() - hoy.getTimezoneOffset());
  return hoy.toISOString().slice(0, 10);
}

function ordenarSesiones(sesiones) {
  return [...sesiones].sort((a, b) =>
    `${a.fecha} ${a.horario}`.localeCompare(`${b.fecha} ${b.horario}`)
  );
}

/* ---------- Almacenamiento ---------- */

function initStorage() {
  if (!localStorage.getItem("tc_tutores")) {
    localStorage.setItem("tc_tutores", JSON.stringify(TUTORES_BASE));
  }
  if (!localStorage.getItem("tc_sesiones")) {
    localStorage.setItem("tc_sesiones", JSON.stringify([]));
  }

  // Las cuentas ahora viven en localStorage para que no se pierdan al cerrar la pestaña.
  // Si había cuentas de la versión anterior (sessionStorage), se pasan aquí.
  const cuentas = leerJSON(localStorage, "tc_cuentas", []);
  const cuentasViejas = leerJSON(sessionStorage, "tc_cuentas", []);
  cuentasViejas.forEach(c => {
    if (!cuentas.some(x => x.email === c.email)) cuentas.push(c);
  });
  // La cuenta de administrador siempre existe
  if (!cuentas.some(c => c.email === ADMIN_CUENTA.email)) {
    cuentas.unshift({ ...ADMIN_CUENTA });
  }

  localStorage.setItem("tc_cuentas", JSON.stringify(cuentas));
  sessionStorage.removeItem("tc_cuentas");
}

function esAdmin(cuenta) {
  return !!cuenta && cuenta.rol === "Admin";
}

// Elimina una cuenta y todo lo que dependa de ella (perfil de tutor y sesiones)
function eliminarCuenta(email) {
  if (email === ADMIN_CUENTA.email) return false;
  saveCuentas(getCuentas().filter(c => c.email !== email));
  saveTutores(getTutores().filter(t => t.correo !== email));
  saveSesiones(getSesiones().filter(s => s.alumnoCorreo !== email && s.tutorCorreo !== email));
  return true;
}

function getCuentas() {
  return leerJSON(localStorage, "tc_cuentas", []);
}

function saveCuentas(cuentas) {
  localStorage.setItem("tc_cuentas", JSON.stringify(cuentas));
}

// El usuario con sesión iniciada queda en sessionStorage:
// al cerrar la pestaña se cierra la sesión, pero la cuenta sigue existiendo.
function getUsuarioActual() {
  return leerJSON(sessionStorage, "tc_usuario", null);
}

function setUsuarioActual(usuario) {
  sessionStorage.setItem("tc_usuario", JSON.stringify(usuario));
}

function getTutores() {
  return leerJSON(localStorage, "tc_tutores", []);
}

function saveTutores(tutores) {
  localStorage.setItem("tc_tutores", JSON.stringify(tutores));
}

function getSesiones() {
  return leerJSON(localStorage, "tc_sesiones", []);
}

function saveSesiones(sesiones) {
  localStorage.setItem("tc_sesiones", JSON.stringify(sesiones));
}

/* ---------- Sesión y navegación ---------- */

function paginaInicio(usuario) {
  if (esAdmin(usuario)) return "admin.html";
  return usuario && usuario.rol === "Tutor" ? "panelTutor.html" : "logeado_pantalla.html";
}

// Protege una página: si no hay sesión, manda al login;
// si el rol no corresponde, manda a la pantalla de inicio de su rol.
// Devuelve el usuario o null (en cuyo caso la página no debe seguir).
function requireAuth(rolPermitido) {
  const usuario = getUsuarioActual();
  // Si no hay sesión, o el admin eliminó esta cuenta, se regresa al login
  if (!usuario || !getCuentas().some(c => c.email === usuario.email)) {
    sessionStorage.removeItem("tc_usuario");
    window.location.replace(getBasePath() + "index.html");
    return null;
  }
  if (rolPermitido && usuario.rol !== rolPermitido) {
    window.location.replace(paginaInicio(usuario));
    return null;
  }
  return usuario;
}

function cerrarSesion() {
  sessionStorage.removeItem("tc_usuario");
  window.location.replace(getBasePath() + "index.html");
}

// Conecta los botones de la barra superior:
//  - .js-logout  -> cierra sesión
//  - .js-back    -> regresa a la página anterior del sitio; si no hay, usa su href
function initNavegacion() {
  document.querySelectorAll(".js-logout").forEach(btn => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      cerrarSesion();
    });
  });

  document.querySelectorAll(".js-back").forEach(link => {
    link.addEventListener("click", (e) => {
      let vieneDelSitio = false;
      try {
        const anterior = new URL(document.referrer);
        vieneDelSitio = anterior.origin === location.origin &&
                        anterior.pathname !== location.pathname &&
                        !anterior.pathname.endsWith("index.html") &&
                        !anterior.pathname.endsWith("registro.html");
      } catch { /* sin referrer */ }

      if (vieneDelSitio && history.length > 1) {
        e.preventDefault();
        history.back();
      }
    });
  });
}

// Llena un <select> con la lista de materias
function llenarSelectMaterias(select, { incluirTodas = false, extra = [] } = {}) {
  const opciones = [...MATERIAS];
  extra.forEach(m => { if (m && !opciones.includes(m)) opciones.push(m); });

  select.innerHTML =
    `<option value="" selected disabled>Seleccione una materia</option>` +
    (incluirTodas ? `<option value="TODAS">Todas las materias</option>` : "") +
    opciones.map(m => `<option value="${escapeHTML(m)}">${escapeHTML(m)}</option>`).join("");
}

initStorage();
document.addEventListener("DOMContentLoaded", initNavegacion);
