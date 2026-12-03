(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.GiroiChallenges = factory();
  }
})(typeof self !== 'undefined' ? self : this, function () {
  function normalizeNumber(val) {
    if (val === undefined || val === null) return NaN;
    const cleaned = String(val).trim().replace(',', '.');
    if (cleaned === '') return NaN;
    return Number(cleaned);
  }

  function normalizeCode(val) {
    if (val === undefined || val === null) return '';
    return String(val)
      .toUpperCase()
      .replace(/[\s\-_]+/g, '');
  }

  const ROOMS = [
    {
      id: 1,
      codeFragment: '35',
      title: "Sala 1: L'Aula Faig (Origen de la fuita)",
      shortTitle: "L'Aula Faig",
      subject: 'Matemàtiques',
      subjectClass: 'badge-math',
      curriculumTag: 'Decret 175/2022 · Percentatges, fraccions i proporcionalitat',
      illustration: `
        <svg viewBox="0 0 420 120" aria-hidden="true">
          <rect width="420" height="120" fill="#0f2936" rx="10"/>
          <rect x="35" y="25" width="75" height="75" rx="8" fill="#1e3a5f" stroke="#38bdf8" stroke-width="2"/>
          <rect x="39" y="50" width="67" height="46" rx="4" fill="#0284c7" opacity="0.7"/>
          <text x="72" y="42" text-anchor="middle" fill="#bae6fd" font-size="11" font-weight="bold">400 L</text>
          <path d="M125 65 H175" stroke="#34d399" stroke-width="3" stroke-dasharray="5 3"/>
          <rect x="190" y="38" width="195" height="62" rx="6" fill="#064e3b" stroke="#10b981" stroke-width="2"/>
          <rect x="210" y="50" width="35" height="22" rx="3" fill="#34d399" opacity="0.8"/>
          <rect x="270" y="50" width="35" height="22" rx="3" fill="#34d399" opacity="0.8"/>
          <rect x="330" y="50" width="35" height="22" rx="3" fill="#34d399" opacity="0.8"/>
          <text x="287" y="90" text-anchor="middle" fill="#a7f3d0" font-size="11" font-weight="bold">AULA FAIG · CLIMATITZACIÓ</text>
        </svg>
      `,
      narrative:
        "El dipòsit del sistema de climatització de <strong>l'aula Faig</strong> conté <strong>400 litres</strong> d'aigua contaminada amb microplàstics. Si no el netegem, el conducte escamparà la pol·lució a la resta d'aules!",
      questions: [
        {
          id: 'q1_pct',
          type: 'number',
          label: "1) El <strong>35%</strong> dels 400 litres s'ha de filtrar primer. Quants litres són?",
          unit: 'litres',
          placeholder: 'Ex: 120',
          expected: 140
        },
        {
          id: 'q1_prop',
          type: 'number',
          label: '2) Per cada <strong>50 litres</strong> del dipòsit total (400 L) calen <strong>75 ml</strong> de bio-neutralitzador. Quants mil·lilitres calen en total per als 400 L?',
          unit: 'ml',
          placeholder: 'Ex: 500',
          expected: 600
        },
        {
          id: 'q1_frac',
          type: 'number',
          label: "3) Tenim un dipòsit d'emergència de <strong>200 litres</strong> que ja està ple fins a les <strong>3/4 parts</strong>. Quants litres hi falten per omplir-lo del tot?",
          unit: 'litres',
          placeholder: 'Ex: 40',
          expected: 50
        }
      ],
      hints: [
        'Pista 1: Per calcular el 35% de 400, multiplica 400 × 35 i divideix entre 100.',
        "Pista 2: Quantes vegades cap 50 dins de 400? (400 ÷ 50 = 8). Multiplica 8 × 75 ml. I per a la fracció, 3/4 de 200 són 150 litres!"
      ],
      solutionSummary: '140 litres | 600 ml | 50 litres (Clau: 35)',
      validate(answers) {
        const a1 = normalizeNumber(answers.q1_pct);
        const a2 = normalizeNumber(answers.q1_prop);
        const a3 = normalizeNumber(answers.q1_frac);

        const errors = [];
        if (a1 !== 140) errors.push('Revisa el càlcul del 35% de 400 (pregunta 1).');
        if (a2 !== 600) errors.push('Revisa la proporció per a 400 litres (pregunta 2).');
        if (a3 !== 50) errors.push('Revisa quants litres falten per completar els 200 L (pregunta 3).');

        if (errors.length > 0) {
          return { ok: false, message: errors.join(' ') };
        }
        return {
          ok: true,
          message: "Fantàstic! El sistema de l'aula Faig està neutralitzat. Heu aconseguit el fragment de clau: <strong>35</strong>."
        };
      }
    },
    {
      id: 2,
      codeFragment: 'VE',
      title: 'Sala 2: La Biblioteca i Ràdio Giroi',
      shortTitle: 'Biblioteca i Ràdio',
      subject: 'Llengua Catalana',
      subjectClass: 'badge-lang',
      curriculumTag: 'Decret 175/2022 · Ortografia (diacrítics, ç) i cohesió textual',
      illustration: `
        <svg viewBox="0 0 420 120" aria-hidden="true">
          <rect width="420" height="120" fill="#1e1b4b" rx="10"/>
          <rect x="30" y="22" width="140" height="76" rx="8" fill="#312e81" stroke="#a78bfa" stroke-width="2"/>
          <circle cx="70" cy="60" r="18" fill="#4c1d95" stroke="#c4b5fd" stroke-width="2"/>
          <circle cx="70" cy="60" r="6" fill="#c4b5fd"/>
          <rect x="102" y="42" width="52" height="12" rx="3" fill="#a78bfa"/>
          <rect x="102" y="62" width="52" height="22" rx="3" fill="#1e1b4b"/>
          <text x="128" y="77" text-anchor="middle" fill="#e9d5ff" font-size="10" font-weight="bold">FM 6è</text>
          <path d="M195 60 Q215 35 235 60 T275 60" fill="none" stroke="#38bdf8" stroke-width="3"/>
          <text x="330" y="55" text-anchor="middle" fill="#ddd6fe" font-size="12" font-weight="bold">RÀDIO GIROI</text>
          <text x="330" y="75" text-anchor="middle" fill="#a78bfa" font-size="10">COMUNICAT D'EMERGÈNCIA</text>
        </svg>
      `,
      narrative:
        "Hem d'emetre un comunicat per Ràdio Giroi perquè totes les classes tanquin les finestres, però l'ordinador té errades ortogràfiques. Trieu les opcions correctes per desbloquejar el micròfon!",
      questions: [
        {
          id: 'q2_diac1',
          type: 'radio',
          label: '1) Tria la paraula correcta (accent diacrític): <em>"Si no actuem ràpid, el pati patirà molt _____."</em>',
          options: [
            { value: 'mes', label: 'mes' },
            { value: 'més', label: 'més' }
          ],
          expected: 'més'
        },
        {
          id: 'q2_diac2',
          type: 'radio',
          label: '2) Tria la paraula correcta (accent diacrític): <em>"Encara que _____ invisibles, aquestes partícules contaminen."</em>',
          options: [
            { value: 'son', label: 'son' },
            { value: 'són', label: 'són' }
          ],
          expected: 'són'
        },
        {
          id: 'q2_orto',
          type: 'radio',
          label: '3) Com s\'escriu correctament aquest mot relacionat amb la contaminació?',
          options: [
            { value: 'pol·lusió', label: 'pol·lusió' },
            { value: 'pol·lució', label: 'pol·lució' },
            { value: 'polució', label: 'polució' }
          ],
          expected: 'pol·lució'
        },
        {
          id: 'q2_conn',
          type: 'radio',
          label: '4) Quin connector dona sentit lògic a la frase? <em>"El filtre estava embussat; _____, el vam netejar de seguida."</em>',
          options: [
            { value: 'malgrat que', label: 'malgrat que' },
            { value: 'per tant', label: 'per tant' },
            { value: 'en canvi', label: 'en canvi' }
          ],
          expected: 'per tant'
        }
      ],
      hints: [
        'Pista 1: "Més" porta accent quan indica quantitat; "són" porta accent quan és del verb ser.',
        'Pista 2: "Pol·lució" s\'escriu amb ela geminada (l·l) i amb "c" (com "pol·luent"). El connector indica conseqüència.'
      ],
      solutionSummary: 'més | són | pol·lució | per tant (Clau: VE)',
      validate(answers) {
        const errors = [];
        if (answers.q2_diac1 !== 'més') errors.push('Revisa l\'accent diacrític de la frase 1.');
        if (answers.q2_diac2 !== 'són') errors.push('Revisa l\'accent diacrític de la frase 2.');
        if (answers.q2_orto !== 'pol·lució') errors.push('Revisa l\'ortografia de la paraula de la pregunta 3.');
        if (answers.q2_conn !== 'per tant') errors.push('Revisa el connector de conseqüència de la frase 4.');

        if (errors.length > 0) {
          return { ok: false, message: errors.join(' ') };
        }
        return {
          ok: true,
          message: 'Comunicat emès sense cap falta! Heu aconseguit el fragment de clau: <strong>VE</strong>.'
        };
      }
    },
    {
      id: 3,
      codeFragment: 'B4',
      title: "Sala 3: L'Aula Roure",
      shortTitle: 'Aula Roure',
      subject: 'Lògica',
      subjectClass: 'badge-logic',
      curriculumTag: 'Decret 175/2022 · Raonament deductiu i regularitats',
      illustration: `
        <svg viewBox="0 0 420 120" aria-hidden="true">
          <rect width="420" height="120" fill="#1c1917" rx="10"/>
          <g transform="translate(55,22)">
            <rect x="0" y="25" width="38" height="55" rx="8" fill="#2563eb" opacity="0.85" stroke="#93c5fd" stroke-width="2"/>
            <text x="19" y="95" text-anchor="middle" fill="#93c5fd" font-size="10">Blau</text>
          </g>
          <g transform="translate(135,22)">
            <rect x="0" y="25" width="38" height="55" rx="8" fill="#16a34a" opacity="0.85" stroke="#86efac" stroke-width="2"/>
            <text x="19" y="95" text-anchor="middle" fill="#86efac" font-size="10">Verd</text>
          </g>
          <g transform="translate(215,22)">
            <rect x="0" y="25" width="38" height="55" rx="8" fill="#ca8a04" opacity="0.85" stroke="#fde047" stroke-width="2"/>
            <text x="19" y="95" text-anchor="middle" fill="#fde047" font-size="10">Groc</text>
          </g>
          <g transform="translate(295,22)">
            <rect x="0" y="25" width="38" height="55" rx="8" fill="#dc2626" opacity="0.85" stroke="#fca5a5" stroke-width="2"/>
            <text x="19" y="95" text-anchor="middle" fill="#fca5a5" font-size="10">Vermell</text>
          </g>
        </svg>
      `,
      narrative:
        "A <strong>l'aula Roure</strong> hi ha 4 flascons de neteja i manteniment (Blau, Verd, Groc i Vermell). Només un conté el <strong>Catalitzador Pur</strong> per aturar el gas tòxic que arriba de l'aula Faig; els altres tres contenen vinagre, sabó i aigua destil·lada.",
      extraHtml: `
        <div class="question-block">
          <p class="q-title">Pistes de la fitxa de manteniment de l'aula Roure:</p>
          <ul class="clues-list">
            <li>El Catalitzador Pur <strong>no</strong> és ni al flascó Vermell ni al Groc.</li>
            <li>El flascó <strong>Blau</strong> conté vinagre.</li>
            <li>El sabó és dins del flascó <strong>Vermell</strong>.</li>
            <li>El flascó <strong>Groc</strong> conté aigua destil·lada.</li>
          </ul>
        </div>
      `,
      questions: [
        {
          id: 'q3_flask',
          type: 'radio',
          label: '1) Quin flascó conté el Catalitzador Pur?',
          options: [
            { value: 'Blau', label: 'Blau' },
            { value: 'Verd', label: 'Verd' },
            { value: 'Groc', label: 'Groc' },
            { value: 'Vermell', label: 'Vermell' }
          ],
          expected: 'Verd'
        },
        {
          id: 'q3_seq',
          type: 'number',
          label: '2) Per escalfar el catalitzador a la temperatura segura, completa la seqüència del termòstat: <strong>2, 6, 12, 20, 30, ___</strong>',
          unit: '°C',
          placeholder: 'Ex: 38',
          expected: 42
        }
      ],
      hints: [
        'Pista 1: Ves descartant els flascons: si el Blau té vinagre, el Vermell té sabó i el Groc té aigua...',
        'Pista 2: Fixa\'t en la diferència entre cada nombre de la sèrie: +4, +6, +8, +10... Quin toca sumar ara a 30?'
      ],
      solutionSummary: 'Verd | 42 °C (Clau: B4)',
      validate(answers) {
        const errors = [];
        if (answers.q3_flask !== 'Verd') errors.push('Revisa les pistes per descartar els flascons.');
        if (normalizeNumber(answers.q3_seq) !== 42) errors.push('Revisa la diferència creixent a la sèrie numèrica.');

        if (errors.length > 0) {
          return { ok: false, message: errors.join(' ') };
        }
        return {
          ok: true,
          message: 'Catalitzador activat a 42 °C! Heu aconseguit el fragment de clau: <strong>B4</strong>.'
        };
      }
    },
    {
      id: 4,
      codeFragment: '72',
      title: 'Sala 4: La Teulada Solar del Gimnàs',
      shortTitle: 'Teulada Solar',
      subject: 'Matemàtiques',
      subjectClass: 'badge-math',
      curriculumTag: 'Decret 175/2022 · Geometria (perímetre, àrea) i operacions combinades',
      illustration: `
        <svg viewBox="0 0 420 120" aria-hidden="true">
          <rect width="420" height="120" fill="#0c1e2e" rx="10"/>
          <rect x="60" y="20" width="180" height="80" fill="#1e3a8a" stroke="#38bdf8" stroke-width="2"/>
          <line x1="60" y1="47" x2="240" y2="47" stroke="#60a5fa" stroke-width="1"/>
          <line x1="60" y1="74" x2="240" y2="74" stroke="#60a5fa" stroke-width="1"/>
          <line x1="120" y1="20" x2="120" y2="100" stroke="#60a5fa" stroke-width="1"/>
          <line x1="180" y1="20" x2="180" y2="100" stroke="#60a5fa" stroke-width="1"/>
          <text x="150" y="14" text-anchor="middle" fill="#bae6fd" font-size="10" font-weight="bold">12 m</text>
          <text x="42" y="64" text-anchor="middle" fill="#bae6fd" font-size="10" font-weight="bold">8 m</text>
          <polygon points="295,95 375,95 295,35" fill="#065f46" stroke="#34d399" stroke-width="2"/>
          <text x="335" y="110" text-anchor="middle" fill="#a7f3d0" font-size="10">Base 4 m · Alt 3 m</text>
        </svg>
      `,
      narrative:
        "Necessitem energia neta per als ventiladors de l'escola! La teulada rectangular del gimnàs fa <strong>12 m de llarg per 8 m d'ample</strong>.",
      questions: [
        {
          id: 'q4_perim',
          type: 'number',
          label: '1) Quin és el <strong>perímetre</strong> de la teulada rectangular (12 m × 8 m)?',
          unit: 'm',
          placeholder: 'Ex: 36',
          expected: 40
        },
        {
          id: 'q4_area_rect',
          type: 'number',
          label: '2) Quina és l\'<strong>àrea</strong> total de la teulada rectangular?',
          unit: 'm²',
          placeholder: 'Ex: 80',
          expected: 96
        },
        {
          id: 'q4_area_tri',
          type: 'number',
          label: '3) Reservem un <strong>triangle rectangle</strong> de <strong>4 m de base</strong> i <strong>3 m d\'altura</strong> per a una antena meteorològica. Quina àrea té aquest triangle?',
          unit: 'm²',
          placeholder: 'Ex: 12',
          expected: 6
        },
        {
          id: 'q4_comb',
          type: 'number',
          label: '4) Calcula la potència total en kW resolent aquesta operació combinada: <strong>3 × (10 + 4) − 2²</strong>',
          unit: 'kW',
          placeholder: 'Ex: 30',
          expected: 38
        }
      ],
      hints: [
        'Pista 1: El perímetre d\'un rectangle és la suma dels 4 costats (12 + 12 + 8 + 8). L\'àrea del triangle és (base × altura) ÷ 2.',
        'Pista 2: A l\'operació combinada, fes primer el parèntesi (10 + 4 = 14) i la potència (2² = 4), després multiplica i finalment resta.'
      ],
      solutionSummary: '40 m | 96 m² | 6 m² | 38 kW (Clau: 72)',
      validate(answers) {
        const errors = [];
        if (normalizeNumber(answers.q4_perim) !== 40) errors.push('Revisa el perímetre del rectangle (12+8+12+8).');
        if (normalizeNumber(answers.q4_area_rect) !== 96) errors.push('Revisa l\'àrea del rectangle (base × altura).');
        if (normalizeNumber(answers.q4_area_tri) !== 6) errors.push('Revisa l\'àrea del triangle: recorda dividir entre 2!');
        if (normalizeNumber(answers.q4_comb) !== 38) errors.push('Revisa la jerarquia d\'operacions (parèntesis i potències primer).');

        if (errors.length > 0) {
          return { ok: false, message: errors.join(' ') };
        }
        return {
          ok: true,
          message: 'Plaques solars connectades! Heu aconseguit el fragment de clau: <strong>72</strong>.'
        };
      }
    },
    {
      id: 5,
      codeFragment: 'RI',
      title: "Sala 5: L'Aula de 6è",
      shortTitle: 'Aula de 6è',
      subject: 'Llengua Catalana',
      subjectClass: 'badge-lang',
      curriculumTag: 'Decret 175/2022 · Morfologia, sintaxi i relacions semàntiques',
      illustration: `
        <svg viewBox="0 0 420 120" aria-hidden="true">
          <rect width="420" height="120" fill="#172554" rx="10"/>
          <rect x="45" y="18" width="330" height="84" rx="6" fill="#064e3b" stroke="#a16207" stroke-width="5"/>
          <text x="210" y="52" text-anchor="middle" fill="#ecfdf5" font-size="13" font-weight="bold">Les alumnes de sisè reciclaran tot el paper.</text>
          <text x="210" y="78" text-anchor="middle" fill="#6ee7b7" font-size="11">Anàlisi sintàctica i morfològica · 6è</text>
        </svg>
      `,
      narrative:
        "A la pissarra de l'aula de 6è hi ha una frase clau per desbloquejar la porta cap a la Central de Control. Analitzeu-la amb precisió!",
      questions: [
        {
          id: 'q5_subj',
          type: 'radio',
          label: '1) A l\'oració <em>"Les alumnes de sisè reciclaran tot el paper"</em>, quin és el <strong>nucli del subjecte</strong>?',
          options: [
            { value: 'sisè', label: 'sisè' },
            { value: 'alumnes', label: 'alumnes' },
            { value: 'reciclaran', label: 'reciclaran' },
            { value: 'paper', label: 'paper' }
          ],
          expected: 'alumnes'
        },
        {
          id: 'q5_verb',
          type: 'radio',
          label: '2) En quin <strong>temps verbal</strong> està conjugat el verb <em>"reciclaran"</em>?',
          options: [
            { value: 'Present', label: 'Present' },
            { value: 'Pretèrit imperfet', label: 'Pretèrit imperfet' },
            { value: 'Futur simple', label: 'Futur simple' },
            { value: 'Condicional', label: 'Condicional' }
          ],
          expected: 'Futur simple'
        },
        {
          id: 'q5_adj',
          type: 'radio',
          label: '3) En la frase <em>"Els arbres verds netegen l\'atmosfera"</em>, quina paraula és un <strong>adjectiu</strong>?',
          options: [
            { value: 'arbres', label: 'arbres' },
            { value: 'verds', label: 'verds' },
            { value: 'netegen', label: 'netegen' },
            { value: 'atmosfera', label: 'atmosfera' }
          ],
          expected: 'verds'
        },
        {
          id: 'q5_ant',
          type: 'radio',
          label: '4) Quin d\'aquests mots és un <strong>antònim</strong> de <em>"contaminar"</em>?',
          options: [
            { value: 'embrutar', label: 'embrutar' },
            { value: 'purificar', label: 'purificar' },
            { value: 'malmetre', label: 'malmetre' }
          ],
          expected: 'purificar'
        }
      ],
      hints: [
        'Pista 1: El subjecte respon a "Qui fa l\'acció?" ("Les alumnes de sisè"). La paraula principal (nucli) és el nom.',
        'Pista 2: L\'adjectiu acompanya el nom ("arbres") i en diu una qualitat. Un antònim vol dir el contrari.'
      ],
      solutionSummary: 'alumnes | Futur simple | verds | purificar (Clau: RI)',
      validate(answers) {
        const errors = [];
        if (answers.q5_subj !== 'alumnes') errors.push('Revisa quin és el nucli del subjecte.');
        if (answers.q5_verb !== 'Futur simple') errors.push('Revisa el temps verbal de "reciclaran".');
        if (answers.q5_adj !== 'verds') errors.push('Revisa quina paraula és un adjectiu.');
        if (answers.q5_ant !== 'purificar') errors.push('Revisa l\'antònim de contaminar.');

        if (errors.length > 0) {
          return { ok: false, message: errors.join(' ') };
        }
        return {
          ok: true,
          message: 'Anàlisi impecable! Heu obtingut el cinquè fragment: <strong>RI</strong>.'
        };
      }
    },
    {
      id: 6,
      codeFragment: 'OK',
      title: 'Sala 6: La Central de Control Giroi',
      shortTitle: 'Central de Control',
      subject: 'Lògica',
      subjectClass: 'badge-logic',
      curriculumTag: 'Decret 175/2022 · Pensament computacional i síntesi de dades',
      illustration: `
        <svg viewBox="0 0 420 120" aria-hidden="true">
          <rect width="420" height="120" fill="#091a24" rx="10"/>
          <rect x="40" y="20" width="340" height="80" rx="10" fill="#112b3c" stroke="#10b981" stroke-width="2.5"/>
          <circle cx="105" cy="60" r="18" fill="#10b981" opacity="0.9"/>
          <circle cx="170" cy="60" r="18" fill="#38bdf8" opacity="0.9"/>
          <circle cx="235" cy="60" r="18" fill="#475569" stroke="#eab308" stroke-width="2"/>
          <rect x="275" y="42" width="82" height="36" rx="6" fill="#064e3b" stroke="#34d399" stroke-width="1.5"/>
          <text x="316" y="64" text-anchor="middle" fill="#a7f3d0" font-size="11" font-weight="bold">PURIFICAR</text>
        </svg>
      `,
      narrative:
        "Sou davant del panell del <strong>Purificador Central</strong> de l'Escola Giroi! Configureu els 3 interruptors segons les regles de seguretat i introduïu el <strong>Codi Mestre</strong> format pels 5 fragments obtinguts a les sales anteriors.",
      extraHtml: `
        <div class="question-block">
          <p class="q-title">Regles de seguretat dels interruptors:</p>
          <ul class="clues-list">
            <li>L'interruptor <strong>Blau</strong> ha d'estar <strong>ACTIVAT</strong> per alimentar la bomba d'aigua.</li>
            <li>Si el <strong>Blau</strong> està ACTIVAT, el <strong>Verd</strong> també ha d'estar <strong>ACTIVAT</strong>.</li>
            <li>El <strong>Groc</strong> i el <strong>Blau</strong> <strong>no poden</strong> estar activats alhora.</li>
          </ul>
        </div>
      `,
      questions: [
        {
          id: 'q6_verd',
          type: 'radio',
          label: '1) Estat de l\'interruptor <strong>VERD</strong>:',
          options: [
            { value: 'ON', label: 'ACTIVAT' },
            { value: 'OFF', label: 'DESACTIVAT' }
          ],
          expected: 'ON'
        },
        {
          id: 'q6_blau',
          type: 'radio',
          label: '2) Estat de l\'interruptor <strong>BLAU</strong>:',
          options: [
            { value: 'ON', label: 'ACTIVAT' },
            { value: 'OFF', label: 'DESACTIVAT' }
          ],
          expected: 'ON'
        },
        {
          id: 'q6_groc',
          type: 'radio',
          label: '3) Estat de l\'interruptor <strong>GROC</strong>:',
          options: [
            { value: 'ON', label: 'ACTIVAT' },
            { value: 'OFF', label: 'DESACTIVAT' }
          ],
          expected: 'OFF'
        },
        {
          id: 'q6_master',
          type: 'text',
          label: '4) Introdueix el <strong>Codi Mestre</strong> unint els 5 fragments de l\'inventari (en ordre, de la Sala 1 a la 5):',
          placeholder: 'Ex: 35VE...',
          expected: '35VEB472RI'
        }
      ],
      hints: [
        'Pista 1: Seguint les tres regles: Blau = ACTIVAT → Verd = ACTIVAT → Groc = DESACTIVAT.',
        'Pista 2: Mira el panell "Claus del Purificador" a l\'esquerra i ajunta els 5 codis en ordre (35 + VE + B4 + 72 + RI).'
      ],
      solutionSummary: 'Verd ACTIVAT | Blau ACTIVAT | Groc DESACTIVAT | Codi: 35VEB472RI',
      validate(answers) {
        const errors = [];
        if (answers.q6_blau !== 'ON' || answers.q6_verd !== 'ON' || answers.q6_groc !== 'OFF') {
          errors.push('La combinació dels interruptors no compleix totes les regles de seguretat.');
        }
        const master = normalizeCode(answers.q6_master);
        if (master !== '35VEB472RI') {
          errors.push('El Codi Mestre no coincideix amb els 5 fragments recollits (Sales 1 a 5).');
        }

        if (errors.length > 0) {
          return { ok: false, message: errors.join(' ') };
        }
        return {
          ok: true,
          message: 'Codi Mestre acceptat! El Purificador Central s\'ha posat en marxa i l\'Escola Giroi torna a respirar aire pur!'
        };
      }
    }
  ];

  return {
    ROOMS,
    normalizeNumber,
    normalizeCode
  };
});
