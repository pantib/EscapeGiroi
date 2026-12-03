# Operació Giroi Verd — Escape Room Educatiu (6è de Primària)

Videojoc educatiu tipus *Escape Room* ambientat a l'**Escola Giroi**, dissenyat per a alumnat de **6è de primària** i alineat amb el **Currículum del Departament d'Educació de Catalunya (Decret 175/2022)**.

## Argument
Una avaria al sistema de reciclatge i ventilació del laboratori ha alliberat un núvol de microplàstics i gasos contaminants que posa en perill l'hort escolar, l'aigua i les aules de l'Escola Giroi. La **Brigada Eco-Giroi** té 45 minuts per superar 6 sales amb reptes de **Matemàtiques**, **Llengua Catalana** i **Lògica**, aconseguir les 6 claus digitals i activar el **Purificador Central**.

## Com jugar
1. Obre el fitxer `index.html` amb qualsevol navegador web modern (Chrome, Firefox, Edge, Safari) — no cal connexió a internet ni instal·lar res.
2. També pots servir-lo localment amb qualsevol servidor HTTP (p. ex. `npx serve .` o `python -m http.server`).
3. Introdueix el nom del teu equip o nom d'alumne/a i comença la missió.

## Continguts curriculars treballats (6è de Primària - Catalunya)
- **Sala 1 · L'Hort Escolar (Matemàtiques):** Percentatges, fraccions equivalents, proporcionalitat directa i canvi d'unitats de capacitat (L / mL).
- **Sala 2 · La Biblioteca i Ràdio Giroi (Llengua Catalana):** Ortografia (accents diacrítics, `b/v`, `s/ss/c/ç`, `h`), comprensió lectora i cohesió textual.
- **Sala 3 · El Laboratori de Ciències (Lògica):** Raonament deductiu mitjançant restriccions lògiques (taula de veritat / deducció d'eliminació).
- **Sala 4 · La Teulada Solar (Matemàtiques):** Geometria (àrea i perímetre de rectangles i triangles compostos) i jerarquia d'operacions.
- **Sala 5 · L'Aula de 6è (Llengua Catalana):** Morfologia i sintaxi (temps verbals, categories gramaticals, subjecte i predicat) i lèxic mediambiental.
- **Sala 6 · La Central de Control (Lògica i Síntesi):** Sèries numèriques i lògica de portes/interruptors + assemblatge del Codi Mestre.

## Estructura del projecte
- `index.html` — Interfície principal del joc.
- `css/styles.css` — Estils visuals, tema eco-tecnològic, animacions i disseny responsiu.
- `js/challenges.js` — Dades dels 6 reptes, pistes i motor de validació automàtica.
- `js/audio.js` — Efectes de so sintetitzats amb Web Audio API (sense fitxers externs).
- `js/app.js` — Controlador del joc, temporitzador, progrés, inventari de claus i certificat final.
- `tests/validate.test.js` — Proves automatitzades amb Node.js per verificar totes les validacions.
