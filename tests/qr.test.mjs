import test from 'node:test';
import assert from 'node:assert/strict';
import { buildQrPayload, fileHost, QrInputError } from '../src/lib/qr-payload.js';

test('QR payloads use the formats phone cameras recognise', () => {
  assert.equal(
    buildQrPayload('link', { url: 'example.com/menu' }).value,
    'https://example.com/menu',
  );
  assert.equal(buildQrPayload('text', { text: 'Code: SAVE10  \n' }).value, 'Code: SAVE10');
  assert.equal(
    buildQrPayload('wifi', { ssid: 'Café;Guest', security: 'WPA', password: 'a"b:c', hidden: true })
      .value,
    'WIFI:T:WPA;S:Café\\;Guest;P:a\\"b\\:c;H:true;;',
  );
  assert.equal(
    buildQrPayload('wifi', { ssid: 'Open', security: 'nopass' }).value,
    'WIFI:T:nopass;S:Open;;',
  );
  assert.equal(
    buildQrPayload('email', { to: 'hi@example.com', subject: 'Quote & price' }).value,
    'mailto:hi@example.com?subject=Quote%20%26%20price',
  );
  assert.equal(
    buildQrPayload('phone', { number: '+44 (0)20 7946 0000' }).value,
    'tel:+442079460000',
  );
  assert.equal(
    buildQrPayload('sms', { number: '00 1 555 0100', message: 'Hi' }).value,
    'SMSTO:+15550100:Hi',
  );
  assert.equal(
    buildQrPayload('whatsapp', { number: '+61 400 000 000', message: 'Hello there' }).value,
    'https://wa.me/61400000000?text=Hello%20there',
  );
  assert.equal(
    buildQrPayload('location', { place: '48.8584, 2.2945' }).value,
    'https://www.google.com/maps/search/?api=1&query=48.8584%2C2.2945',
  );
  const card = buildQrPayload('contact', {
    first: 'Ada',
    last: 'Lane',
    org: 'Lane, Co',
    tel: '+1 555 0100',
  }).value;
  assert.match(
    card,
    /^BEGIN:VCARD\nVERSION:3\.0\nN:Lane;Ada;;;\nFN:Ada Lane\nORG:Lane\\, Co\nTEL;TYPE=CELL:\+15550100\nEND:VCARD$/,
  );
  const event = buildQrPayload('event', { title: 'Open day', start: '2027-03-05T09:30' }).value;
  assert.equal(
    event,
    'BEGIN:VEVENT\nSUMMARY:Open day\nDTSTART:20270305T093000\nDTEND:20270305T103000\nEND:VEVENT',
  );
  assert.equal(
    buildQrPayload('file', { kind: 'PDF', url: 'https://example.com/menu.pdf' }).summary,
    'Opens the PDF at https://example.com/menu.pdf',
  );
});

test('QR payloads reject missing or oversized content and name the field', () => {
  const field = (type, values) => {
    try {
      buildQrPayload(type, values);
    } catch (error) {
      assert.ok(error instanceof QrInputError);
      return error.field ?? 'none';
    }
    assert.fail('expected an error');
  };
  assert.equal(field('link', { url: '' }), 'url');
  assert.equal(field('link', { url: 'ftp://example.com' }), 'url');
  assert.equal(field('wifi', { ssid: 'Home', security: 'WPA' }), 'password');
  assert.equal(field('email', { to: 'not-an-email' }), 'to');
  assert.equal(
    field('event', { title: 'X', start: '2027-03-05T09:30', end: '2027-03-05T08:00' }),
    'end',
  );
  assert.equal(field('contact', {}), 'first');
  assert.equal(field('text', { text: 'é'.repeat(1200) }), 'none');
  assert.match(fileHost('https://drive.google.com/file/d/abc/view'), /Anyone with the link/);
  assert.match(fileHost('dropbox.com/s/abc/menu.pdf?dl=0'), /dl=1/);
  assert.equal(fileHost('https://example.com/menu.pdf'), '');
});
