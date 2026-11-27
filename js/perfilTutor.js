// Lógica de perfilTutor.html
// Requiere js/tutorcampus.js cargado antes

(function () {
  const usuario = requireAuth("Estudiante");
  if (!usuario) return;

  const params = new URLSearchParams(window.location.search);
  const correoParam = params.get("correo") || "";
  const tutor = getTutores().find(t => t.correo === correoParam);

  if (!tutor) {
    document.getElementById("contenidoPerfil").style.display = "none";
    document.getElementById("tutorNoEncontrado").style.display = "block";
    return;
  }

  document.getElementById("tutor-nombre").textContent = tutor.nombre;
  document.getElementById("tutorMateria").textContent = `Materia: ${tutor.materia}`;
  document.getElementById("tutorCalificacion").textContent = `Calificación: ${tutor.calificacion || "5.0 ★"}`;
  document.getElementById("tutorDescripcion").textContent = tutor.descripcion;
  if (tutor.foto) {
    document.getElementById("tutorFoto").src = tutor.foto;
  }

  // No se pueden elegir fechas pasadas
  const inputFecha = document.getElementById("fecha");
  inputFecha.min = hoyISO();

  const msg = document.getElementById("agendaMsg");
  const btnVer = document.getElementById("btnVerSesiones");

  document.getElementById("formAgendar").addEventListener("submit", (e) => {
    e.preventDefault();
    const fecha = inputFecha.value;
    const horario = document.getElementById("horario").value;

    if (!fecha || !horario) {
      msg.textContent = "Elige fecha y horario.";
      return;
    }
    if (fecha < hoyISO()) {
      msg.textContent = "No puedes agendar en una fecha pasada.";
      return;
    }

    const sesiones = getSesiones();
    const activas = sesiones.filter(s => s.estado !== "Listo" && s.fecha === fecha && s.horario === horario);

    if (activas.some(s => s.tutorCorreo === tutor.correo)) {
      msg.textContent = "Ese horario ya está ocupado con este tutor. Elige otro.";
      btnVer.style.display = "none";
      return;
    }
    if (activas.some(s => s.alumnoCorreo === usuario.email)) {
      msg.textContent = "Ya tienes otra sesión a esa misma hora.";
      btnVer.style.display = "none";
      return;
    }

    sesiones.push({
      id: "ses_" + Date.now(),
      alumnoNombre: usuario.nombre,
      alumnoCorreo: usuario.email,
      tutorNombre: tutor.nombre,
      tutorCorreo: tutor.correo,
      materia: tutor.materia,
      fecha,
      horario,
      estado: "Próxima"
    });

    saveSesiones(sesiones);
    msg.textContent = `Sesión confirmada para el ${formatearFecha(fecha)} a las ${horario}.`;
    btnVer.style.display = "block";
    e.target.reset();
  });
})();
