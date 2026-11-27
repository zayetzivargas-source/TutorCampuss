// Lógica de logeado_pantalla.html
// Requiere js/tutorcampus.js cargado antes

(function () {
  const usuario = requireAuth("Estudiante");
  if (!usuario) return;

  document.getElementById("userGreeting").textContent = `Hola, ${usuario.nombre}`;

  const proximas = ordenarSesiones(
    getSesiones().filter(s => s.alumnoCorreo === usuario.email && s.estado !== "Listo")
  );

  if (proximas.length > 0) {
    const s = proximas[0];
    const extra = proximas.length > 1 ? ` <small>(+${proximas.length - 1} más)</small>` : "";
    document.getElementById("proximaSesionTexto").innerHTML =
      `<strong>${escapeHTML(s.materia)}</strong> — ${escapeHTML(formatearFecha(s.fecha))} a las ${escapeHTML(s.horario)} con ${escapeHTML(s.tutorNombre)}${extra}`;
  }

  const tutores = getTutores().slice(0, 2);
  document.getElementById("recomendadosGrid").innerHTML = tutores.map(t => `
    <a href="perfilTutor.html?correo=${encodeURIComponent(t.correo)}" class="btn-link">
      <article class="info-card tutor-card">
        <h4 class="tutor-name">${escapeHTML(t.nombre)}</h4>
        <p class="tutor-subject">${escapeHTML(t.materia)}</p>
        <p class="tutor-rating">${escapeHTML(t.calificacion || "5.0 ★")}</p>
        <p class="tutor-subject">${escapeHTML(t.descripcion)}</p>
      </article>
    </a>
  `).join("");
})();
