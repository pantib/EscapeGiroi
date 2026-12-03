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
      codeFragment: '3',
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
          message: "Fantàstic! El sistema de l'aula Faig està neutralitzat. Heu aconseguit el fragment del codi secret: <strong>3</strong>."
        };
      }
    },
    {
      id: 2,
      codeFragment: 'E',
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
          message: 'Comunicat emès sense cap falta! Heu aconseguit el fragment del codi secret: <strong>E</strong>.'
        };
      }
    },
    {
      id: 3,
      codeFragment: 'C',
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
          message: 'Catalitzador activat a 42 °C! Heu aconseguit el fragment del codi secret: <strong>C</strong>.'
        };
      }
    },
    {
      id: 4,
      codeFragment: 'O',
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
          message: 'Plaques solars connectades! Heu aconseguit el fragment del codi secret: <strong>O</strong>.'
        };
      }
    },
    {
      id: 5,
      codeFragment: 'G',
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
          message: 'Anàlisi impecable! Heu obtingut el fragment del codi secret: <strong>G</strong>.'
        };
      }
    },
    {
      id: 6,
      codeFragment: 'I',
      title: "Sala 6: L'Aula Bedoll (Mapa d'Europa)",
      shortTitle: "Aula Bedoll (Europa)",
      subject: 'Medi Social · Europa',
      subjectClass: 'badge-lang',
      curriculumTag: 'Decret 175/2022 · Geografia física i política d\'Europa',
      illustration: `
        <svg viewBox="0 0 420 120" aria-hidden="true">
          <rect width="420" height="120" fill="#0f172a" rx="10"/>
          <circle cx="110" cy="60" r="38" fill="#1e3a8a" stroke="#38bdf8" stroke-width="2"/>
          <path d="M90 45 Q110 35 125 50 Q130 70 105 78 Q88 65 90 45 Z" fill="#10b981" opacity="0.85"/>
          <text x="275" y="52" text-anchor="middle" fill="#bae6fd" font-size="13" font-weight="bold">GEOGRAFIA D'EUROPA</text>
          <text x="275" y="74" text-anchor="middle" fill="#34d399" font-size="11">Capitals, rius i serralades</text>
        </svg>
      `,
      narrative:
        "Per calibrar els sensors atmosfèrics europeus de l'Escola Giroi, heu de respondre correctament aquestes qüestions sobre la geografia d'Europa.",
      questions: [
        {
          id: 'q6_cap',
          type: 'radio',
          label: '1) Quina és la capital d\'<strong>Alemanya</strong>?',
          options: [
            { value: 'Munic', label: 'Munic' },
            { value: 'Berlín', label: 'Berlín' },
            { value: 'Viena', label: 'Viena' },
            { value: 'Brussel·les', label: 'Brussel·les' }
          ],
          expected: 'Berlín'
        },
        {
          id: 'q6_riu',
          type: 'radio',
          label: '2) Quin gran riu europeu travessa capitals com Viena, Budapest i Belgrad?',
          options: [
            { value: 'Sena', label: 'Sena' },
            { value: 'Rin', label: 'Rin' },
            { value: 'Danubi', label: 'Danubi' },
            { value: 'Tàmesi', label: 'Tàmesi' }
          ],
          expected: 'Danubi'
        },
        {
          id: 'q6_serr',
          type: 'radio',
          label: '3) Quina serralada separa la península Ibèrica de la resta del continent europeu?',
          options: [
            { value: 'Alps', label: 'Els Alps' },
            { value: 'Pirineus', label: 'Els Pirineus' },
            { value: 'Carpats', label: 'Els Carpats' }
          ],
          expected: 'Pirineus'
        }
      ],
      hints: [
        'Pista 1: La capital d\'Alemanya comença per B, i el riu que passa per Viena i Budapest és el segon més llarg d\'Europa.',
        'Pista 2: La serralada fa frontera entre Catalunya/Espanya i França.'
      ],
      solutionSummary: 'Berlín | Danubi | Pirineus (Codi: I)',
      validate(answers) {
        const errors = [];
        if (answers.q6_cap !== 'Berlín') errors.push('Revisa la capital d\'Alemanya.');
        if (answers.q6_riu !== 'Danubi') errors.push('Revisa el riu europeu de la pregunta 2.');
        if (answers.q6_serr !== 'Pirineus') errors.push('Revisa la serralada fronterera.');

        if (errors.length > 0) {
          return { ok: false, message: errors.join(' ') };
        }
        return {
          ok: true,
          message: 'Sensors europeus calibrats! Heu obtingut el fragment del codi secret: <strong>I</strong>.'
        };
      }
    },
    {
      id: 7,
      codeFragment: 'R',
      title: "Sala 7: La Sala d'Actes (Unió Europea)",
      shortTitle: "Sala d'Actes (UE)",
      subject: 'Medi Social · Europa',
      subjectClass: 'badge-lang',
      curriculumTag: 'Decret 175/2022 · Institucions i ciutadania de la Unió Europea',
      illustration: `
        <svg viewBox="0 0 420 120" aria-hidden="true">
          <rect width="420" height="120" fill="#172554" rx="10"/>
          <circle cx="120" cy="60" r="32" fill="none" stroke="#facc15" stroke-width="2" stroke-dasharray="4 6"/>
          <text x="120" y="65" text-anchor="middle" fill="#facc15" font-size="14" font-weight="bold">UE</text>
          <text x="285" y="52" text-anchor="middle" fill="#e0e7ff" font-size="13" font-weight="bold">UNIÓ EUROPEA</text>
          <text x="285" y="74" text-anchor="middle" fill="#93c5fd" font-size="11">Institucions i estats membres</text>
        </svg>
      `,
      narrative:
        "A la Sala d'Actes hi ha el protocol mediambiental de la <strong>Unió Europea</strong>. Demostreu que coneixeu com funciona Europa per desbloquejar la clau!",
      questions: [
        {
          id: 'q7_seu',
          type: 'radio',
          label: '1) En quina ciutat belga es troba la seu principal de la Comissió Europea?',
          options: [
            { value: 'París', label: 'París' },
            { value: 'Brussel·les', label: 'Brussel·les' },
            { value: 'Ginebra', label: 'Ginebra' }
          ],
          expected: 'Brussel·les'
        },
        {
          id: 'q7_estats',
          type: 'number',
          label: '2) Quants estats membres formen actualment la Unió Europea?',
          unit: 'estats',
          placeholder: 'Ex: 25',
          expected: 27
        },
        {
          id: 'q7_moneda',
          type: 'radio',
          label: '3) Quina és la moneda oficial compartida per la majoria de països de la Unió Europea?',
          options: [
            { value: 'Lliura', label: 'Lliura' },
            { value: 'Euro', label: 'Euro' },
            { value: 'Franc', label: 'Franc' }
          ],
          expected: 'Euro'
        }
      ],
      hints: [
        'Pista 1: La capital de Bèlgica acull les principals institucions europees.',
        'Pista 2: Després de la sortida del Regne Unit, la UE té 27 estats membres.'
      ],
      solutionSummary: 'Brussel·les | 27 | Euro (Codi: R)',
      validate(answers) {
        const errors = [];
        if (answers.q7_seu !== 'Brussel·les') errors.push('Revisa la seu de la Comissió Europea.');
        if (normalizeNumber(answers.q7_estats) !== 27) errors.push('Revisa el nombre d\'estats membres de la UE.');
        if (answers.q7_moneda !== 'Euro') errors.push('Revisa la moneda oficial europea.');

        if (errors.length > 0) {
          return { ok: false, message: errors.join(' ') };
        }
        return {
          ok: true,
          message: 'Protocol europeu validat! Heu obtingut el fragment del codi secret: <strong>R</strong>.'
        };
      }
    },
    {
      id: 8,
      codeFragment: 'O',
      title: 'Sala 8: El Menjador Escolar',
      shortTitle: 'Menjador Escolar',
      subject: 'Matemàtiques',
      subjectClass: 'badge-math',
      curriculumTag: 'Decret 175/2022 · Estadística (mitjana) i nombres decimals',
      illustration: `
        <svg viewBox="0 0 420 120" aria-hidden="true">
          <rect width="420" height="120" fill="#0f2936" rx="10"/>
          <rect x="45" y="70" width="25" height="30" fill="#38bdf8"/>
          <rect x="85" y="55" width="25" height="45" fill="#34d399"/>
          <rect x="125" y="75" width="25" height="25" fill="#fbbf24"/>
          <rect x="165" y="40" width="25" height="60" fill="#a78bfa"/>
          <text x="295" y="54" text-anchor="middle" fill="#bae6fd" font-size="13" font-weight="bold">RECICLATGE I CÀLCUL</text>
          <text x="295" y="76" text-anchor="middle" fill="#34d399" font-size="11">Mitjana aritmètica i decimals</text>
        </svg>
      `,
      narrative:
        "Al menjador escolar controlem les dades de reciclatge i el pressupost dels nous filtres ecològics.",
      questions: [
        {
          id: 'q8_mitjana',
          type: 'number',
          label: '1) Durant 4 dies s\'han reciclat aquests quilos de paper: <strong>12 kg, 15 kg, 11 kg i 18 kg</strong>. Quina és la <strong>mitjana</strong> diària?',
          unit: 'kg',
          placeholder: 'Ex: 13',
          expected: 14
        },
        {
          id: 'q8_dec',
          type: 'number',
          label: '2) Cada filtre de recanvi costa <strong>24,50 €</strong>. Quant costen <strong>4 filtres</strong> en total?',
          unit: '€',
          placeholder: 'Ex: 90',
          expected: 98
        }
      ],
      hints: [
        'Pista 1: Per fer la mitjana, suma tots els quilos (12+15+11+18) i divideix entre 4 dies.',
        'Pista 2: Multiplica 24,50 × 4 (pots fer 24 × 4 + 0,50 × 4).'
      ],
      solutionSummary: '14 kg | 98 € (Codi: O)',
      validate(answers) {
        const errors = [];
        if (normalizeNumber(answers.q8_mitjana) !== 14) errors.push('Revisa el càlcul de la mitjana aritmètica.');
        if (normalizeNumber(answers.q8_dec) !== 98) errors.push('Revisa la multiplicació amb decimals.');

        if (errors.length > 0) {
          return { ok: false, message: errors.join(' ') };
        }
        return {
          ok: true,
          message: 'Dades del menjador correctes! Heu obtingut el fragment del codi secret: <strong>O</strong>.'
        };
      }
    },
    {
      id: 9,
      codeFragment: 'I',
      title: 'Sala 9: El Passadís Principal',
      shortTitle: 'Passadís Principal',
      subject: 'Lògica',
      subjectClass: 'badge-logic',
      curriculumTag: 'Decret 175/2022 · Criptografia bàsica i raonament temporal',
      illustration: `
        <svg viewBox="0 0 420 120" aria-hidden="true">
          <rect width="420" height="120" fill="#1c1917" rx="10"/>
          <rect x="45" y="30" width="330" height="60" rx="8" fill="#292524" stroke="#fbbf24" stroke-width="2"/>
          <text x="210" y="65" text-anchor="middle" fill="#fde68a" font-size="20" font-weight="bold" letter-spacing="8">B J S F</text>
        </svg>
      `,
      narrative:
        "Al passadís principal hi ha una pantalla bloquejada amb un missatge xifrat i un temporitzador de seguretat.",
      questions: [
        {
          id: 'q9_caesar',
          type: 'text',
          label: '1) Cada lletra de <strong>B J S F</strong> s\'ha desplaçat <strong>1 posició endavant</strong> a l\'alfabet (A→B, B→C...). Quina paraula de 4 lletres s\'hi amaga?',
          placeholder: 'Ex: CASA',
          expected: 'AIRE'
        },
        {
          id: 'q9_hora',
          type: 'text',
          label: '2) Un purificador s\'activa cada <strong>45 minuts</strong>. Si s\'ha activat a les <strong>10:15</strong>, a quina hora s\'activarà la <strong>tercera</strong> vegada (comptant aquesta)?',
          placeholder: 'Ex: 11:30',
          expected: '11:45'
        }
      ],
      hints: [
        'Pista 1: Retrocedeix 1 lletra a l\'alfabet per a cada lletra: abans de la B hi ha la A, abans de la J hi ha la I...',
        'Pista 2: 1a vegada: 10:15. Suma 45 minuts per a la 2a (11:00) i 45 minuts més per a la 3a.'
      ],
      solutionSummary: 'AIRE | 11:45 (Codi: I)',
      validate(answers) {
        const errors = [];
        if (normalizeCode(answers.q9_caesar) !== 'AIRE') errors.push('Revisa la paraula desxifrada (retrocedeix 1 lletra).');
        const hora = String(answers.q9_hora || '').trim();
        if (hora !== '11:45') errors.push('Revisa el càlcul de les hores (10:15 + 45 min + 45 min).');

        if (errors.length > 0) {
          return { ok: false, message: errors.join(' ') };
        }
        return {
          ok: true,
          message: 'Pantalla desbloquejada! Heu obtingut el fragment del codi secret: <strong>I</strong>.'
        };
      }
    },
    {
      id: 10,
      codeFragment: 'OK',
      title: 'Sala 10: La Central de Control Giroi',
      shortTitle: 'Central de Control',
      subject: 'Lògica',
      subjectClass: 'badge-logic',
      curriculumTag: 'Decret 175/2022 · Pensament computacional i síntesi del Codi Secret',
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
        "Sou davant del panell del <strong>Purificador Central</strong> de l'Escola Giroi! Configureu els 3 interruptors segons les regles de seguretat i introduïu el <strong>Codi Secret</strong> format pels 9 fragments recollits a les sales 1 a 9.",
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
          id: 'q10_verd',
          type: 'radio',
          label: '1) Estat de l\'interruptor <strong>VERD</strong>:',
          options: [
            { value: 'ON', label: 'ACTIVAT' },
            { value: 'OFF', label: 'DESACTIVAT' }
          ],
          expected: 'ON'
        },
        {
          id: 'q10_blau',
          type: 'radio',
          label: '2) Estat de l\'interruptor <strong>BLAU</strong>:',
          options: [
            { value: 'ON', label: 'ACTIVAT' },
            { value: 'OFF', label: 'DESACTIVAT' }
          ],
          expected: 'ON'
        },
        {
          id: 'q10_groc',
          type: 'radio',
          label: '3) Estat de l\'interruptor <strong>GROC</strong>:',
          options: [
            { value: 'ON', label: 'ACTIVAT' },
            { value: 'OFF', label: 'DESACTIVAT' }
          ],
          expected: 'OFF'
        },
        {
          id: 'q10_master',
          type: 'text',
          label: '4) Introdueix el <strong>Codi Secret</strong> unint els 9 fragments de l\'inventari (en ordre, de la Sala 1 a la 9):',
          placeholder: 'Ex: 3ECO...',
          expected: '3ECOGIROI'
        }
      ],
      hints: [
        'Pista 1: Seguint les tres regles: Blau = ACTIVAT → Verd = ACTIVAT → Groc = DESACTIVAT.',
        'Pista 2: Mira el panell "Codi Secret" a l\'esquerra i ajunta els 9 caràcters en ordre (3 + E + C + O + G + I + R + O + I).'
      ],
      solutionSummary: 'Verd ACTIVAT | Blau ACTIVAT | Groc DESACTIVAT | Codi: 3ECOGIROI',
      validate(answers) {
        const errors = [];
        if (answers.q10_blau !== 'ON' || answers.q10_verd !== 'ON' || answers.q10_groc !== 'OFF') {
          errors.push('La combinació dels interruptors no compleix totes les regles de seguretat.');
        }
        const master = normalizeCode(answers.q10_master);
        if (master !== '3ECOGIROI') {
          errors.push('El Codi Secret no coincideix amb els 9 fragments recollits (Sales 1 a 9).');
        }

        if (errors.length > 0) {
          return { ok: false, message: errors.join(' ') };
        }
        return {
          ok: true,
          message: 'Codi Secret acceptat! El Purificador Central s\'ha posat en marxa i l\'Escola Giroi torna a respirar aire pur!'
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
