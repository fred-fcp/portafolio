/* Versión en inglés: el sitio se escribe en español y, si el idioma elegido es inglés, se traducen los textos
   (contenido, alt, aria-label y data-hover). Las piezas de los proyectos (imágenes, PDF, videos) quedan en español. */
(() => {
  const q = new URLSearchParams(location.search).get("lang");
  let idioma = "es";
  try { idioma = q || localStorage.getItem("idioma") || "es"; if (q) localStorage.setItem("idioma", q); } catch { idioma = q || "es"; }
  window.IDIOMA = idioma === "en" ? "en" : "es";
  if (window.IDIOMA === "en") document.documentElement.lang = "en";

  const EN = {
    "Menú": "Menu", "Proyectos": "Projects", "Sobre mí": "About", "Escribime": "Let's talk", "¿Estás listo?": "Ready?",
    "DISEÑADOR GRÁFICO": "GRAPHIC DESIGNER",
    "Soy Fred, ubicado en Buenos Aires, Argentina. Estudiante del último año de carrera en FADU, UBA. Además, también soy docente auxiliar.": "I'm Fred, based in Buenos Aires, Argentina. Final-year Graphic Design student at FADU, UBA, and teaching assistant.",
    "¿Arrancamos?": "Shall we?", "PROYECTOS": "PROJECTS", "SISTEMA GRÁFICO": "GRAPHIC SYSTEM",
    "Diseño de Packaging para góndola de supermercado": "Packaging design for the supermarket shelf",
    "ver más": "see more",
    "Diseño Web para una academia de restauración de muebles": "Web design for a furniture restoration academy",
    "Diseño de aplicación para el Jardín Botánico de Bs.Aires": "App design for the Buenos Aires Botanical Garden",
    "Diseño de sistema gráfico para evento efímero": "Graphic system for an ephemeral event",
    "Diseño editorial Bookzine": "Editorial design: Bookzine",
    "SOBRE MI": "ABOUT ME",
    "Tengo 23 años y soy diseñador gráfico en Buenos Aires.": "I'm 23 and a graphic designer in Buenos Aires.",
    "Me encanta crear universos visuales": "I love building visual worlds",
    ": sistemas con identidad propia que conectan con la gente para la que fueron pensados.": ": systems with their own identity that connect with the people they were made for.",
    "Empecé a dar clases como docente auxiliar en la cátedra Wainhaus, Nivel I de Morfología.": "I started teaching as an assistant in the Wainhaus chair, Morphology Level I.",
    "Enseñar me cambió la forma de diseñar:": "Teaching changed the way I design:",
    "cada clase aprendo tanto como enseño, y explicar una decisión me obliga a entenderla de verdad.": "in every class I learn as much as I teach, and explaining a decision forces me to truly understand it.",
    "Disponible para trabajar.": "Open to work.",
    "Busco un puesto estable como diseñador gráfico en una agencia, un estudio o una startup, para desarrollar proyectos de": "I'm looking for a full-time graphic design role at an agency, studio or startup, building",
    "branding, packaging, diseño editorial y diseño digital": "branding, packaging, editorial and digital design",
    ": marcas que quieran contar algo distinto.": ": brands that want to say something different.",
    "junto a marcas que quieran contar algo distinto.": "projects with brands that want to say something different.",
    "Contacto": "Contact", "Experiencia": "Experience", "Morfología, Cátedra Wainhaus Nivel I": "Morphology, Wainhaus chair, Level I",
    "Docente auxiliar / - 2026 actualidad": "Teaching assistant / 2026 – present", "Diseñador gráfico": "Graphic designer",
    "autónomo - 2024 - actualidad": "freelance · 2024 – present", "Educación": "Education",
    "Estudiante del ultimo año de carrera en la facultad de Arquitectura, Diseño y Urbanismo -": "Final-year student at the School of Architecture, Design and Urbanism —",
    "FADU, UBA.": "FADU, UBA.", "2022 - actualidad": "2022 – present", "Idiomas": "Languages", "Inglés nivel Intermedio": "English, intermediate level",
    "Aplicaciones": "Software", "Hagamos algo juntos": "Let's make something together", "Navegación": "Navigation",
    "© 2026 Fred · Diseñador gráfico · Buenos Aires": "© 2026 Fred · Graphic designer · Buenos Aires", "Volver arriba ↑": "Back to top ↑",
    "Inicio": "Home", "Portafolio": "Portfolio", "Retrato de Fred en collage": "Collage portrait of Fred", "Ir a un proyecto": "Go to a project",
    "Jardín Botánico": "Botanical Garden", "Foto de Fred": "Photo of Fred",
    "Fred Cedeño · Diseñador gráfico · Portafolio": "Fred Cedeño · Graphic designer · Portfolio",
    "Proyecto": "Project", "Proyecto individual · Académico": "Solo project · Academic", "Mi rol": "My role", "Desafío": "Challenge",
    "Todo el proyecto, de punta a punta: identidad y logotipo, ilustración, diseño del envase y su troquel, variantes de sabor y aplicación en góndola.": "The whole project, end to end: identity and logo, illustration, packaging and dieline design, flavour variants and shelf application.",
    "Lograr un envase premium que se diferencie del resto en la góndola de frío y justifique su lugar en el sector gourmet.": "Creating a premium package that stands out in the frozen aisle and earns its place in the gourmet section.",
    "Packaging premium para un bombón helado con ingredientes de los valles de Serbia, una experiencia sensorial que se destaca en góndola.": "Premium packaging for an ice-cream bonbon made with ingredients from the valleys of Serbia: a sensory experience that stands out on the shelf.",
    "Un logotipo con serifa clásica que transmite tradición y exclusividad.": "A classic serif logotype that conveys tradition and exclusivity.",
    "PROYECTO": "PROJECT", "Diseñar el envase de un": "Designing the package for a", "producto nuevo de categoría premium": "brand-new premium product",
    "que tiene que diferenciarse en la góndola de la cadena de frío frente a otros de su misma categoría. Un gusto premium para adultos, que justifique su lugar en el sector gourmet.": "that has to stand out in the frozen aisle against others in its category. A premium treat for adults that earns its place in the gourmet section.",
    "PROPUESTA": "PROPOSAL", "Un": "A", "producto con historia": "product with a story",
    ", ingredientes recolectados en los valles de Serbia, ilustraciones de su arquitectura junto al bombón y una paleta cálida que": ": ingredients gathered in the valleys of Serbia, illustrations of its architecture next to the bonbon and a warm palette that",
    "transmite tradición y cercanía": "conveys tradition and warmth", ". No se vende solo un bombón, se vende una experiencia sensorial.": ". It's not just a bonbon, it's a sensory experience.",
    "BORDÓ": "BURGUNDY", "MARFIL": "IVORY", "FRAMBUESA": "RASPBERRY", "LAVANDA": "LAVENDER", "PISTACHO": "PISTACHIO",
    "VARIANTES DE SABOR": "FLAVOUR VARIANTS", "Lavanda y Miel / Pistacho Intense, como variantes.": "Lavender & Honey and Intense Pistachio as variants.",
    "Misma estructura": "Same structure", ", un": ", one", "color e ilustración": "colour and illustration", "por sabor para": "per flavour so you can",
    "reconocerlos al instante.": "recognise them instantly.",
    "Este fue un proyecto realizado para la materia de Diseño Gráfico Nivel III - Cátedra Belluccia 2026": "An academic project for Graphic Design Level III – Belluccia chair, 2026",
    "Este fue un proyecto realizado para la materia de Tipografía II - Cátedra Xgaitto 2026": "An academic project for Typography II – Xgaitto chair, 2026",
    "Siguiente proyecto": "Next project", "Proyecto anterior": "Previous project",
    "Bombón Gala sabor frambuesa": "Raspberry Bombón Gala", "Logo Bombón Gala": "Bombón Gala logo",
    "Caja de Bombón Gala en 3D, se puede girar arrastrando": "3D Bombón Gala box, drag to rotate", "Caja sabor lavanda y miel": "Lavender & honey box",
    "Bombón lavanda y miel": "Lavender & honey bonbon", "Caja sabor pistacho intense": "Intense pistachio box", "Bombón pistacho intense": "Intense pistachio bonbon",
    "Dieline desplegado de la caja": "Unfolded box dieline", "Afiche de Bombón Gala en la vidriera del supermercado": "Bombón Gala poster in a supermarket window",
    "Persona eligiendo Bombón Gala en la heladera": "Shopper picking Bombón Gala from the freezer",
    "Diseño y desarrollo completo, arquitectura de la información, interfaz, biblioteca UI de componentes y versión responsive.": "Full design and development, information architecture, interface, UI component library and responsive version.",
    "Crear una web moderna y actual para un oficio tradicional, dejando atrás la estética anticuada del taller de restauración.": "Building a modern, up-to-date website for a traditional craft, leaving behind the dated look of the restoration workshop.",
    "La restauración de piezas históricas hoy pide un enfoque moderno.": "Restoring historic pieces today calls for a modern approach.",
    "El cliente quería dejar atrás la imagen del taller de los 90": "The client wanted to leave behind the image of the 90s workshop",
    ", lleno de polvo y barnices oscuros, con una web fresca que comunique la nueva vida de los muebles.": ", full of dust and dark varnish, with a fresh website that shows the furniture's new life.",
    "Web para una academia de restauración integral de muebles. El contraste entre la pieza antigua y una intervención fresca y moderna.": "A website for a full furniture restoration academy. The contrast between the antique piece and a fresh, modern intervention.",
    "Explorar Raíz": "Explore Raíz", "Entrá al Atlas": "Enter the Atlas", "Una": "A", "interfaz oscura y elegante": "dark, elegant interface",
    "donde el mueble antiguo convive con acentos vibrantes y tipografía contemporánea. La página de detalle explica el Servicio de Restauración Integral, siendo diagnóstico, reparación estructural y rediseño estético.": "where antique furniture meets vibrant accents and contemporary type. The detail page explains the Full Restoration Service: diagnosis, structural repair and aesthetic redesign.",
    "BIBLIOTECA UI": "UI LIBRARY", "Este proyecto es": "This project is", "responsive": "responsive", "y cuenta con una": "and has a",
    "biblioteca UI": "UI library", "donde se muestra el sistema de diseño usado.": "showing the design system behind it.",
    "Herramientas de restauración de muebles": "Furniture restoration tools", "Abrir la web de Raíz (se abre en otra pestaña)": "Open the Raíz website (opens in a new tab)",
    "Cápsula 01 de la web de Raíz": "Capsule 01 from the Raíz website", "Responsive: abrir la web de Raíz en tamaño celular": "Responsive: open the Raíz website at phone size",
    "Abrir la biblioteca UI de Raíz": "Open the Raíz UI library",
    "APP JARDÍN BOTÁNICO": "BOTANICAL GARDEN APP", "Ver prototipo": "View prototype", "Probá la app": "Try the app", "Una app que": "An app that",
    "centraliza mapa, recorridos, agenda y fichas de las plantas": "brings together the map, routes, events and plant profiles",
    ", con una capa lúdica de figuritas coleccionables para que la visita sea una experiencia. El diferencial, reducir el tiempo de búsqueda y la pérdida de actividades.": ", with a playful layer of collectible stickers that turns the visit into an experience. The difference: less time searching and fewer missed activities.",
    "Proyecto grupal · Estudio Prisma · Académico": "Team project · Estudio Prisma · Academic",
    "Coordiné al equipo, hice todas las ilustraciones de la app, diseñé las pantallas de onboarding, home, foro y figuritas, y la presentación completa.": "I led the team, made every illustration in the app, designed the onboarding, home, forum and sticker screens, and the whole presentation.",
    "Coordinar un equipo grande y llegar a un diseño cohesivo, consistente y totalmente responsive.": "Leading a large team to a cohesive, consistent and fully responsive design.",
    "ROL DENTRO": "MY ROLE", "DEL PROYECTO": "IN THE PROJECT", "en este proyecto fue": "in this project was to", "coordinar el equipo": "lead the team",
    "realizar las ilustraciones": "create the illustrations", "de toda la app, diseñar las": "for the whole app, design the", "pantallas del onboarding, home, foro, figuras,": "onboarding, home, forum and sticker screens,",
    "y": "and", "diseñar por completo la presentación": "design the entire presentation",
    "EVENTO EFÍMERO": "EPHEMERAL EVENT",
    "Sistema gráfico audaz y callejero para un torneo de básquet 3x3, skate y fútbol urbano en Villa Crespo, del 14 al 16 de noviembre.": "A bold, street-born graphic system for a 3x3 basketball, skate and street football tournament in Villa Crespo, November 14–16.",
    "Identidad y sistema gráfico completo: vía pública, desplegable, streaming, redes, web, motion y merch.": "Identity and the full graphic system: outdoor, fold-out, streaming, social, web, motion and merch.",
    "Construir un sistema de 12 piezas que transmita el espíritu urbano del evento y genere impacto a primera vista.": "Building a 12-piece system that captures the event's street spirit and makes an impact at first sight.",
    "Desplegable + Aficheta": "Fold-out + Mini poster", "Formato A2": "A2 format", "Plegar": "Fold", "Plegado del desplegable": "Folding of the fold-out",
    "Desplegar": "Unfold", "Ver afiche": "See poster", "El evento se transmitió en vivo": "The event was streamed live", "Redes sociales": "Social media",
    "Promocional": "Promo", "Logo animado": "Animated logo", "Video de espera": "Holding video",
    "Logo animado de Cruce Urbano, versión horizontal": "Cruce Urbano animated logo, horizontal version", "Activar sonido": "Turn sound on", "Silenciar": "Mute",
    "Afiche vial de Cruce Urbano en la vía pública": "Cruce Urbano street sign poster", "Valla publicitaria de Cruce Urbano": "Cruce Urbano billboard",
    "Mupi de Cruce Urbano en la calle": "Cruce Urbano street kiosk poster", "Colectivo ploteado con la gráfica de Cruce Urbano": "Bus wrapped with Cruce Urbano graphics",
    "Desplegable de Cruce Urbano en 3D: se pliega y despliega, y se puede girar arrastrando": "3D Cruce Urbano fold-out: folds, unfolds and rotates when you drag it",
    "Afiche de Cruce Urbano pegado en la calle junto a una cancha": "Cruce Urbano poster pasted on a street next to a court",
    "Overlay de transmisión con entrevistas": "Stream overlay with interviews", "Overlay de inicio de transmisión": "Stream starting overlay",
    "Transmisión en vivo del evento en una notebook": "Live stream of the event on a laptop", "Instagram de Cruce Urbano: cruce.urbano1": "Cruce Urbano on Instagram: cruce.urbano1",
    "Perfil de Instagram de @cruce.urbano1 en un celular": "@cruce.urbano1 Instagram profile on a phone", "Ver en Instagram": "View on Instagram",
    "Publicación de @cruce.urbano1": "Post by @cruce.urbano1", "Pausar": "Pause", "Reproducir": "Play", "Posición del video": "Video position",
    "Photo opportunity de Cruce Urbano en el evento": "Cruce Urbano photo opportunity at the event",
    "Web de Cruce Urbano completa, versión escritorio": "Full Cruce Urbano website, desktop", "Web de Cruce Urbano completa, versión celular": "Full Cruce Urbano website, mobile",
    "Web de Cruce Urbano en una notebook": "Cruce Urbano website on a laptop", "Web de Cruce Urbano en un celular": "Cruce Urbano website on a phone",
    "Merch de Cruce Urbano: remera, gorra, tote bag, skate y más": "Cruce Urbano merch: T-shirt, cap, tote bag, skateboard and more",
    "Revista de": "A magazine about", "tipografía, cultura y diseño": "typography, culture and design",
    ". Cuarenta páginas que recorren los principios de la tipografía, una miscelánea de signos, la fotografía de Chema Madoz y una merienda de locos en el país de las maravillas.": ". Forty pages covering the principles of typography, a miscellany of signs, Chema Madoz's photography and a mad tea party in Wonderland.",
    "Proyecto en dupla · Académico": "Duo project · Academic",
    "Diseñé la tapa y la contratapa, las secciones «Principios fundamentales de la tipografía» y «Alicia en el país de las maravillas», y realicé todas las ilustraciones de esta última.": "I designed the front and back covers and the «First Principles of Typography» and «Alice in Wonderland» sections, and created every illustration in the latter.",
    "Un bookzine combina la permanencia del libro con la libertad de la revista. El desafío fue que cada sección tuviera su propia voz sin perder el hilo común, páginas emparentadas entre sí, sin caer en un sistema rígido.": "A bookzine blends the permanence of a book with the freedom of a magazine. The challenge was giving each section its own voice without losing the common thread, pages that feel related, without falling into a rigid system.",
    "Arrastrá la esquina o hacé clic para pasar de página": "Drag the corner or click to turn the page", "Tapa": "Cover", "Contratapa": "Back cover", "Ampliar": "Enlarge",
    "SUMARIO": "CONTENTS", "El espacio resistente de las letras": "The resilient space of letters", "Ale Firszt · Editorial": "Ale Firszt · Editorial",
    "Principios fundamentales de la tipografía": "First principles of typography", "Contenido fotográfico": "Photo feature",
    "Arca de Noé tipográfica": "A typographic Noah's ark", "Miscelánea de signos y glifos": "A miscellany of signs and glyphs",
    "Alicia en el país de las maravillas": "Alice in Wonderland", "Lewis Carroll · Una merienda de locos": "Lewis Carroll · A mad tea party",
    "DOBLE": "DOUBLE", "PÁGINA": "SPREADS",
    "Una grilla clásica que se rompe con ilustración, glifos a gran escala y la fotografía de Chema Madoz. Cada sección tiene su propio clima de color.": "A classic grid broken up by illustration, large-scale glyphs and Chema Madoz's photography. Each section has its own colour mood.",
    "Acentos diacríticos y símbolos monetarios": "Diacritics and currency symbols", "Accesorios de puntuación": "Punctuation accessories", "Una merienda de locos": "A mad tea party",
    "Proceso": "Process", "LA GRILLA": "THE GRID", "Debajo de cada página hay una": "Under every page there's a", "grilla modular": "modular grid",
    "que sostiene el hilo común entre secciones muy distintas. Arrastrá la línea para ver cómo se apoya el diseño sobre ella.": "that holds the common thread between very different sections. Drag the line to see how the layout sits on it.",
    "Formato": "Format", "A4 · doble página A3": "A4 · A3 spread", "Columnas": "Columns", "10 por página": "10 per page", "Medianil": "Gutter",
    "Módulo": "Module", "7P7p de alto, con línea de base": "7p7 tall, with a baseline grid", "Márgenes": "Margins",
    "Sup. 4P8p · Inf. 5P10p · Ext. 4P8p · Lomo 2P4p": "Top 4p8 · Bottom 5p10 · Outer 4p8 · Inner 2p4", "Principios": "Principles",
    "Ver la grilla con medidas ↗": "See the grid with measurements ↗", "TAPA Y": "COVER &", "CONTRATAPA": "BACK COVER", "El logotipo": "The logotype",
    "dibujado a mano": "drawn by hand", "sobre el bordó de la marca y, atrás, el espécimen de la tipografía que recorre toda la revista.": "over the brand's burgundy and, on the back, a specimen of the typeface used throughout the magazine.",
    "Bordó": "Burgundy", "Violeta": "Violet", "Oliva": "Olive", "Amarillo": "Yellow", "Crema": "Cream", "EQUIPO": "TEAM",
    "Diseño editorial y maquetación:": "Editorial design and layout:", "Fred Cedeño y Valentina Alario.": "Fred Cedeño and Valentina Alario.", "Edición 2026 · FADU, UBA.": "2026 edition · FADU, UBA.",
    "Bookzine en 3D. Pasá las páginas con clic, arrastrando o con las flechas del teclado.": "3D Bookzine. Turn the pages by clicking, dragging or with the arrow keys.",
    "Página anterior": "Previous page", "Página siguiente": "Next page", "Ir a la página": "Go to page", "Elegir doble página": "Choose a spread",
    "Doble página del Bookzine, izquierda": "Bookzine spread, left page", "Doble página del Bookzine, derecha": "Bookzine spread, right page",
    "Mostrar más o menos grilla": "Show more or less of the grid", "Tapa del Bookzine": "Bookzine cover", "Contratapa del Bookzine con el espécimen tipográfico": "Bookzine back cover with the type specimen",
    "Proyectos · Fred Cedeño · Diseñador gráfico": "Projects · Fred Cedeño · Graphic designer", "Cerrar": "Close",
    "Alicia": "Alice", "Arca de Noé": "Noah's ark", "Empecé a dar clases como docente auxiliar en la cátedra Wainhaus, Nivel I de Morfología.": "I started teaching as an assistant in the Wainhaus chair, Morphology Level I."
  };
  /* Frases con partes variables */
  const PATRONES = [
    [/^Presentación App Jardín Botánico, diapositiva (\d+) de (\d+)$/, "Botanical Garden App presentation, slide $1 of $2"],
    [/^Siguiente proyecto: (.+)$/, "Next project: $1"], [/^Proyecto anterior: (.+)$/, "Previous project: $1"],
    [/^Portada de (.+)$/, "$1 cover"], [/^(.+) · Fred$/, (m, a) => `${EN[a] || a} · Fred`],
    [/^Páginas (\d+) – (\d+) de (\d+)$/, "Pages $1 – $2 of $3"], [/^Bookzine, (.+)$/, "Bookzine, $1"],
    [/^(.+), página (izquierda|derecha)$/, (m, a, b) => `${T(a)}, ${b === "izquierda" ? "left" : "right"} page`]
  ];
  const T = s => {
    if (window.IDIOMA !== "en" || !s) return s;
    const k = s.trim().replace(/\s+/g, " "), antes = s.match(/^\s*/)[0], despues = s.match(/\s*$/)[0];   // ignora espacios dobles
    if (EN[k]) return antes + EN[k] + despues;
    for (const [re, en] of PATRONES) if (re.test(k)) return antes + k.replace(re, en) + despues;
    return s;
  };
  window.T = T;
  /* Traduce todo lo que haya dentro de un elemento (textos y atributos) */
  window.traducir = (raiz = document.body) => {
    if (window.IDIOMA !== "en") return;
    const w = document.createTreeWalker(raiz, NodeFilter.SHOW_TEXT); let n;
    while ((n = w.nextNode())) { if (n.parentElement && n.parentElement.closest("script,style")) continue; const t = T(n.nodeValue); if (t !== n.nodeValue) n.nodeValue = t; }
    raiz.querySelectorAll("[alt],[aria-label],[title],[data-hover],[data-nombre]").forEach(e => ["alt", "aria-label", "title", "data-hover", "data-nombre"].forEach(a => { const v = e.getAttribute(a); if (v) { const t = T(v); if (t !== v) e.setAttribute(a, t); } }));
    document.title = T(document.title);
  };
})();
