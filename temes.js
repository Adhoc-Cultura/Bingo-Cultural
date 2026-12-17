/* Bingo cultural · Adhoc Cultura · Adhoc Menester
   Temàtiques i paleta compartides pel generador de PDF i per la versió interactiva.
   Per afegir una temàtica nova, copia un bloc, canvia-li la clau i edita els textos. */

window.MENESTER = {
  groc: "#FFD600", negre: "#1a1a1a", fons: "#FDFBF5", oliva: "#7a6e00", gris: "#c8c8c8",
  dominis: {
    OBRIR: "#2E7D5B", CONNECTAR: "#2B5B87", COCREAR: "#B8901F", EXPERIMENTAR: "#E1671F", ARRELAR: "#B23A34"
  }
};

window.BINGO_TEMES = {
  "reunions": {
    "label": "Reunions",
    "domini": "CONNECTAR",
    "title": "BINGO DE REUNIONS",
    "intro": "Marca una casella cada vegada que passi.",
    "linia": "Si fas línia, cafè.",
    "bingo": "Si fas bingo… potser tenim un problema organitzatiu.",
    "bonus": "BONUS: si una reunió acaba abans d’hora, no inventeu més feina. Aprofiteu per crear vincles.",
    "items": [
      "«Això ho hauríem de parlar amb més calma»",
      "Algú arriba tard",
      "«Fem una ronda ràpida» que dura 40 minuts",
      "Ningú sap ben bé per què som aquí",
      "«Això ja ho vam parlar»",
      "Apareix un tema que no era a l’ordre del dia",
      "Podria haver estat un correu",
      "«Qui s’encarrega d’això?» + silenci",
      "Es crea un grup de WhatsApp",
      "«Ho deixem per a la propera reunió»",
      "Algú diu «sinergies»",
      "Acabes amb més feina de la que tenies",
      "«Només ens queden cinc minuts»",
      "Es proposa crear una comissió",
      "Algú comparteix pantalla i no troba el document",
      "Sorprenentment, hem pres una decisió",
      "«Em sentiu?»",
      "Algú parla amb el micro tancat",
      "«Ho pengem al Drive»",
      "Algú diu «transversal»",
      "Ningú s’ofereix per fer l’acta",
      "«Una cosa ràpida» que dura vint minuts",
      "Les galetes s’acaben en cinc minuts",
      "Es convoca una reunió per preparar la reunió"
    ],
    "trackTitle": "Bonus track",
    "track": [
      "Hem començat puntuals",
      "Hem acabat abans d’hora",
      "Tothom sabia què havia de fer després",
      "No hem convocat una altra reunió"
    ],
    "trackEnd": "Si marques les quatre: feu-vos una foto. Potser no tornarà a passar."
  },
  "museu": {
    "label": "Visita al museu",
    "domini": "ARRELAR",
    "title": "BINGO DEL MUSEU",
    "intro": "Marca una casella cada vegada que ho vegis o ho sentis.",
    "linia": "Si fas línia, una postal.",
    "bingo": "Si fas bingo, et toca fer de guia.",
    "bonus": "BONUS: tria una obra que no t’agradi i explica-li a algú per què. Potser canvies d’opinió.",
    "items": [
      "Algú diu «això ho podria fer el meu fill»",
      "Un vigilant de sala et mira fixament",
      "Selfie davant de l’obra més famosa",
      "Algú llegeix totes les cartel·les",
      "Algú passa de llarg sense llegir cap cartel·la",
      "Un grup escolar passa corrents",
      "Et perds buscant la sortida",
      "L’obra que volies veure és en préstec",
      "La botiga és més gran que la sala",
      "L’audioguia té més pistes que la sala",
      "Una cadira que resulta ser obra d’art",
      "Un banc on tothom vol seure",
      "«Prohibit fer fotos» i tothom en fa",
      "Algú confon un radiador amb una instal·lació",
      "La visita guiada s’allarga",
      "Un infant fa la millor pregunta del dia",
      "Algú diu «l’he vist en un llibre»",
      "El cafè val més que l’entrada",
      "Una sala buida només per a tu",
      "Algú camina enrere per mirar un quadre i xoca",
      "Un QR que no funciona",
      "La pantalla interactiva està apagada",
      "Algú s’apropa massa i sona una alarma",
      "Discussió sobre si és art o no"
    ],
    "trackTitle": "Bonus track",
    "track": [
      "Has llegit el text de sala sencer",
      "Has parlat amb l’equip del museu",
      "Has tornat a veure una obra per segona vegada",
      "Has sortit amb una pregunta nova"
    ],
    "trackEnd": "Si marques les quatre: torna-hi amb algú que no hi hagi estat mai."
  },
  "jornada": {
    "label": "Jornada o congrés",
    "domini": "OBRIR",
    "title": "BINGO DE JORNADA CULTURAL",
    "intro": "Marca una casella cada vegada que passi.",
    "linia": "Si fas línia, segon cafè.",
    "bingo": "Si fas bingo, et toca moderar la taula rodona.",
    "bonus": "BONUS: parla amb algú que no coneixies a la pausa. És el millor del programa.",
    "items": [
      "El wifi té una contrasenya impossible",
      "Algú diu «ecosistema»",
      "Una ponència s’allarga i es menja el cafè",
      "«Més que una pregunta, és un comentari…»",
      "La teva acreditació té el nom mal escrit",
      "El projector no reconeix l’ordinador",
      "Algú cita els drets culturals",
      "Algú diu «posar en valor»",
      "Tothom fotografia la mateixa diapositiva",
      "Networking a la cua del cafè",
      "Apareix un mapa d’agents",
      "Algú diu «innovació social»",
      "El micròfon fa acoblament",
      "La traducció simultània va amb retard",
      "Es recomana un llibre que ningú ha llegit",
      "Algú marxa abans «per agafar el tren»",
      "L’última ponència té mitja sala",
      "Un ponent llegeix les diapositives",
      "Hi ha una dinàmica i tothom s’ha d’aixecar",
      "Surt la paraula «governança»",
      "Surt la paraula «comunitat» deu vegades",
      "Algú porta la bossa d’un altre congrés",
      "Algú diu «com deia l’anterior ponent»",
      "Es demana que pugem les diapositives al web"
    ],
    "trackTitle": "Bonus track",
    "track": [
      "La jornada ha començat a l’hora",
      "Hi ha hagut temps per a preguntes",
      "T’emportes un contacte nou",
      "T’emportes una idea aplicable dilluns"
    ],
    "trackEnd": "Si marques les quatre: escriu a l’organització per donar-los les gràcies."
  },
  "taller": {
    "label": "Taller participatiu",
    "domini": "COCREAR",
    "title": "BINGO DEL TALLER PARTICIPATIU",
    "intro": "Marca una casella cada vegada que passi.",
    "linia": "Si fas línia, tria el color de post-it.",
    "bingo": "Si fas bingo, et toca la posada en comú.",
    "bonus": "BONUS: escolta una idea que no comparteixes fins al final. Després construeix-hi a sobre.",
    "items": [
      "Hi ha post-its de cinc colors",
      "Algú escriu massa petit al post-it",
      "Dinàmica per trencar el gel",
      "Algú diu «jo no sóc creatiu» i ho és",
      "Un grup acaba molt abans",
      "Un altre grup necessita més temps",
      "El retolador s’ha assecat",
      "Paper continu a la paret",
      "Votació amb gomets",
      "Algú fotografia tots els panells",
      "«Aquí no hi ha idees dolentes»",
      "Algú proposa prototipar",
      "Algú fa un dibuix boníssim",
      "S’acaba el temps en plena posada en comú",
      "Surt una idea que ningú esperava",
      "La facilitadora diu «anem tancant»",
      "Hi ha un aparcament d’idees",
      "Les cadires es posen en cercle",
      "Algú diu «cocrear»",
      "Algú demana les conclusions en PDF",
      "Ronda final amb una paraula",
      "Algú agafa el retolador i ja no el deixa",
      "Es formen grups per colors",
      "Es parla del «què» i del «com»"
    ],
    "trackTitle": "Bonus track",
    "track": [
      "Ha parlat tothom com a mínim una vegada",
      "Hem acabat a l’hora",
      "Hem decidit el pas següent",
      "Sabem qui recull els resultats"
    ],
    "trackEnd": "Si marques les quatre: compartiu-ho amb l’equip. Això és una bona pràctica."
  },
  "inauguracio": {
    "label": "Inauguració",
    "domini": "EXPERIMENTAR",
    "title": "BINGO D’INAUGURACIÓ",
    "intro": "Marca una casella cada vegada que passi.",
    "linia": "Si fas línia, una copa.",
    "bingo": "Si fas bingo, saluda l’artista.",
    "bonus": "BONUS: mira una obra durant dos minuts seguits abans d’anar al pica-pica.",
    "items": [
      "Els parlaments s’allarguen",
      "L’autoritat arriba tard",
      "Algú diu «molt interessant» sense mirar res",
      "El vi s’acaba aviat",
      "Tothom mira el pica-pica i poca gent les obres",
      "Un cable visible al mig de la sala",
      "La cartel·la té una errata",
      "Algú pregunta si l’obra està acabada",
      "Algú es fa una foto amb l’artista",
      "La comissària explica el concepte",
      "Algú diu «diàleg entre peces»",
      "La música ambient massa alta",
      "El fotògraf de premsa és a tot arreu",
      "Et trobes un excompany de feina",
      "Una obra amb un punt vermell",
      "Algú pregunta si hi ha catàleg",
      "Els parlaments no se senten des del fons",
      "Un infant corre per la sala",
      "Una obra que fa soroll",
      "Es talla una cinta",
      "Algú pregunta «fins quan es pot veure?»",
      "Algú parla de «l’espai expositiu»",
      "Algú arriba quan ja s’acaba",
      "Aplaudiment general sense saber per què"
    ],
    "trackTitle": "Bonus track",
    "track": [
      "Has parlat amb l’artista",
      "Has llegit el full de sala",
      "Has tornat a una obra per segona vegada",
      "Has convidat algú a tornar-hi"
    ],
    "trackEnd": "Si marques les quatre: ets públic de primera."
  },
  "convocatories": {
    "label": "Convocatòries",
    "domini": "CONNECTAR",
    "title": "BINGO DE CONVOCATÒRIES",
    "intro": "Marca una casella cada vegada que passi.",
    "linia": "Si fas línia, xocolata.",
    "bingo": "Si fas bingo, presenta-la tu.",
    "bonus": "BONUS: si l’entregueu un dia abans del termini, celebreu-ho. És un fet històric.",
    "items": [
      "La sessió del formulari caduca",
      "El certificat digital falla",
      "Algú diu «impacte» deu vegades",
      "Les bases tenen 60 pàgines",
      "Falta un annex que ningú troba",
      "«Indicadors mesurables»",
      "El pressupost no quadra per un cèntim",
      "El PDF pesa massa per pujar-lo",
      "Es demana una carta de suport a última hora",
      "«Això és elegible?»",
      "Apareix una FAQ nova el darrer dia",
      "Algú diu «valor afegit»",
      "Reescrivim el resum per tercera vegada",
      "Un Gantt impossible",
      "Ens passem del límit per tres caràcters",
      "Algú confon objectiu general i específic",
      "Un soci envia els documents tard",
      "Es presenta a les 23:59",
      "Ningú recorda la contrasenya del portal",
      "Cal justificar una despesa de 4 €",
      "La resolució surt en ple agost",
      "Algú diu «escalabilitat»",
      "El portal només funciona amb un navegador",
      "Es canvia el títol del projecte l’últim dia"
    ],
    "trackTitle": "Bonus track",
    "track": [
      "Hem llegit les bases senceres",
      "Hem repartit les tasques el primer dia",
      "Hem presentat abans de l’últim dia",
      "Hem guardat totes les versions"
    ],
    "trackEnd": "Si marques les quatre: escriviu el manual per a la propera vegada."
  }
};

/* Caselles lliures: quantes n'hi ha segons la mida del cartró. */
window.BINGO_LLIURES = { 3: 2, 4: 3, 5: 4 };

/* Tria a l'atzar k posicions d'una graella N × N sense que dues comparteixin
   fila, columna o diagonal principal. r és una funció d'atzar que torna [0, 1). */
window.posicionsLliures = function(N, k, r){
  for(let intent = 0; intent < 500; intent++){
    const files = [...Array(N).keys()], cols = [...Array(N).keys()];
    for(const a of [files, cols]) for(let i = a.length-1; i > 0; i--){ const j = Math.floor(r()*(i+1)); [a[i], a[j]] = [a[j], a[i]]; }
    const p = files.slice(0, k).map((f, i) => [f, cols[i]]);
    const diag = p.filter(([f, c]) => f === c).length, anti = p.filter(([f, c]) => f + c === N-1).length;
    if(diag <= 1 && anti <= 1) return p.map(([f, c]) => f*N + c).sort((a, b) => a - b);
  }
  return [];
};
