// TecnoMilo — todo el contenido editable vive acá.
// Lo marcado con "PENDIENTE CLIENTE" hay que confirmarlo con el comercio.

const CONFIG = {
  negocio: {
    nombre: "TecnoMilo",
    rubro: "Mueblería",
    eslogan: "Muebles para el hogar",
    localidad: "", // PENDIENTE CLIENTE (localidad / zona de entrega)
    url: "https://vigolomarketing-tech.github.io/TecnoMilo/", // PENDIENTE CLIENTE: cambiar por el dominio final
  },

  contacto: {
    whatsapp: "5491100000000", // PENDIENTE CLIENTE: 549 + área + número, sin + ni espacios
    mensajeWhatsapp: "¡Hola TecnoMilo! Vi su web y quería consultar por un placard.",
    telefono: "", // PENDIENTE CLIENTE
    instagram: "", // PENDIENTE CLIENTE
    direccion: "", // PENDIENTE CLIENTE
    mapsEmbed: "",
    mapsLink: "",
    atencion: "Atendemos por WhatsApp las 24 hs",
  },

  // Panel de administración: completar con el proyecto de Supabase (ver supabase.sql).
  // Si queda vacío, la web usa los productos de abajo y el panel funciona en modo demo.
  supabase: { url: "", anonKey: "" },

  pago: "¡Abonás al recibir!",
  incluye: "Incluye puertas y barrales",

  filtros: [
    ["todos", "Todos"],
    ["blanco", "Blancos"],
    ["texturado", "Texturados"],
    ["espejo", "Con espejo"],
    ["baulera", "Con baulera"],
  ],

  // medidas en cm. fotos: la primera es la principal. ficha: flyer completo (opcional).
  productos: [
    { id: "siza", nombre: "Placard Siza", tags: ["blanco"], ancho: 120, alto: 181, prof: 51, precio: 240000,
      descripcion: "El compacto que rinde: barral, estante móvil y tres cajones en solo 1,20 m de ancho.",
      extras: ["Estante móvil", "Barral de 65,5 cm", "3 cajones"], fotos: ["img/p/siza.webp"], ficha: "img/f/siza.webp", destacado: true },
    { id: "ramon", nombre: "Placard Ramón", tags: ["blanco"], ancho: 150, alto: 180, prof: 50, precio: 280000,
      descripcion: "Moderno con cubos: estantes y cajones de un lado, barral largo del otro.",
      extras: ["Cubos de guardado", "2 cajones", "Barral"], fotos: ["img/p/ramon.webp"], ficha: "img/f/ramon.webp" },
    { id: "jorgito", nombre: "Placard Jorgito", tags: ["blanco"], ancho: 160, alto: 180, prof: 55, precio: 390000, // PENDIENTE CLIENTE: confirmar medidas (la ficha muestra 160x180x55 junto al modelo Premium)
      descripcion: "Interior completo con módulos centrales, barrales a los costados y cajones.",
      extras: ["Rieles superiores e inferiores de aluminio", "4 cajones", "2 barrales"], fotos: ["img/p/jorgito.webp", "img/p/jorgito-2.webp"], ficha: "img/f/jorgito.webp" },
    { id: "bony", nombre: "Placard Bony", tags: ["blanco"], ancho: 180, alto: 180, prof: 56, precio: 380000,
      descripcion: "Organización moderna y diseño funcional: dos barrales al centro y cubos y cajones a los lados.",
      extras: ["Cajones con guías metálicas", "Amplio espacio de guardado"], fotos: ["img/p/bony.webp"], ficha: "img/f/bony.webp", destacado: true },
    { id: "vico", nombre: "Placard Vico", tags: ["blanco"], ancho: 240, alto: 180, prof: 55, precio: 500000,
      descripcion: "El grande de la casa: 2,40 m con doble barral central y módulos a ambos lados.",
      extras: ["Perfilería de aluminio en puertas y rieles", "Fondos con sistema de ranura (más firmeza)"], fotos: ["img/p/vico.webp"], ficha: "img/f/vico.webp" },
    { id: "ramon-texturado", nombre: "Placard Ramón Texturado", tags: ["texturado"], ancho: 150, alto: 180, prof: 55, precio: 300000,
      descripcion: "El Ramón con placa texturada de máxima calidad, calidez de madera para tu cuarto.",
      extras: ["Placa texturada", "Puertas corredizas"], fotos: ["img/p/ramon-texturado.webp"], ficha: "img/f/ramon-texturado.webp" },
    { id: "siza-texturado", nombre: "Placard Siza Texturado", tags: ["texturado"], ancho: 120, alto: 180, prof: 55, precio: 270000,
      descripcion: "El Siza en versión texturada, con estantes y dos cajones.",
      extras: ["Placa texturada", "2 cajones", "Estantes"], fotos: ["img/p/siza-texturado.webp"] },
    { id: "antartida", nombre: "Placard Antártida", tags: ["texturado", "espejo"], ancho: 140, alto: 200, prof: 59, precio: 450000,
      descripcion: "Línea Gold en color avellana, con puerta espejada y 2 puertas corredizas.",
      extras: ["Línea Gold", "Con espejo", "Cajones con guías metálicas", "Perfilería de aluminio", "Fondos con ranura"], fotos: ["img/p/antartida.webp", "img/p/antartida-2.webp"], ficha: "img/f/antartida.webp", destacado: true },
    { id: "mini-tokio", nombre: "Placard Mini Tokio con espejo", tags: ["blanco", "espejo"], ancho: 136, alto: 200, prof: 55, precio: 400000,
      descripcion: "Alto y angosto, con puerta espejada, estantes, barral y dos cajones.",
      extras: ["Con espejo", "2 cajones", "Estantes"], fotos: ["img/p/mini-tokio.webp", "img/p/mini-tokio-2.webp"], ficha: "img/f/mini-tokio.webp" },
    { id: "siza-baulera", nombre: "Placard Siza con baulera", tags: ["blanco", "baulera"], ancho: 120, alto: 233, prof: 51, precio: 360000,
      descripcion: "El Siza hasta el techo: baulera superior para guardar lo que no usás todos los días.",
      extras: ["Baulera superior", "2 cajones"], fotos: ["img/p/siza-baulera.webp"], ficha: "img/f/siza-baulera.webp" },
    { id: "ramon-baulera", nombre: "Placard y baulera Ramón", tags: ["blanco", "baulera"], ancho: 150, alto: 233, prof: 50, precio: 410000,
      descripcion: "Placard con cubos, cajones y baulera, pensado para sumar guardado sin ocupar más lugar.",
      extras: ["Baulera superior", "Cubos de guardado", "2 cajones"], fotos: ["img/p/ramon-baulera.webp"], ficha: "img/f/ramon-baulera.webp" },
    { id: "bony-baulera", nombre: "Placard y baulera Bony", tags: ["blanco", "baulera"], ancho: 180, alto: 233, prof: 56, precio: 513000,
      descripcion: "El Bony con baulera superior: organización multifuncional de piso a techo.",
      extras: ["Baulera superior", "Puertas corredizas con perfilería de aluminio", "Cajones con correderas metálicas"], fotos: ["img/p/bony-baulera.webp"], ficha: "img/f/bony-baulera.webp" },
    { id: "bony-jacaranda", nombre: "Placard y baulera Bony Jacarandá", tags: ["texturado", "baulera"], ancho: 180, alto: 233, prof: 56, precio: 555000,
      descripcion: "El Bony con baulera en color Jacarandá, con perfilería de aluminio.",
      extras: ["Color Jacarandá", "Baulera superior", "Puertas corredizas con perfilería de aluminio", "Cajones con correderas metálicas"], fotos: ["img/p/bony-jacaranda.webp"], ficha: "img/f/bony-jacaranda.webp", destacado: true },
    { id: "vico-baulera", nombre: "Placard Vico con baulera", tags: ["blanco", "baulera"], ancho: 240, alto: 235, prof: 55, precio: 685000,
      descripcion: "2,40 m de ancho y baulera de lado a lado, para equipar todo un vestidor.",
      extras: ["Baulera superior", "Perfilería de aluminio en puertas y rieles", "Fondos con sistema de ranura"], fotos: ["img/p/vico-baulera.webp"] },
    { id: "tokio-baulera", nombre: "Placard Tokio con baulera", tags: ["blanco", "espejo", "baulera"], ancho: 200, alto: 240, prof: 55, precio: 680000,
      descripcion: "Tres puertas con espejo al centro, baulera de gran capacidad y box de guardado.",
      extras: ["Baulera de gran capacidad", "Espejo", "Manijón de aluminio", "Cajones con correderas metálicas", "Rieles de aluminio (no puerta colgante)"], fotos: ["img/p/tokio-baulera.webp"], ficha: "img/f/tokio-baulera.webp" },
  ],

  resenas: [], // PENDIENTE CLIENTE: reseñas de Google / capturas de clientes

  seo: {
    titulo: "Placards y muebles para el hogar | TecnoMilo",
    descripcion: "Placards con puertas corredizas, con baulera y con espejo. Mirá el catálogo con precios y medidas, consultá por WhatsApp y abonás al recibir.",
    ogImage: "img/og.jpg",
  },
};
