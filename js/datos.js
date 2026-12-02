/* =========================================================
   Datos del portafolio. Editá acá los textos e imágenes:
   la home y las páginas de cada proyecto se arman solas.
   "[...]" = dato a completar.
   proceso: [título, texto, [imágenes/videos o texto de placeholder], modo]
     modo: "ancho" (imágenes a todo el ancho) · "grilla" (muchas chicas) · "paleta"
   ========================================================= */
const CONTACTO = {
  mail: "fred17cedeno@gmail.com",
  telefono: "+54 9 11 3370-2882",
  whatsapp: "https://wa.me/5491133702882",
  instagram: "@fredd.designs",
  instagramUrl: "https://instagram.com/fredd.designs",
  behance: "https://www.behance.net/fredfrcedeno",
  linkedin: "https://www.linkedin.com/in/fred-cede%C3%B1o",
  linkedinNombre: "Fred Cedeño",
  cv: "assets/cv/CV-Fred-Cedeno-Disenador-Grafico.pdf",
  cvEn: "assets/cv/Resume-Fred-Cedeno-Graphic-Designer.pdf"
};

const CATEDRA = "Diseño Gráfico III · Cátedra Belluccia · FADU, UBA · 2026";
const R = "assets/proyectos/";

const PROYECTOS = [
  {
    id: "bombon-gala",
    caso: {"tipo": "Proyecto individual · Académico", "desafio": "Lograr un envase premium que se diferencie del resto en la góndola de frío y justifique su lugar en el sector gourmet.", "y": 560},
    evolucion: {
      texto: "Arranqué el logo en lápiz, sobre grilla, y probé una versión más caligráfica que resultó demasiado decorativa. La primera caja, rosa con etiqueta azul, se veía de supermercado y no de gourmet, el fondo crema y el bordó le dieron el tono premium que buscaba.",
      grupos: [
        ["Logo", [[R + "bombon/proceso/logo-boceto.webp", "Boceto en lápiz del logo de Bombón Gala"], [R + "bombon/proceso/logo-tinta.webp", "Prueba caligráfica del logo de Bombón Gala"], [R + "bombon/logo-gala.svg", "Logo final de Bombón Gala", "final"]], "simple"],
        ["Packaging", [[R + "bombon/proceso/caja-descartada.webp", "Caja descartada"], [R + "bombon/proceso/caja-final.webp", "Caja final", "final"]]]
      ]
    },
    nota: "Este fue un proyecto realizado para la materia de Diseño Gráfico Nivel III - Cátedra Belluccia 2026",
        caja3d: { ruta: R + "caja3d/", medidas: [240, 160, 40] }, /* troquel: frente 240×160 mm, profundidad 40 mm */
    portadas: [[R + "bombon-gala-portada.webp", "center 72%"], [R + "bombon-afiche.webp", "center 30%"]],
    nombre: "Bombón Gala",
    categoria: "PACKAGING",
    titulo: "Diseño de Packaging para<br>góndola de supermercado",
    catedra: CATEDRA,
    imagen: R + "bombon-gala-portada.webp", posicion: "center 72%",
    resumen: "Packaging premium para un bombón helado con ingredientes de los valles de Serbia: una experiencia sensorial que se destaca en góndola.",
    ficha: { Rol: "Diseño de marca y packaging", Tipo: "Proyecto individual", Herramientas: "Illustrator · Photoshop" },
    desafio: "Diseñar el envase de un producto nuevo de categoría premium que tiene que diferenciarse en la góndola de la cadena de frío frente a otros de su misma categoría. Un gusto premium para adultos, que justifique su lugar en el sector gourmet.",
    solucion: "Un producto con historia: ingredientes recolectados en los valles de Serbia, ilustraciones de su arquitectura junto al bombón y una paleta cálida que transmite tradición y cercanía. No se vende solo un bombón: se vende una experiencia sensorial.",
    paleta: [["Marfil", "#F3EAD8"], ["Bordó", "#6B1E2E"], ["Frambuesa", "#D9476A"], ["Dorado", "#C9A04A"], ["Chocolate", "#4A2C22"], ["Pistacho", "#9DB96A"], ["Lavanda", "#B7A3D6"]],
    proceso: [
      ["Logo y parámetros marcarios", "Un logotipo con serifa clásica que transmite tradición y exclusividad.", [R + "bombon-logo.svg", "Versiones del logo / grilla de construcción"]],
      ["Paleta de color", "Fondo marfil para la calidez, bordó para la marca y el chocolate amargo, frambuesa para el sabor, dorado y ocre para lo premium y la tradición, y un color propio por variedad.", [], "paleta"],
      ["Los tres productos", "Rosa y frambuesa como sabor principal; pistacho y lavanda con miel como variantes. Misma estructura, un color e ilustración por sabor para reconocerlos al instante.", [R + "bombon-pack-frambuesa.webp", R + "bombon-pack-pistacho.webp", R + "bombon-pack-lavanda.webp"]],
      ["Información en el envase", "Frente con marca, sabor e ilustración; laterales y dorso con ingredientes, información nutricional, sellos obligatorios, el ritual de degustación y la línea de tiempo de la marca.", [R + "bombon-pack-frambuesa.webp"], "ancho"],
      ["En góndola", "Pensado para la góndola de frío del sector gourmet del supermercado, donde compite por la mirada con otras marcas premium.", [R + "bombon-afiche.webp", "Foto del pack en góndola / maqueta"]]
    ]
  },
  {
    id: "raiz",
    caso: {"tipo": "Proyecto individual · Académico", "rol": "Diseño UX/UI completo, arquitectura de la información, interfaz, biblioteca UI de componentes y versión responsive.", "desafio": "Crear una web moderna y actual para un oficio tradicional, dejando atrás la estética anticuada del taller de restauración.", "y": 150},
    nota: "Este fue un proyecto realizado para la materia de Diseño Gráfico Nivel III - Cátedra Belluccia 2026",
        portadas: [[R + "raiz/hero-raiz.mp4", "center"]],
    nombre: "Raíz",
    categoria: "DISEÑO WEB",
    titulo: "Diseño Web para una academia de<br>restauración de muebles",
    catedra: CATEDRA,
    imagen: R + "raiz-portada.webp", posicion: "center top",
    resumen: "Web para una academia de restauración integral de muebles: el contraste entre la pieza antigua y una intervención fresca y moderna.",
    ficha: { Rol: "Diseño y maquetación web", Tipo: "Individual", Herramientas: "Figma · HTML · CSS" },
    enlaces: [["Ver la web", "https://fred-fcp.github.io/Tp2-Web/"]],
    desafio: "La restauración de piezas históricas hoy pide un enfoque moderno. El cliente quería dejar atrás la imagen del taller de los 90, lleno de polvo y barnices oscuros, con una web fresca que comunique la nueva vida de los muebles.",
    solucion: "Una interfaz oscura y elegante donde el mueble antiguo convive con acentos vibrantes y tipografía contemporánea. La página de detalle explica el Servicio de Restauración Integral: diagnóstico, reparación estructural y rediseño estético.",
    proceso: [
      ["Home: “Explorar para restaurar”", "La portada presenta la academia con el mueble como protagonista y dos accesos claros: explorar el atlas o ver los cursos.", [R + "raiz-home.webp"], "ancho"],
      ["El Atlas y la librería de UI", "Un sistema de componentes propio que da forma a todo el sitio: tipografías, colores, botones y tarjetas.", [R + "raiz-ui.webp"], "ancho"],
      ["Cápsulas y cursos", "", ["Captura de cápsulas", "Captura de cursos"]],
      ["Restauración integral", "Página de detalle con las tres etapas del servicio: diagnóstico, reparación estructural y rediseño estético.", ["Captura de la página de restauración integral"]],
      ["Versión mobile", "El mismo lenguaje adaptado a pantallas chicas.", [R + "raiz-mobile.webp", "Otra captura mobile"]]
    ]
  },
  {
    id: "jardin-botanico",
    caso: {"tipo": "Proyecto grupal · Estudio Prisma · Académico", "rol": "Coordiné al equipo, hice todas las ilustraciones de la app, diseñé las pantallas de onboarding, home, foro y figuritas, y la presentación completa.", "desafio": "Coordinar un equipo de 4 personas y llegar a un diseño cohesivo, consistente y totalmente funcional.", "y": 300},
    nota: "Este fue un proyecto realizado para la materia de Diseño Gráfico Nivel III - Cátedra Belluccia 2026",
        portadas: [[R + "jardin-botanico-portada.webp", "center 40%"], [R + "jardin-07.webp", "center"], [R + "jardin-12.webp", "center"]],
    nombre: "Jardín Botánico",
    categoria: "UX / UI",
    titulo: "Diseño de aplicación para el<br>Jardín Botánico de Bs.Aires",
    catedra: CATEDRA,
    imagen: R + "jardin-botanico-portada.webp", posicion: "center 40%",
    resumen: "App Botánico Thays: la información del Jardín estaba fragmentada en varios canales. Diseñamos una app para encontrar todo más rápido y no perderse ninguna actividad.",
    ficha: { Rol: "Coordinación, ilustración y diseño de pantallas", Tipo: "Proyecto grupal · Estudio Prisma", Herramientas: "Figma" },
    enlaces: [["Ver prototipo en Figma", "https://www.figma.com/proto/2O6lolY9m0q0211ESafpvH/Prototipado-TP-UX-UI?node-id=1505-5427&starting-point-node-id=514%3A626"]],
    desafio: "Los usuarios necesitan acceder de forma rápida y sencilla a la información del Jardín Botánico, pero esa información se encuentra fragmentada en distintos canales.",
    solucion: "Una app que centraliza mapa, recorridos, agenda y fichas de las plantas, con una capa lúdica de figuritas coleccionables para que la visita sea una experiencia. El diferencial: reducir el tiempo de búsqueda y la pérdida de actividades.",
    proceso: [
      ["Investigación", "Dónde buscan la información los visitantes y quiénes visitan el jardín.", [R + "jardin-03.webp", R + "jardin-04.webp"]],
      ["User personas y necesidades", "Tres perfiles y cuatro necesidades encontradas: orientarse, información rápida, actividades y actividades lúdicas.", [R + "jardin-05.webp", R + "jardin-06.webp"]],
      ["Mapa y recorridos", "Accedé fácil, encontrá tus puntos de interés y recorré sin perderte.", [R + "jardin-08.webp", R + "jardin-09.webp", R + "jardin-10.webp"]],
      ["Experiencia lúdica", "Figuritas coleccionables de las especies del jardín para incentivar la exploración.", [R + "jardin-11.webp", R + "jardin-12.webp"]],
      ["Floración, agenda y extras", "Qué florece este mes, la agenda de actividades y beneficios con check-in.", [R + "jardin-13.webp", R + "jardin-14.webp", R + "jardin-15.webp"]]
    ]
  },
  {
    id: "cruce-urbano",
    caso: {"tipo": "Proyecto individual · Académico", "desafio": "Construir un sistema de 12 piezas que transmita el espíritu urbano del evento y genere impacto a primera vista.", "y": 330},
    evolucion: {
      texto: "El logo nació a mano, con bocetos en lápiz buscando una letra cruda, de pared. La pasé a digital y la fui ajustando hasta una forma más redonda y pesada, que se lee a distancia en vía pública y funciona animada. La primera versión del chupete, con fondo claro, se perdía en la calle; el azul profundo le dio el contraste que necesitaba.",
      grupos: [
        ["Logo", [[R + "cruce/proceso/logo-boceto-1.webp", "Boceto del logo de Cruce Urbano 1"], [R + "cruce/proceso/logo-boceto-2.webp", "Boceto del logo de Cruce Urbano 2"], [R + "cruce/proceso/logo-boceto-3.webp", "Boceto del logo de Cruce Urbano 3"], [R + "cruce/proceso/logo-antiguo.webp", "Primera versión digital del logo de Cruce Urbano"], [R + "cruce/proceso/logo-antes.webp", "Segunda versión digital del logo de Cruce Urbano"], [R + "cruce/proceso/logo-final.webp", "Logo final de Cruce Urbano", "final"]], "simple"],
        ["Vía pública", [[R + "cruce/proceso/chupete-viejo.webp", "Chupete descartado", "foto"], [R + "cruce/chupete.webp", "Chupete final", "foto final"]]]
      ]
    },
    nota: "Este fue un proyecto realizado para la materia de Diseño Gráfico Nivel III - Cátedra Belluccia 2026",
        portadas: [[R + "cruce-urbano-portada.webp", "center 35%"], [R + "cruce-colectivo.webp", "center"], [R + "cruce-merch.webp", "center 45%"], [R + "cruce-mupi.webp", "center 40%"]],
    nombre: "Cruce Urbano",
    categoria: "SISTEMA DE IDENTIDAD",
    titulo: "Diseño de sistema gráfico<br>para evento efímero",
    catedra: CATEDRA,
    imagen: R + "cruce-urbano-portada.webp", posicion: "center 35%",
    resumen: "Identidad audaz y callejera para un torneo de básquet 3x3, skate y fútbol urbano en Villa Crespo, del 14 al 17 de noviembre.",
    ficha: { Rol: "Identidad y sistema gráfico", Tipo: "Individual", Herramientas: "Illustrator · Photoshop · After Effects" },
    aclaracion: "Proyecto académico. Las marcas sponsor (Nike, Gatorade, Rexona, Quilmes) forman parte de la consigna.",
    desafio: "Crear un sistema de identificación y comunicación para un torneo de deportes urbanos que celebra la cultura barrial, con fuerte presencia callejera, aplicado a canchas, indumentaria y señalética, y que promueva la participación en medios físicos y digitales.",
    solucion: "Un sistema con ilustraciones propias, color saturado y tipografía de impacto, que se lleva de la calle a las redes: logo animado, afiches, vía pública, merch y una photo opportunity para que el público sea parte del evento.",
    proceso: [
      ["Logo animado", "La marca en movimiento para redes y pantallas.", [R + "cruce-logo-animado.mp4", R + "cruce-key-visual.webp"]],
      ["Ilustraciones", "Personajes y elementos que dan vida al sistema.", [R + "cruce-ilustracion.webp", R + "cruce-patineta.webp"]],
      ["Afiche y aficheta", "El afiche principal y la aficheta con toda la información del torneo: deportes, fechas, sedes y cronograma.", [R + "cruce-afiche.webp", R + "cruce-cronograma.webp"]],
      ["Redes sociales", "Posteos para anunciar el torneo, las disciplinas y las actividades.", [2, 3, 4, 5, 6, 7, 8, 9].map(n => R + "cruce-redes-0" + n + ".webp"), "grilla"],
      ["Vía pública", "Mupi, colectivo y valla: el sistema en la calle.", [R + "cruce-mupi.webp", R + "cruce-colectivo.webp", R + "cruce-valla.webp"]],
      ["Merch y photo opportunity", "Indumentaria y objetos del evento, y un espacio para la foto.", [R + "cruce-merch.webp", R + "cruce-photo-op.webp"]],
      ["Web y digital", "Landing del torneo e Instagram.", [R + "cruce-web.webp", R + "cruce-instagram.webp"]]
    ]
  },
  {
    id: "bookzine",
    caso: {"tipo": "Proyecto en dupla · Académico", "rol": "Diseñé la tapa y la contratapa, las secciones «Principios fundamentales de la tipografía» y «Alicia en el país de las maravillas», y realicé todas las ilustraciones de esta última.", "desafio": "Un bookzine combina la permanencia del libro con la libertad de la revista. El desafío fue que cada sección tuviera su propia voz sin perder el hilo común, páginas emparentadas entre sí, sin caer en un sistema rígido.", "y": 290},
    portadas: [1, 2, 3, 4, 5].map(n => [R + `bookzine/portada-${n}.webp`, "center"]),
    nota: "Este fue un proyecto realizado para la materia de Tipografía II - Cátedra Xgaitto 2026",
    nombre: "Bookzine",
    categoria: "EDITORIAL",
    titulo: "Diseño editorial<br>Bookzine",
    catedra: "FADU, UBA · 2026",
    resumen: "Revista de tipografía, cultura y diseño.",
    ficha: { Rol: "Diseño editorial", Tipo: "Individual", Herramientas: "InDesign" },
    desafio: "Que cada sección tuviera su propia voz sin perder el hilo común.",
    solucion: "Un bookzine de 40 páginas que combina la permanencia del libro con la libertad de la revista.",
    proceso: [["Piezas", "", ["Tapa", "Páginas interiores"]]]
  }
];

