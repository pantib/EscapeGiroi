const assert = require('assert');
const { ROOMS } = require('../js/challenges.js');

assert.strictEqual(ROOMS.length, 10, 'Hi ha d\'haver exactament 10 sales');

// Sala 1: Matemàtiques
assert.strictEqual(ROOMS[0].validate({ q1_pct: '140', q1_prop: '600', q1_frac: '50' }).ok, true);
assert.strictEqual(ROOMS[0].validate({ q1_pct: '140', q1_prop: '500', q1_frac: '50' }).ok, false);

// Sala 2: Llengua Catalana
assert.strictEqual(
  ROOMS[1].validate({ q2_diac1: 'més', q2_diac2: 'són', q2_orto: 'pol·lució', q2_conn: 'per tant' }).ok,
  true
);
assert.strictEqual(
  ROOMS[1].validate({ q2_diac1: 'mes', q2_diac2: 'són', q2_orto: 'pol·lució', q2_conn: 'per tant' }).ok,
  false
);

// Sala 3: Lògica
assert.strictEqual(ROOMS[2].validate({ q3_flask: 'Verd', q3_seq: '42' }).ok, true);
assert.strictEqual(ROOMS[2].validate({ q3_flask: 'Blau', q3_seq: '42' }).ok, false);

// Sala 4: Matemàtiques (Geometria)
assert.strictEqual(
  ROOMS[3].validate({ q4_perim: '40', q4_area_rect: '96', q4_area_tri: '6', q4_comb: '38' }).ok,
  true
);
assert.strictEqual(
  ROOMS[3].validate({ q4_perim: '40', q4_area_rect: '96', q4_area_tri: '12', q4_comb: '38' }).ok,
  false
);

// Sala 5: Llengua Catalana (Morfosintaxi)
assert.strictEqual(
  ROOMS[4].validate({ q5_subj: 'alumnes', q5_verb: 'Futur simple', q5_adj: 'verds', q5_ant: 'purificar' }).ok,
  true
);

// Sala 6: Medi Social - Europa (Geografia)
assert.strictEqual(ROOMS[5].validate({ q6_cap: 'Berlín', q6_riu: 'Danubi', q6_serr: 'Pirineus' }).ok, true);
assert.strictEqual(ROOMS[5].validate({ q6_cap: 'Munic', q6_riu: 'Danubi', q6_serr: 'Pirineus' }).ok, false);

// Sala 7: Medi Social - Europa (Unió Europea)
assert.strictEqual(ROOMS[6].validate({ q7_seu: 'Brussel·les', q7_estats: '27', q7_moneda: 'Euro' }).ok, true);
assert.strictEqual(ROOMS[6].validate({ q7_seu: 'París', q7_estats: '27', q7_moneda: 'Euro' }).ok, false);

// Sala 8: Matemàtiques (Estadística i decimals)
assert.strictEqual(ROOMS[7].validate({ q8_mitjana: '14', q8_dec: '98' }).ok, true);
assert.strictEqual(ROOMS[7].validate({ q8_mitjana: '15', q8_dec: '98' }).ok, false);

// Sala 9: Lògica (Criptografia i temps)
assert.strictEqual(ROOMS[8].validate({ q9_caesar: 'aire', q9_hora: '11:45' }).ok, true);
assert.strictEqual(ROOMS[8].validate({ q9_caesar: 'aire', q9_hora: '11:30' }).ok, false);

// Sala 10: Central de Control (Codi Secret)
assert.strictEqual(
  ROOMS[9].validate({ q10_verd: 'ON', q10_blau: 'ON', q10_groc: 'OFF', q10_master: '3eco-giroi' }).ok,
  true
);
assert.strictEqual(
  ROOMS[9].validate({ q10_verd: 'ON', q10_blau: 'ON', q10_groc: 'ON', q10_master: '3ECOGIROI' }).ok,
  false
);

console.log('Totes les proves de validacio automatica han passat correctament (10/10 sales)!');
