/* Tour 360 da Vista do Lago: ambientes, nomes e ligações.
   p = altura inicial. b = quantas fotos do banheiro (pasta banheiros/).
   v = posição escolhida no editor, vale sempre.
   y = direção inicial (graus). links: [destino, direção, altura, e se houver: direção e altura ao chegar daquele destino]. Direção 0 = centro da foto. */
window.TOUR = {
  start: "pier",
  groups: [
    { id: "lodge", name: { pt: "Pousada", en: "The lodge", es: "El lodge" },
      scenes: ["pier","recepcao","restaurante","salao","mesas","varanda","mirante","redario","passarela"] },
    { id: "bungalows", name: { pt: "Bangalôs", en: "Bungalows", es: "Bungalós" },
      scenes: ["amor","caminho","vitoria-varanda","vitoria","passarela-fe","fe","passarela-sonho","sonho-varanda","sonho","mata-1","mata-2","passarela-esperanca","esperanca-varanda","esperanca","passarela-conquista","conquista","prosperidade-varanda","prosperidade"] },
    { id: "community", name: { pt: "Comunidade", en: "Community", es: "Comunidad" },
      scenes: ["gramado","capela","praca","escola","quelonios","casas","rua","rua-2","ponte","campinho","acajatuba","artesanato","porto","jardim","beira-rio","campo","orla"] }
  ],
  scenes: {
    "pier": { f: 21, y: -143, p: -6, v: 1, n: { pt: "Píer", en: "Pier", es: "Muelle" }, links: [["recepcao",-140,-19]] },
    "recepcao": { f: 20, y: -53, p: 8, v: 1, n: { pt: "Recepção", en: "Reception", es: "Recepción" }, links: [["pier",126,-28],["restaurante",-132,-18],["varanda",-93,-5],["passarela",20,-14],["redario",35,-16]] },
    "restaurante": { f: 18, y: 23, p: -17, v: 1, n: { pt: "Bar e restaurante", en: "Bar and restaurant", es: "Bar y restaurante" }, links: [["recepcao",89,-8],["salao",-168,-14],["gramado",-45,-8]] },
    "salao": { f: 19, y: -163, p: -20, v: 1, n: { pt: "Salão do restaurante", en: "Dining room", es: "Comedor" }, links: [["restaurante",14,-14],["mesas",-166,-12]] },
    "mesas": { f: 42, y: 134, p: -29, v: 1, n: { pt: "Mesas com vista para o rio", en: "Riverside tables", es: "Mesas con vista al río" }, links: [["salao",23,-6]] },
    "varanda": { f: 43, y: -76, p: -1, v: 1, n: { pt: "Varanda dos bangalôs Amor e Paz", en: "Amor and Paz veranda", es: "Terraza de los bungalós Amor y Paz" }, links: [["amor",97,-4],["recepcao",-34,-8]] },
    "mirante": { f: 22, y: -171, p: -5, v: 1, n: { pt: "Deck da árvore", en: "Tree deck", es: "Deck del árbol" }, links: [["redario",57,-10]] },
    "redario": { f: 23, y: 70, v: 1, n: { pt: "Redário", en: "Hammock deck", es: "Área de hamacas" }, links: [["mirante",45,-6],["recepcao",91,-7]] },
    "passarela": { f: 24, y: -55, n: { pt: "Passarela", en: "Walkway", es: "Pasarela" }, links: [["recepcao",118,-8],["caminho",-62,-8]] },

    "amor": { f: 44, y: -26, p: -32, v: 1, b: 2, n: { pt: "Bangalô Amor", en: "Amor bungalow", es: "Bungaló Amor" }, links: [["varanda",88,-6]] },
    "caminho": { f: 25, y: -130, n: { pt: "Caminho dos bangalôs", en: "Path to the bungalows", es: "Camino a los bungalós" }, links: [["passarela",90,-8],["vitoria-varanda",-175,-8],["passarela-fe",-93,-8]] },
    "vitoria-varanda": { f: 26, y: 50, n: { pt: "Varanda do Vitória", en: "Vitória porch", es: "Porche del Vitória" }, links: [["vitoria",38,-6],["caminho",-115,-10]] },
    "vitoria": { f: 27, y: -112, p: -18, b: 1, n: { pt: "Bangalô Vitória", en: "Vitória bungalow", es: "Bungaló Vitória" }, links: [["vitoria-varanda",-6,-6]] },
    "passarela-fe": { f: 28, y: 60, n: { pt: "Em frente ao Fé", en: "Outside Fé", es: "Frente al Fé" }, links: [["caminho",-14,-8],["fe",79,-4],["passarela-sonho",157,-8]] },
    "fe": { f: 29, y: 60, p: -18, b: 1, n: { pt: "Bangalô Fé", en: "Fé bungalow", es: "Bungaló Fé" }, links: [["passarela-fe",-60,-6]] },
    "passarela-sonho": { f: 30, y: 10, n: { pt: "Em frente ao Sonho", en: "Outside Sonho", es: "Frente al Sonho" }, links: [["passarela-fe",-35,-8],["sonho-varanda",-152,-8],["mata-1",128,-8]] },
    "sonho-varanda": { f: 31, y: -30, n: { pt: "Varanda do Sonho", en: "Sonho porch", es: "Porche del Sonho" }, links: [["passarela-sonho",-52,-12],["sonho",162,-6]] },
    "sonho": { f: 32, y: -15, p: -18, b: 2, n: { pt: "Bangalô Sonho", en: "Sonho bungalow", es: "Bungaló Sonho" }, links: [["sonho-varanda",-150,-6]] },
    "mata-1": { f: 33, y: -45, n: { pt: "Passarela na mata", en: "Forest walkway", es: "Pasarela en la selva" }, links: [["passarela-sonho",140,-8],["mata-2",-49,-8]] },
    "mata-2": { f: 34, y: -14, n: { pt: "Entre as árvores", en: "Among the trees", es: "Entre los árboles" }, links: [["mata-1",178,-8],["passarela-esperanca",-14,-8]] },
    "passarela-esperanca": { f: 35, y: -15, n: { pt: "Em frente ao Esperança", en: "Outside Esperança", es: "Frente al Esperança" }, links: [["mata-2",161,-8],["esperanca-varanda",22,-10],["passarela-conquista",-80,-8]] },
    "esperanca-varanda": { f: 36, y: 110, n: { pt: "Varanda do Esperança", en: "Esperança porch", es: "Porche del Esperança" }, links: [["esperanca",151,-6],["passarela-esperanca",-30,-14]] },
    "esperanca": { f: 37, y: 15, p: -18, b: 2, n: { pt: "Bangalô Esperança", en: "Esperança bungalow", es: "Bungaló Esperança" }, links: [["esperanca-varanda",120,-6]] },
    "passarela-conquista": { f: 38, y: 110, n: { pt: "Em frente ao Conquista", en: "Outside Conquista", es: "Frente al Conquista" }, links: [["passarela-esperanca",-121,-8],["conquista",144,-4],["prosperidade-varanda",81,-8]] },
    "conquista": { f: 39, y: -120, p: -18, b: 1, n: { pt: "Bangalô Conquista", en: "Conquista bungalow", es: "Bungaló Conquista" }, links: [["passarela-conquista",117,-6]] },
    "prosperidade-varanda": { f: 40, y: -30, n: { pt: "Varanda do Prosperidade", en: "Prosperidade porch", es: "Porche del Prosperidade" }, links: [["passarela-conquista",102,-12],["prosperidade",-64,-6]] },
    "prosperidade": { f: 41, y: 55, p: -18, b: 2, n: { pt: "Bangalô Prosperidade", en: "Prosperidade bungalow", es: "Bungaló Prosperidade" }, links: [["prosperidade-varanda",-38,-6]] },

    "gramado": { f: 17, y: -65, n: { pt: "Gramado da pousada", en: "Lawn by the lodge", es: "Césped junto al lodge" }, links: [["restaurante",-15,-6],["capela",-91,-1],["praca",172,-6]] },
    "capela": { f: 16, y: -20, n: { pt: "Capela", en: "Chapel", es: "Capilla" }, links: [["gramado",158,-6]] },
    "praca": { f: 15, y: -75, n: { pt: "Gramado da comunidade", en: "Community green", es: "Zona verde de la comunidad" }, links: [["gramado",-60,-6],["escola",100,-4]] },
    "escola": { f: 13, y: 130, n: { pt: "Escola", en: "School", es: "Escuela" }, links: [["praca",-94,-4],["quelonios",-148,-4],["casas",60,-6]] },
    "quelonios": { f: 14, y: -75, n: { pt: "Projeto Quelônios", en: "Turtle project", es: "Proyecto Quelonios" }, links: [["escola",155,-4]] },
    "casas": { f: 12, y: 50, n: { pt: "Casas coloridas", en: "Colorful houses", es: "Casas de colores" }, links: [["escola",146,-6],["rua",-36,-6]] },
    "rua": { f: 9, y: -40, n: { pt: "Rua de grama", en: "Grass lane", es: "Calle de hierba" }, links: [["casas",84,-6],["rua-2",-8,-6],["campinho",-133,-6]] },
    "rua-2": { f: 10, y: 20, n: { pt: "Casas e jardins", en: "Homes and gardens", es: "Casas y jardines" }, links: [["rua",-107,-6]] },
    "ponte": { f: 11, y: -34, n: { pt: "Ponte sobre o igarapé", en: "Footbridge over the creek", es: "Puente sobre el igarapé" }, links: [["rua",145,-10],["campinho",-34,-10]] },
    "campinho": { f: 8, y: 20, n: { pt: "Campinho de vôlei", en: "Volleyball court", es: "Cancha de voleibol" }, links: [["rua",-125,-6],["acajatuba",80,-6]] },
    "acajatuba": { f: 5, y: -50, n: { pt: "Vila de Acajatuba", en: "Acajatuba village", es: "Pueblo de Acajatuba" }, links: [["campinho",18,-6],["artesanato",-60,-6],["porto",88,-4],["jardim",-150,-6]] },
    "artesanato": { f: 6, y: 80, n: { pt: "Loja de artesanato", en: "Craft shop", es: "Tienda de artesanía" }, links: [["acajatuba",-96,-6]] },
    "porto": { f: 7, y: -20, n: { pt: "Porto de Acajatuba", en: "Acajatuba landing", es: "Embarcadero de Acajatuba" }, links: [["acajatuba",-17,-8]] },
    "jardim": { f: 4, y: 90, n: { pt: "Jardins da vila", en: "Village gardens", es: "Jardines del pueblo" }, links: [["acajatuba",7,-6],["beira-rio",177,-6]] },
    "beira-rio": { f: 3, y: 0, n: { pt: "Beira do rio", en: "Riverside", es: "Orilla del río" }, links: [["jardim",-60,-6],["campo",100,-6]] },
    "campo": { f: 2, y: 20, n: { pt: "Campo de futebol", en: "Soccer field", es: "Campo de fútbol" }, links: [["beira-rio",101,-6],["orla",-94,-4]] },
    "orla": { f: 1, y: -60, n: { pt: "Orla", en: "Waterfront", es: "Paseo junto al río" }, links: [["campo",122,-6]] }
  },
  text: {
    en: { title: "360° Tour | Vista do Lago Jungle Lodge", back: "Back to site", book: "Book now", bookUrl: "https://hotels.cloudbeds.com/en/reservation/o94fsy/?currency=brl", hint: "Drag to look around. Tap an arrow to move.", zin: "Zoom in", zout: "Zoom out", full: "Full screen", hide: "Hide menu", show: "Show menu", bath: "See bathroom", bathOf: "Bathroom", close: "Close", go: "Go to", load: "Loading…", err: "This photo didn't load. Check your connection and try again.", retry: "Try again", nogl: "Your browser can't show 360° photos. Try an updated version of Chrome, Safari or Edge." },
    pt: { title: "Tour 360° | Vista do Lago Jungle Lodge", back: "Voltar ao site", book: "Reservar", bookUrl: "https://hotels.cloudbeds.com/pt-br/reservas/o94fsy/?currency=brl", hint: "Arraste para olhar em volta. Toque nas setas para andar.", zin: "Aproximar", zout: "Afastar", full: "Tela cheia", hide: "Esconder menu", show: "Mostrar menu", bath: "Ver banheiro", bathOf: "Banheiro", close: "Fechar", go: "Ir para", load: "Carregando…", err: "Esta foto não carregou. Confira sua internet e tente de novo.", retry: "Tentar de novo", nogl: "Seu navegador não mostra fotos 360°. Tente uma versão atualizada do Chrome, Safari ou Edge." },
    es: { title: "Tour 360° | Vista do Lago Jungle Lodge", back: "Volver al sitio", book: "Reservar", bookUrl: "https://hotels.cloudbeds.com/es/reservas/o94fsy/?currency=brl", hint: "Arrastra para mirar alrededor. Toca las flechas para avanzar.", zin: "Acercar", zout: "Alejar", full: "Pantalla completa", hide: "Ocultar menú", show: "Mostrar menú", bath: "Ver baño", bathOf: "Baño", close: "Cerrar", go: "Ir a", load: "Cargando…", err: "Esta foto no se ha cargado. Revisa tu conexión e inténtalo de nuevo.", retry: "Reintentar", nogl: "Tu navegador no puede mostrar fotos 360°. Prueba con una versión actualizada de Chrome, Safari o Edge." }
  }
};
