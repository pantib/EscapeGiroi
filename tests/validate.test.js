const assert = require('assert');
const { ROOMS } = require('../js/challenges.js');

assert.strictEqual(ROOMS.length, 6, 'Hi ha d\'haver exactament 6 sales');

// Sala 1: Matemàtiques
const s1 = ROOMS[0];
assert.strictEqual(
  s1.validate({ q1_pct: '140', q1_prop: '600', q1_frac: '50' }).ok,
  true,
  'Sala 1 hauria de validar les respostes correctes'
);
assert.strictEqual(
  s1.validate({ q1_pct: '140', q1_prop: '500', q1_frac: '50' }).ok,
  false,
  'Sala 1 hauria de rebutjar una proporció errònia'
);

// Sala 2: Llengua Catalana
const s2 = ROOMS[1];
assert.strictEqual(
  s2.validate({
    q2_diac1: 'més',
    q2_diac2: 'són',
    q2_orto: 'pol·lució',
    q2_conn: 'per tant'
  }).ok,
  true,
  'Sala 2 hauria de validar les respostes correctes'
);
assert.strictEqual(
  s2.validate({
    q2_diac1: 'mes',
    q2_diac2: 'són',
    q2_orto: 'pol·lució',
    q2_conn: 'per tant'
  }).ok,
  false,
  'Sala 2 hauria de rebutjar accent diacrític incorrecte'
);

// Sala 3: Lògica
const s3 = ROOMS[2];
assert.strictEqual(
  s3.validate({ q3_flask: 'Verd', q3_seq: '42' }).ok,
  true,
  'Sala 3 hauria de validar Verd i 42'
);
assert.strictEqual(
  s3.validate({ q3_flask: 'Blau', q3_seq: '42' }).ok,
  false,
  'Sala 3 hauria de rebutjar flascó erroni'
);

// Sala 4: Matemàtiques (Geometria + Operacions)
const s4 = ROOMS[3];
assert.strictEqual(
  s4.validate({ q4_perim: '40', q4_area_rect: '96', q4_area_tri: '6', q4_comb: '38' }).ok,
  true,
  'Sala 4 hauria de validar geometria i operació combinada'
);
assert.strictEqual(
  s4.validate({ q4_perim: '40', q4_area_rect: '96', q4_area_tri: '12', q4_comb: '38' }).ok,
  false,
  'Sala 4 hauria de rebutjar àrea de triangle sense dividir per 2'
);

// Sala 5: Llengua Catalana (Morfosintaxi)
const s5 = ROOMS[4];
assert.strictEqual(
  s5.validate({
    q5_subj: 'alumnes',
    q5_verb: 'Futur simple',
    q5_adj: 'verds',
    q5_ant: 'purificar'
  }).ok,
  true,
  'Sala 5 hauria de validar anàlisi morfosintàctica'
);
assert.strictEqual(
  s5.validate({
    q5_subj: 'sisè',
    q5_verb: 'Futur simple',
    q5_adj: 'verds',
    q5_ant: 'purificar'
  }).ok,
  false,
  'Sala 5 hauria de rebutjar nucli de subjecte incorrecte'
);

// Sala 6: Central de Control (Lògica + Codi Mestre)
const s6 = ROOMS[5];
assert.strictEqual(
  s6.validate({
    q6_verd: 'ON',
    q6_blau: 'ON',
    q6_groc: 'OFF',
    q6_master: '35-ve-b4-72-ri'
  }).ok,
  true,
  'Sala 6 hauria de validar interruptors i Codi Mestre flexible amb guions i minúscules'
);
assert.strictEqual(
  s6.validate({
    q6_verd: 'ON',
    q6_blau: 'ON',
    q6_groc: 'ON',
    q6_master: '35VEB472RI'
  }).ok,
  false,
  'Sala 6 hauria de rebutjar groc i blau activats alhora'
);

console.log('Totes les proves de validacio automatica han passat correctament (6/6 sales)!');
