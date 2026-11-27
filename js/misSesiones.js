// Lógica de misSesiones.html
// Requiere js/tutorcampus.js cargado antes

(function () {
  const usuario = requireAuth("Estudiante");
  if (!usuario) return;

  let pestanaActiva = "proximas";
  const listEl = document.getElementById("sessionsList");
  const tabProximas = document.getElementById("tabProximas");
  const tabHistorial = document.getElementById("tabHistorial");

  function actualizarSesion(id, cambio) {
    let sesiones = getSesiones();
    sesiones = cambio === "cancelar"
      ? sesiones.filter(s => s.id !== id)
      : sesiones.map(s => (s.id === id ? { ...s, estado: "Listo" } : s));
    saveSesiones(sesiones);
    renderLista();
  }

  function renderLista() {
    const mias = getSesiones().filter(s => s.alumnoCorreo === usuario.email);
    let filtradas = pestanaActiva === "proximas"
      ? mias.filter(s => s.estado !== "Listo")
      : mias.filter(s => s.estado === "Listo");
    filtradas = ordenarSesiones(filtradas);
    if (pestanaActiva === "historial") filtradas.reverse();

    if (filtradas.length === 0) {
      listEl.innerHTML = `<div class="session-item">${
        pestanaActiva === "proximas"
          ? "No tienes sesiones próximas."
          : "Aún no hay sesiones en el historial."
      }</div>`;
      return;
    }

    listEl.innerHTML = filtradas.map(s => `
      <div class="session-item" style="color:#333;">
        <strong>${escapeHTML(s.materia)}</strong> — ${escapeHTML(s.tutorNombre)}<br>
        <span>${escapeHTML(formatearFecha(s.fecha))} a las ${escapeHTML(s.horario)} (${escapeHTML(s.estado)})</span>
        ${pestanaActiva === "proximas"
          ? `<div class="session-actions">
               <button type="button" class="btn btn-primary" data-accion="listo" data-id="${escapeHTML(s.id)}">Listo</button>
               <button type="button" class="btn btn-cancelar" data-accion="cancelar" data-id="${escapeHTML(s.id)}">Cancelar</button>
             </div>`
          : ""
        }
      </div>
    `).join("");
  }

  // Un solo listener para todos los botones de la lista
  listEl.addEventListener("click", (e) => {
    const btn = e.target.closest("button[data-accion]");
    if (!btn) return;
    if (btn.dataset.accion === "cancelar" && !confirm("¿Cancelar esta sesión?")) return;
    actualizarSesion(btn.dataset.id, btn.dataset.accion);
  });

  function cambiarPestana(nueva) {
    pestanaActiva = nueva;
    tabProximas.classList.toggle("is-active", nueva === "proximas");
    tabHistorial.classList.toggle("is-active", nueva === "historial");
    tabProximas.setAttribute("aria-selected", nueva === "proximas");
    tabHistorial.setAttribute("aria-selected", nueva === "historial");
    renderLista();
  }

  tabProximas.addEventListener("click", () => cambiarPestana("proximas"));
  tabHistorial.addEventListener("click", () => cambiarPestana("historial"));

  renderLista();
})();
