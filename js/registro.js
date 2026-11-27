// Lógica de registro.html
// Requiere js/tutorcampus.js cargado antes

let rol = "Estudiante";
const btnEstudiante = document.getElementById("btnEstudiante");
const btnTutor = document.getElementById("btnTutor");
const regMsg = document.getElementById("regMsg");

function seleccionarRol(nuevoRol) {
  rol = nuevoRol;
  btnEstudiante.classList.toggle("is-selected", rol === "Estudiante");
  btnTutor.classList.toggle("is-selected", rol === "Tutor");
  btnEstudiante.setAttribute("aria-pressed", rol === "Estudiante");
  btnTutor.setAttribute("aria-pressed", rol === "Tutor");
}

btnEstudiante.addEventListener("click", () => seleccionarRol("Estudiante"));
btnTutor.addEventListener("click", () => seleccionarRol("Tutor"));

document.getElementById("registroForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const nombre = document.getElementById("fullname").value.trim();
  const email = document.getElementById("email").value.trim().toLowerCase();
  const password = document.getElementById("password").value;
  const confirmPassword = document.getElementById("confirm-password").value;

  if (!nombre) {
    regMsg.textContent = "Escribe tu nombre.";
    return;
  }

  if (password.length < 8) {
    regMsg.textContent = "La contraseña debe tener mínimo 8 caracteres.";
    return;
  }

  if (password !== confirmPassword) {
    regMsg.textContent = "Las contraseñas no coinciden.";
    return;
  }

  const cuentas = getCuentas();
  if (cuentas.some(c => c.email.toLowerCase() === email)) {
    regMsg.textContent = "Ese correo ya está registrado.";
    return;
  }

  const nuevaCuenta = { nombre, email, password, rol };
  cuentas.push(nuevaCuenta);
  saveCuentas(cuentas);
  setUsuarioActual(nuevaCuenta);

  window.location.href = paginaInicio(nuevaCuenta);
});
