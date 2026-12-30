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
    nombre: "Quedadapp",
    destacado: true,
    resumen: "Para que un grupo de amigos encuentre cuándo quedar sin cien mensajes.",
    detalle: "Cada persona marca las horas en que está libre y la app propone los mejores huecos, con quién puede en cada uno. Permite indicar quién tiene que estar sí o sí, confirmar la quedada y compartirla por WhatsApp.",
    decision: "no hay cuentas ni contraseñas. Se entra con un enlace o un código, y los grupos sin actividad durante seis meses se borran solos.",
    tecnologias: ["JavaScript", "Cloudflare Workers", "D1 (SQLite)", "Vitest"],
    imagen: "img/quedadapp.webp",
    alt: "Quedadapp: los mejores huecos para un grupo de ejemplo, con la mejor opción destacada",
    web: "https://cuando-quedamos.cuando-quedamos.workers.dev/",
    textoWeb: "Probar la app",
    nota: "Código privado. Captura con datos de ejemplo."
  },
  {
    nombre: "Respira Conmigo",
    destacado: true,
    resumen: "Propuesta de web para una clínica de fisioterapia respiratoria en Tenerife.",
    detalle: "Prototipo navegable. La portada acompaña una respiración a medida que se desliza la página, y después presenta las áreas de atención, la clínica y un catálogo de productos.",
    tecnologias: ["JavaScript", "HTML", "CSS", "Python"],
    imagen: "img/respira-conmigo.webp",
    alt: "Portada de Respira Conmigo, con una mujer ilustrada que respira con los ojos cerrados",
    web: "https://santitorbra98-blip.github.io/respira-conmigo/",
    textoWeb: "Ver prototipo",
    codigo: "https://github.com/santitorbra98-blip/respira-conmigo",
    nota: "Propuesta de diseño: no es la web oficial de la clínica."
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
  }
];
