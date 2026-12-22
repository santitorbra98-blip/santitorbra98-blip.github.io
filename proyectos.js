// Para añadir un proyecto: copia un bloque, cambia los datos y guarda su captura (1280 × 640) en img/.
// destacado: true lo muestra en grande; false, en «Otros proyectos».
// Este archivo es público: no pongas aquí borradores ni datos internos.
const PROYECTOS = [
  {
    nombre: "Pandora",
    destacado: true,
    resumen: "Gestor de contraseñas para oficinas, en un servidor de la propia oficina y accesible solo por VPN.",
    detalle: "Una oficina comparte contraseñas, claves de API y accesos a bases de datos. Pandora las guarda cifradas y añade un panel en español: altas y bajas de empleados, departamentos y permisos, una llave de VPN por dispositivo, auditoría y copias cifradas cada noche. Al dar de baja a alguien, lista las contraseñas que hay que cambiar.",
    decision: "la VPN es la única puerta de entrada: nada se ve desde Internet, y cada dispositivo tiene su propia llave, que se puede retirar sin tocar las demás.",
    tecnologias: ["Java 21", "Spring Boot", "PostgreSQL", "Docker", "WireGuard", "Caddy"],
    imagen: "img/pandora.webp",
    alt: "Panel de Pandora en modo noche: colecciones de contraseñas con su departamento y nivel de acceso",
    nota: "Proyecto de empresa: código privado. Captura con datos de ejemplo."
  },
  {
    nombre: "TheTopColours",
    destacado: true,
    resumen: "Diseño web para una distribuidora de productos de estética para profesionales.",
    detalle: "Tienda, catálogos, formación y proyectos de reformas en una sola web, con el presupuesto y WhatsApp siempre a mano y adaptada al móvil.",
    tecnologias: ["WordPress", "WooCommerce", "Divi", "CSS"],
    imagen: "img/thetopcolours.webp",
    alt: "Portada de TheTopColours: «La belleza de elegir calidad», con productos de estética",
    web: "https://www.thetopcolours.com/",
    textoWeb: "Visitar la web"
  },
  {
    nombre: "Scan2Order Lite",
    destacado: true,
    resumen: "Para que un restaurante cambie su carta sin volver a imprimirla.",
    detalle: "Proyecto de estudios. El restaurante edita sus platos desde un panel y el cliente abre la carta con un código QR, sin registrarse.",
    decision: "los permisos se comprueban en el servidor, no solo en la pantalla, para que nadie pueda tocar la carta de otro restaurante.",
    tecnologias: ["Vue 3", "Laravel 12", "PostgreSQL", "Docker", "Playwright"],
    imagen: "img/scan2order-lite.webp",
    alt: "Carta pública de Scan2Order para un restaurante de ejemplo, con secciones, buscador y precios",
    web: "https://santitorbra98-blip.github.io/scan2order-lite/",
    textoWeb: "Ver documentación",
    codigo: "https://github.com/santitorbra98-blip/scan2order-lite"
  },
  {
    nombre: "Dame Mi Cambio",
    destacado: false,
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
