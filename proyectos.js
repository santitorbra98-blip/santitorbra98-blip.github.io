// Para añadir un proyecto: copia un bloque, cambia los datos y guarda su captura (1280 × 640) en img/.
// destacado: true lo muestra en grande; false, en «Otros proyectos».
// Este archivo es público: no pongas aquí borradores ni datos internos.
const PROYECTOS = [
  {
    nombre: "Scan2Order Lite",
    destacado: true,
    resumen: "Para que un restaurante cambie su carta sin volver a imprimirla.",
    detalle: "Proyecto de estudios. El restaurante edita sus platos desde un panel y el cliente abre la carta con un código QR, sin registrarse.",
    decision: "los permisos se comprueban en el servidor, no solo en la pantalla, para que nadie pueda tocar la carta de otro restaurante.",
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
    detalle: "Reproduce el sistema de venta de cartones de los bingos: el empleado cobra, calcula el cambio contra el reloj y atiende a clientes molestos que le preguntan por la operación. Al terminar, muestra los aciertos.",
    decision: "funciona entero en el navegador, sin servidor ni registro. Se abre el enlace y se empieza a practicar.",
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
    decision: "se pegan las listas a mano, así que no pide la contraseña, y la comparación no sale del navegador.",
    tecnologias: ["JavaScript", "HTML", "CSS"],
    imagen: "img/followme.webp",
    alt: "Comparador de Instagram con dos listas de usuarios de ejemplo",
    web: "https://santitorbra98-blip.github.io/FollowMe-/",
    textoWeb: "Probar",
    codigo: "https://github.com/santitorbra98-blip/FollowMe-"
  }
];
