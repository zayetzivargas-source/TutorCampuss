// Lógica de index.html
// Requiere js/tutorcampus.js cargado antes

// Si ya hay sesión iniciada, no tiene caso mostrar el login
const yaLogeado = getUsuarioActual();
if (yaLogeado) {
  window.location.replace("html/" + paginaInicio(yaLogeado));
}

const msgEl = document.getElementById("loginMsg");

document.getElementById("loginForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const email = document.getElementById("email").value.trim().toLowerCase();
  const password = document.getElementById("password").value;

  const cuenta = getCuentas().find(
    c => c.email.toLowerCase() === email && c.password === password
  );

  if (!cuenta) {
    msgEl.textContent = "Correo o contraseña incorrectos.";
    return;
  }

  setUsuarioActual(cuenta);
  window.location.href = "html/" + paginaInicio(cuenta);
});
