// Lógica de admin.html
// Requiere js/tutorcampus.js cargado antes

(function () {
  const usuario = requireAuth("Admin");
  if (!usuario) return;

  const lista = document.getElementById("listaUsuarios");
  const inputBuscar = document.getElementById("buscarUsuario");
  const filtroRol = document.getElementById("filtroRol");
  const msg = document.getElementById("adminMsg");

  function renderStats(cuentas) {
    const contar = rol => cuentas.filter(c => c.rol === rol).length;
    document.getElementById("adminStats").innerHTML = `
      <div class="stat"><span class="stat-num">${cuentas.length}</span><span class="stat-label">Usuarios</span></div>
      <div class="stat"><span class="stat-num">${contar("Estudiante")}</span><span class="stat-label">Estudiantes</span></div>
      <div class="stat"><span class="stat-num">${contar("Tutor")}</span><span class="stat-label">Tutores</span></div>
      <div class="stat"><span class="stat-num">${getSesiones().length}</span><span class="stat-label">Sesiones</span></div>
    `;
  }

  function render() {
    const cuentas = getCuentas();
    renderStats(cuentas);

    const texto = inputBuscar.value.trim().toLowerCase();
    const rol = filtroRol.value;
    const sesiones = getSesiones();

    const filtradas = cuentas.filter(c =>
      (!rol || c.rol === rol) &&
      (!texto || c.nombre.toLowerCase().includes(texto) || c.email.toLowerCase().includes(texto))
    );

    if (filtradas.length === 0) {
      lista.innerHTML = `<div class="info-card">No hay usuarios que coincidan.</div>`;
      return;
    }

    lista.innerHTML = filtradas.map(c => {
      const numSesiones = sesiones.filter(s => s.alumnoCorreo === c.email || s.tutorCorreo === c.email).length;
      const protegida = c.email === ADMIN_CUENTA.email;
      return `
        <article class="info-card user-card">
          <div class="user-head">
            <strong class="user-name">${escapeHTML(c.nombre)}</strong>
            <span class="badge badge-${escapeHTML(c.rol).toLowerCase()}">${escapeHTML(c.rol)}</span>
          </div>
          <dl class="user-data">
            <dt>Correo</dt><dd>${escapeHTML(c.email)}</dd>
            <dt>Contraseña</dt><dd><code>${escapeHTML(c.password)}</code></dd>
            <dt>Sesiones</dt><dd>${numSesiones}</dd>
          </dl>
          ${protegida
            ? `<p class="user-note">Cuenta principal: no se puede eliminar.</p>`
            : `<button type="button" class="btn btn-eliminar" data-email="${escapeHTML(c.email)}">Eliminar usuario</button>`}
        </article>
      `;
    }).join("");
  }

  lista.addEventListener("click", (e) => {
    const btn = e.target.closest(".btn-eliminar");
    if (!btn) return;
    const email = btn.dataset.email;
    const cuenta = getCuentas().find(c => c.email === email);
    if (!cuenta) return;

    const aviso = `¿Eliminar a ${cuenta.nombre} (${cuenta.email})?\n\n` +
      `También se borrarán sus sesiones` + (cuenta.rol === "Tutor" ? " y su perfil de tutor." : ".");
    if (!confirm(aviso)) return;

    eliminarCuenta(email);
    msg.textContent = `Se eliminó a ${cuenta.nombre}.`;
    render();
  });

  inputBuscar.addEventListener("input", render);
  filtroRol.addEventListener("change", render);

  render();
})();
