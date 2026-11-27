# TutorCampuss

Prototipo web navegable y responsivo de **TutorCampus**, una plataforma orientada a estudiantes que necesitan apoyo académico mediante tutorías impartidas por pares capacitados (estudiantes postulados como tutores), con administración de cuentas y supervisión del flujo de sesiones.

Este proyecto corresponde a la **Actividad Colaborativa 3B** de la materia **Aplicaciones Web** (Universidad Tecnológica de León, Ingeniería en Tecnologías de la Información e Innovación Digital — Grupo **LDSM 406**).

---

## Integrantes y Roles del Equipo

Al ser un equipo de **4 integrantes**, se fusionan los roles 4 y 5 conforme a los lineamientos de la actividad:

| Integrante | Rol asignado | Responsabilidades principales |
| :--- | :--- | :--- |
| **Diego Alberto Aranda Durán** | 1. Coordinador y gestor del repositorio | Organización del tablero Kanban, administración de ramas y *pull requests*, revisión de entregas e integración en `main`. |
| **Kenia Zayetzi Vargas Grijalva** | 2. Diseñadora UX/UI | Definición de guía de estilo (paleta coral y rojo vino, tipografía, jerarquía visual), hojas de estilo CSS y consistencia entre vistas. |
| **Jesús Gamaliel Escareño Carpio** | 3. Desarrollador Front-End 1 (Acceso y perfiles) | Vistas de inicio de sesión (`index.html`), registro (`html/registro.html`), panel de tutor (`html/panelTutor.html`) y validaciones en cliente. |
| **Gibran Solis Estrada** | 4 y 5. Desarrollador Front-End 2 (Módulos) + QA y Documentación | Vistas internas (`html/logeado_pantalla.html`, `html/buscarTutor.html`, `html/perfilTutor.html`, `html/misSesiones.html`, `html/admin.html`), simulación de datos en JS, pruebas responsivas y documentación. |

---

## Tecnologías Utilizadas

* **HTML5 semántico:** Estructura con `<main>`, `<header>`, `<nav>`, `<section>`, `<article>`, formularios accesibles y etiquetas `<meta viewport>`.
* **CSS3:** Hojas de estilo modulares (`css/style.css`, `css/dashboard.css`, `css/style_bT.css`, `css/stylePerfil.css`, `css/sesiones.css`, `css/admin.css`, `css/nav.css`) con diseño responsivo (*media queries*, Flexbox y CSS Grid).
* **JavaScript (ES6):** Lógica del lado del cliente sin backend (`js/tutorcampus.js`, `js/login.js`, `js/registro.js`, `js/inicioEstudiante.js`, `js/buscarTutor.js`, `js/perfilTutor.js`, `js/misSesiones.js`, `js/panelTutor.js`, `js/admin.js`) con persistencia simulada mediante `localStorage` y `sessionStorage`.
* **Git y GitHub / GitHub Pages:** Control de versiones colaborativo y despliegue estático.

---

## Estructura del Proyecto

```text
TutorCampus/
├── index.html                    # Vista de inicio de sesión (acceso principal)
├── html/
│   ├── registro.html             # Creación de cuenta con selección de rol (Estudiante / Tutor)
│   ├── logeado_pantalla.html     # Inicio / Dashboard del estudiante
│   ├── buscarTutor.html          # Consulta y filtrado de tutores por materia
│   ├── perfilTutor.html          # Detalle del tutor y agendado de sesión
│   ├── misSesiones.html          # Gestión de sesiones (Próximas e Historial)
│   ├── panelTutor.html           # Panel de configuración y solicitudes para tutores
│   └── admin.html                # Panel de administración de usuarios registrados
├── css/
│   ├── style.css
│   ├── dashboard.css
│   ├── style_bT.css
│   ├── stylePerfil.css
│   ├── sesiones.css
│   ├── admin.css
│   └── nav.css
├── js/
│   ├── tutorcampus.js
│   ├── login.js
│   ├── registro.js
│   ├── inicioEstudiante.js
│   ├── buscarTutor.js
│   ├── perfilTutor.js
│   ├── misSesiones.js
│   ├── panelTutor.js
│   └── admin.js
├── img/
├── favicon/
├── docs/
│   ├── mapa-navegacion.pdf
│   └── evidencias-responsive/
└── README.md
