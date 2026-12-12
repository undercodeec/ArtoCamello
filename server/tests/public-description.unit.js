const { test } = require('node:test');
const assert = require('node:assert/strict');
const { containsContactDetails, publicDescription } = require('../dist/publicDescription.js');

test('protects common contact patterns without blocking normal quantities', () => {
  for (const text of ['Llamar al 099 123 4567', 'correo prueba@example.com', 'escribe por WhatsApp', 'calle Amazonas 123', 'cero nueve nueve uno dos tres cuatro cinco seis siete', 'visita https://example.com']) assert.equal(containsContactDetails(text), true, text);
  assert.equal(containsContactDetails('Pintar 3 habitaciones y reparar 20 metros de pared'), false);
  assert.equal(publicDescription('Pintar 3 habitaciones', false), null);
  assert.equal(publicDescription('Pintar 3 habitaciones', true), 'Pintar 3 habitaciones');
  assert.equal(publicDescription('Llamar al 0991234567', true), null);
});
