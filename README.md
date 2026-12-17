# Bingo cultural · Generador de cartrons

Eina web per generar cartrons de bingo de temàtica cultural i descarregar-los en PDF per imprimir.
Un projecte d'**Adhoc Cultura** amb la imatge d'**Adhoc Menester**.

**Fes-la servir:** https://adhoc-cultura.github.io/Bingo-Cultural/
**Versió interactiva per jugar des del mòbil:** https://adhoc-cultura.github.io/Bingo-Cultural-Interactiu/

## Què fa

- Sis temàtiques de partida: Reunions, Visita al museu, Jornada o congrés, Taller participatiu, Inauguració i Convocatòries.
- Tots els textos són editables: títol, instruccions, premis per línia i per bingo, caselles, franja BONUS i bonus track.
- Graelles de 3 × 3, 4 × 4 o 5 × 5.
- Caselles lliures amb el logo del bingo: 2, 3 o 4 segons la mida, col·locades a l'atzar sense que dues coincideixin en cap fila, columna ni diagonal.
- D'1 a 120 cartrons, cadascun amb les caselles en un ordre diferent.
- Paper A5 o A4, 1 o 2 cartrons per pàgina, en color o en blanc i negre.
- Color d'accent segons els cinc dominis del Menester: OBRIR, CONNECTAR, COCREAR, EXPERIMENTAR i ARRELAR.
- El PDF es genera al navegador. No s'envia cap dada enlloc i funciona sense connexió un cop carregada.

## Estructura

```
index.html        L'eina (HTML, CSS i JavaScript en un sol fitxer)
temes.js          Temàtiques i paleta del Menester (compartit amb la versió interactiva)
lib/              jsPDF 2.5.1, per generar el PDF
fonts/            Montserrat i Anton (subconjunt llatí) i les seves llicències OFL
img/              Logos d'Adhoc Cultura i d'Adhoc Menester
```

## Afegir o editar temàtiques

Obre `temes.js`, copia un bloc sencer, canvia-li la clau (per exemple `"biblioteca"`) i edita els textos.
Convé posar-hi almenys tantes frases com caselles amb text tingui el cartró (13 per a un 4 × 4, 21 per a un 5 × 5).
Si vols que la temàtica nova surti també a la versió interactiva, copia el mateix `temes.js` a l'altre repositori.

## Publicar-la amb GitHub Pages

1. Puja el contingut d'aquesta carpeta a l'arrel del repositori.
2. A **Settings › Pages**, tria *Deploy from a branch*, branca `main` i carpeta `/ (root)`.
3. En un parell de minuts l'eina és a `https://<organització>.github.io/<repositori>/`.

El botó «Obre la versió interactiva» porta la temàtica i la mida triades (`?tema=reunions&mida=4`). Si el repositori de la versió interactiva té un altre nom, canvia la constant `URL_INTERACTIU` a `index.html`.

## Provar-la en local

Les tipografies es carreguen amb `fetch`, i per això cal obrir-la amb un servidor local:

```
python3 -m http.server
```

i després visita http://localhost:8000.

## Crèdits i llicències

- Disseny i continguts: Adhoc Cultura. Els logos d'Adhoc Cultura i d'Adhoc Menester són d'Adhoc Cultura.
- [jsPDF](https://github.com/parallax/jsPDF), llicència MIT.
- [Montserrat](https://github.com/JulietaUla/Montserrat) i [Anton](https://github.com/googlefonts/AntonFont), SIL Open Font License 1.1.
