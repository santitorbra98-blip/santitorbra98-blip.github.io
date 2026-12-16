// Para añadir un proyecto: copia un bloque, cambia los datos y guarda su captura (1280 × 640) en img/.
// destacado: true lo muestra en grande; false, en «Otros proyectos».
// Este archivo es público: no pongas aquí borradores ni datos internos.
const PROYECTOS = [
  {
    nombre: "Scan2Order Lite",
    destacado: true,
    resumen: "Cartas digitales para restaurantes que el cliente abre con un código QR.",
    detalle: "Proyecto de estudios. Cada restaurante gestiona sus catálogos, secciones y productos desde un panel, con roles y permisos, verificación por correo y exportación a PDF. La API está hecha en Laravel y la interfaz, en Vue.",
    tecnologias: ["Vue 3", "Laravel 12", "PostgreSQL", "Docker", "Playwright"],
    imagen: "img/scan2order-lite.webp",
    alt: "Portada de Scan2Order: digitaliza tu carta y compártela con un QR",
    web: "https://santitorbra98-blip.github.io/scan2order-lite/",
    textoWeb: "Ver documentación",
    codigo: "https://github.com/santitorbra98-blip/scan2order-lite"
  },
  {
    nombre: "Dame Mi Cambio",
    destacado: true,
    resumen: "Entrenador de agilidad mental para preparar a empleados de bingo.",
    detalle: "Reproduce el sistema de venta de cartones de los bingos: el empleado cobra, calcula el cambio contra el reloj y atiende a clientes molestos que le preguntan por la operación. Se ajustan la duración, el precio y el máximo de cartones, y al terminar muestra los aciertos.",
    tecnologias: ["JavaScript", "HTML", "CSS"],
    imagen: "img/dame-mi-cambio.webp",
    alt: "Pantalla de inicio de Dame Mi Cambio, con la duración, el precio y el máximo de cartones",
    web: "https://santitorbra98-blip.github.io/DameMiCambio/",
    textoWeb: "Probar el entrenador",
    codigo: "https://github.com/santitorbra98-blip/DameMiCambio"
  },
  {
    nombre: "FollowMe?",
    destacado: false,
    resumen: "Compara tus listas de seguidores y seguidos de Instagram y te dice quién no te sigue de vuelta.",
    tecnologias: ["JavaScript", "HTML", "CSS"],
    imagen: "img/followme.webp",
    alt: "Comparador de Instagram con dos listas de usuarios de ejemplo",
    web: "https://santitorbra98-blip.github.io/FollowMe-/",
    textoWeb: "Probar",
    codigo: "https://github.com/santitorbra98-blip/FollowMe-"
  }
];
