// Lógica de buscarTutor.html
// Requiere js/tutorcampus.js cargado antes

(function () {
  if (!requireAuth("Estudiante")) return;

  const selectMateria = document.getElementById("selectMateria");
  const contenedor = document.getElementById("resultadosTutores");
  const tutores = getTutores();

  // Incluye materias que algún tutor tenga aunque no estén en la lista base
  llenarSelectMaterias(selectMateria, {
    incluirTodas: true,
    extra: tutores.map(t => t.materia)
  });
  selectMateria.value = "TODAS";

  function renderTutores(materiaFiltro) {
    const filtrados = materiaFiltro === "TODAS" || !materiaFiltro
      ? tutores
      : tutores.filter(t => (t.materia || "").toLowerCase() === materiaFiltro.toLowerCase());

    if (filtrados.length === 0) {
      contenedor.innerHTML = `<div class="tutor-result vacio">No hay tutores registrados para esta materia.</div>`;
      return;
    }

    contenedor.innerHTML = filtrados.map(t => `
      <a href="perfilTutor.html?correo=${encodeURIComponent(t.correo)}" class="btn-link">
        <div class="tutor-result">
          <img src="${escapeHTML(t.foto || "../img/tutor.png")}" alt="" class="tutor-result-foto">
          <div>
            <strong>${escapeHTML(t.nombre)}</strong> <span class="tutor-result-rating">${escapeHTML(t.calificacion || "5.0 ★")}</span><br>
            <span>Materia: ${escapeHTML(t.materia)}</span><br>
            <small>${escapeHTML(t.descripcion)}</small>
          </div>
        </div>
      </a>
    `).join("");
  }

  selectMateria.addEventListener("change", (e) => renderTutores(e.target.value));
  renderTutores("TODAS");
})();