/* Carpeta de proyectos (home): solapa, colores e imágenes de cada una, tal como en Figma */
const CARPETA = [
  { id: "bombon-gala", solapa: "PACKAGING", color: "#EB671B", panel: "#FF7800", imgs: ["bombon-pack-pistacho", "bombon-afiche", "bombon-pack-lavanda"] },
  { id: "raiz", solapa: "WEB", color: "#FFDD00", panel: "#FFDD00", imgs: ["raiz-home", "raiz-ui", "raiz-mobile"] },
  { id: "jardin-botanico", solapa: "UX / UI", color: "#15CDE2", panel: "#15CDE2", imgs: ["jardin-13", "jardin-07", "jardin-12"] },
  { id: "cruce-urbano", solapa: "SISTEMA GRÁFICO", color: "#B096FF", panel: "#B096FF", imgs: ["cruce-afiche", "cruce-valla", "cruce-photo-op"] }
];

/* Home · sección Proyectos (Figma Page 1). alto = alto del bloque; top = posición del título y "ver más" dentro del bloque */
const HOME_PROYECTOS = [
  { id: "bombon-gala", solapa: "PACKAGING", titulo: "Diseño de Packaging para góndola de supermercado", ancho: 390, alto: 741, top: 588, fondo: "#D9D9D9", boton: "naranja" },
  { id: "raiz", solapa: "WEB", titulo: "Diseño Web para una academia de restauración de muebles", ancho: 461, alto: 730, top: 563, fondo: "#D9D9D9", boton: "naranja" },
  { id: "jardin-botanico", solapa: "UX / UI", titulo: "Diseño de aplicación para el Jardín Botánico de Bs.Aires", ancho: 508, alto: 736, top: 597, fondo: "#D9D9D9", boton: "naranja" },
  { id: "cruce-urbano", solapa: "SISTEMA GRÁFICO", titulo: "Diseño de sistema gráfico para evento efímero", ancho: 447, alto: 658, top: 509, fondo: "#FF7800", boton: "naranja" },
  { id: "bookzine", solapa: "EDITORIAL", titulo: "Diseño editorial Bookzine", ancho: 330, alto: 658, top: 509, fondo: "#4E0832", boton: "naranja" }
];
