// Lógica de panelTutor.html
// Requiere js/tutorcampus.js cargado antes

(function () {
  const usuario = requireAuth("Tutor");
  if (!usuario) return;

  document.getElementById("saludoTutor").textContent = `Hola, ${usuario.nombre}`;

  const selectMateria = document.getElementById("materiaTutor");
  const preview = document.getElementById("previewTutor");
  const msg = document.getElementById("guardadoMsg");

  const existente = getTutores().find(t => t.correo === usuario.email);
  let fotoBase64 = existente?.foto || "../img/tutor.png";

  // Misma lista de materias que el buscador, así el tutor siempre aparece al filtrar
  llenarSelectMaterias(selectMateria, { extra: [existente?.materia] });

  if (existente) {
    selectMateria.value = existente.materia || "";
    document.getElementById("descripcionTutor").value = existente.descripcion || "";
    preview.src = fotoBase64;
  }

  // Reduce la foto a 256 px para no llenar el localStorage (límite ~5 MB)
  function reducirImagen(file, maxLado = 256) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onerror = reject;
      reader.onload = (ev) => {
        const img = new Image();
        img.onerror = reject;
        img.onload = () => {
          const escala = Math.min(1, maxLado / Math.max(img.width, img.height));
          const canvas = document.createElement("canvas");
          canvas.width = Math.round(img.width * escala);
          canvas.height = Math.round(img.height * escala);
          canvas.getContext("2d").drawImage(img, 0, 0, canvas.width, canvas.height);
          resolve(canvas.toDataURL("image/jpeg", 0.85));
        };
        img.src = ev.target.result;
      };
      reader.readAsDataURL(file);
    });
  }

  document.getElementById("fotoTutor").addEventListener("change", async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    try {
      fotoBase64 = await reducirImagen(file);
      preview.src = fotoBase64;
      msg.textContent = "";
    } catch {
      msg.textContent = "No se pudo leer esa imagen. Prueba con otra.";
    }
  });

  document.getElementById("formPerfilTutor").addEventListener("submit", (e) => {
    e.preventDefault();
    const materia = selectMateria.value;
    const descripcion = document.getElementById("descripcionTutor").value.trim();

    if (!materia) {
      msg.textContent = "Selecciona una materia.";
      return;
    }

    const lista = getTutores();
    const idx = lista.findIndex(t => t.correo === usuario.email);
    const perfil = {
      correo: usuario.email,
      nombre: usuario.nombre,
      materia,
      calificacion: existente?.calificacion || "5.0 ★",
      descripcion,
      foto: fotoBase64
    };

    if (idx >= 0) lista[idx] = perfil;
    else lista.push(perfil);

    try {
      saveTutores(lista);
      msg.textContent = "Perfil actualizado. Ya apareces en el buscador.";
    } catch {
      msg.textContent = "No hay espacio para guardar. Usa una foto más pequeña.";
    }
  });

  const sesiones = ordenarSesiones(getSesiones().filter(s => s.tutorCorreo === usuario.email));
  const contSesiones = document.getElementById("sesionesTutor");
  if (sesiones.length === 0) {
    contSesiones.innerHTML = `<div class="info-card session-card"><p class="session-info">Sin sesiones solicitadas aún.</p></div>`;
  } else {
    contSesiones.innerHTML = sesiones.map(s => `
      <div class="info-card session-card">
        <p class="session-info"><strong>${escapeHTML(s.materia)}</strong> — ${escapeHTML(formatearFecha(s.fecha))} a las ${escapeHTML(s.horario)}<br>
        Alumno: ${escapeHTML(s.alumnoNombre)} (${escapeHTML(s.estado)})</p>
      </div>
    `).join("");
  }
})();
