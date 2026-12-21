// Turns the QR code generator's form fields into the text stored in the code, using the formats
// phone cameras recognise: web links, mailto:, tel:, SMSTO:, WIFI:, vCard 3.0 and iCalendar events.
// Pure functions, shared by the browser (src/scripts/free-tools.ts) and tests/qr.test.mjs.

/** Most bytes a QR code holds at error correction level M (version 40, byte mode). */
export const qrMaxBytes = 2331;

export class QrInputError extends Error {
  /** @param {string} message @param {string} [field] name of the field to focus */
  constructor(message, field) {
    super(message);
    this.field = field;
  }
}

const fail = (message, field) => {
  throw new QrInputError(message, field);
};
const clean = (value) => String(value ?? '').trim();
export const byteLength = (text) => new TextEncoder().encode(text).length;

/** Adds https:// when the scheme is missing and checks the result is a web address. */
export function webAddress(value, field = 'url') {
  let text = clean(value);
  if (!text) fail('Enter a web address first.', field);
  if (!/^[a-z][a-z\d+.-]*:/i.test(text)) text = `https://${text}`;
  let url;
  try {
    url = new URL(text);
  } catch {
    fail('That does not look like a web address. Check it and try again.', field);
  }
  if (!/^https?:$/.test(url.protocol) || !url.hostname.includes('.'))
    fail('Enter a full web address, such as https://example.com/page.', field);
  return text;
}

/** Digits with an optional leading +, for tel: and SMS. */
function phone(value, field, required = true) {
  // "+44 (0)20…": the bracketed trunk 0 is not dialled with the country code.
  const text = clean(value).replace(/\(0\)/g, '');
  if (!text) return required ? fail('Enter a phone number.', field) : '';
  const plus = /^\s*(\+|00)/.test(text);
  const digits = text.replace(/^\s*(\+|00)/, '').replace(/\D/g, '');
  if (digits.length < 5 || digits.length > 15)
    fail('Check the phone number. Include the country code, such as +44 or +1.', field);
  return `${plus ? '+' : ''}${digits}`;
}

function email(value, field, required = true) {
  const text = clean(value);
  if (!text) return required ? fail('Enter an email address.', field) : '';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(text)) fail('Check the email address.', field);
  return text;
}

// WIFI: fields escape backslash, semicolon, comma, colon and double quote.
const wifiEscape = (text) => text.replace(/([\\;,:"])/g, '\\$1');
// vCard and iCalendar text values escape backslash, semicolon and comma, and fold newlines.
const cardEscape = (text) =>
  text
    .replace(/\\/g, '\\\\')
    .replace(/([;,])/g, '\\$1')
    .replace(/\r?\n/g, '\\n');

/** Formats a datetime-local value (2026-12-21T09:30) as a floating iCalendar time. */
function icsTime(value) {
  const match = /^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})/.exec(value);
  return match ? `${match[1]}${match[2]}${match[3]}T${match[4]}${match[5]}00` : '';
}

/** Recognised file-sharing services, with what the person needs to check. */
export function fileHost(value) {
  let host = '';
  try {
    host = new URL(webAddress(value)).hostname.replace(/^www\./, '');
  } catch {
    return '';
  }
  if (/(^|\.)drive\.google\.com$|(^|\.)docs\.google\.com$/.test(host))
    return 'Google Drive: under Share, set General access to “Anyone with the link”, or people who scan will be asked to sign in.';
  if (/(^|\.)dropbox\.com$/.test(host))
    return 'Dropbox: use Copy link from the Share menu. Links ending in ?dl=0 open a preview; change it to ?dl=1 to download the file straight away.';
  if (/(^|\.)onedrive\.live\.com$|(^|\.)1drv\.ms$|sharepoint\.com$/.test(host))
    return 'OneDrive: under Share, choose “Anyone with the link can view”. Work accounts may only allow people in your organisation.';
  if (/(^|\.)icloud\.com$/.test(host))
    return 'iCloud: share the file with “Anyone with the link” so people who scan do not need an Apple account.';
  return '';
}

const labels = {
  link: 'Link',
  text: 'Text',
  file: 'File',
  wifi: 'Wi-Fi',
  email: 'Email',
  phone: 'Phone',
  sms: 'SMS',
  whatsapp: 'WhatsApp',
  contact: 'Contact card',
  location: 'Location',
  event: 'Event',
};

/**
 * Builds the code's content.
 * @param {keyof typeof labels} type
 * @param {Record<string, string | boolean>} f form fields by name
 * @returns {{ value: string, summary: string }}
 */
export function buildQrPayload(type, f) {
  let value = '';
  let summary = '';
  switch (type) {
    case 'link':
      value = webAddress(f.url);
      summary = `Opens ${value}`;
      break;
    case 'text':
      value = String(f.text ?? '').replace(/\s+$/, '');
      if (!value.trim()) fail('Type the text to show first.', 'text');
      summary = 'Shows your text';
      break;
    case 'file': {
      value = webAddress(f.url);
      const kind = clean(f.kind) || 'file';
      summary = `Opens the ${kind} at ${value}`;
      break;
    }
    case 'wifi': {
      const ssid = String(f.ssid ?? '');
      if (!ssid.trim()) fail('Enter the network name (SSID).', 'ssid');
      const security = ['WPA', 'WEP', 'nopass'].includes(String(f.security))
        ? String(f.security)
        : 'WPA';
      const password = String(f.password ?? '');
      if (security !== 'nopass' && !password)
        fail('Enter the Wi-Fi password, or choose No password.', 'password');
      value = `WIFI:T:${security};S:${wifiEscape(ssid)};${
        security === 'nopass' ? '' : `P:${wifiEscape(password)};`
      }${f.hidden ? 'H:true;' : ''};`;
      summary = `Joins the Wi-Fi network “${ssid}”`;
      break;
    }
    case 'email': {
      const to = email(f.to, 'to');
      const query = [
        ['subject', clean(f.subject)],
        ['body', clean(f.body)],
      ]
        .filter(([, text]) => text)
        .map(([key, text]) => `${key}=${encodeURIComponent(text)}`)
        .join('&');
      value = `mailto:${to}${query ? `?${query}` : ''}`;
      summary = `Starts an email to ${to}`;
      break;
    }
    case 'phone':
      value = `tel:${phone(f.number, 'number')}`;
      summary = `Calls ${value.slice(4)}`;
      break;
    case 'sms': {
      const number = phone(f.number, 'number');
      value = `SMSTO:${number}:${clean(f.message)}`;
      summary = `Starts a text message to ${number}`;
      break;
    }
    case 'whatsapp': {
      const number = phone(f.number, 'number').replace('+', '');
      const message = clean(f.message);
      value = `https://wa.me/${number}${message ? `?text=${encodeURIComponent(message)}` : ''}`;
      summary = `Opens a WhatsApp chat with +${number}`;
      break;
    }
    case 'contact': {
      const first = clean(f.first);
      const last = clean(f.last);
      const org = clean(f.org);
      const name = [first, last].filter(Boolean).join(' ') || org;
      if (!name) fail('Enter a name or a company.', 'first');
      const tel = phone(f.tel, 'tel', false);
      const mail = email(f.mail, 'mail', false);
      const site = clean(f.site) ? webAddress(f.site, 'site') : '';
      const lines = [
        'BEGIN:VCARD',
        'VERSION:3.0',
        `N:${cardEscape(last)};${cardEscape(first)};;;`,
        `FN:${cardEscape(name)}`,
        org && `ORG:${cardEscape(org)}`,
        clean(f.title) && `TITLE:${cardEscape(clean(f.title))}`,
        tel && `TEL;TYPE=CELL:${tel}`,
        mail && `EMAIL:${mail}`,
        site && `URL:${site}`,
        clean(f.address) && `ADR;TYPE=WORK:;;${cardEscape(clean(f.address))};;;;`,
        'END:VCARD',
      ];
      value = lines.filter(Boolean).join('\n');
      summary = `Saves ${name} as a contact`;
      break;
    }
    case 'location': {
      const place = clean(f.place);
      if (!place) fail('Enter an address, a place name or coordinates.', 'place');
      const coords = /^(-?\d{1,2}(?:\.\d+)?)\s*,\s*(-?\d{1,3}(?:\.\d+)?)$/.exec(place);
      if (coords && (Math.abs(+coords[1]) > 90 || Math.abs(+coords[2]) > 180))
        fail('Coordinates are latitude, longitude, such as 51.5074, -0.1278.', 'place');
      const query = coords ? `${coords[1]},${coords[2]}` : place;
      value = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
      summary = `Opens ${place} on a map`;
      break;
    }
    case 'event': {
      const title = clean(f.title);
      if (!title) fail('Enter the event name.', 'title');
      const start = icsTime(String(f.start ?? ''));
      if (!start) fail('Choose when the event starts.', 'start');
      let end = icsTime(String(f.end ?? ''));
      if (end && end < start) fail('The end is before the start.', 'end');
      if (!end) {
        const date = new Date(`${String(f.start).slice(0, 16)}:00Z`);
        date.setUTCHours(date.getUTCHours() + 1);
        end = icsTime(date.toISOString());
      }
      value = [
        'BEGIN:VEVENT',
        `SUMMARY:${cardEscape(title)}`,
        `DTSTART:${start}`,
        `DTEND:${end}`,
        clean(f.where) && `LOCATION:${cardEscape(clean(f.where))}`,
        clean(f.details) && `DESCRIPTION:${cardEscape(clean(f.details))}`,
        'END:VEVENT',
      ]
        .filter(Boolean)
        .join('\n');
      summary = `Adds “${title}” to the calendar`;
      break;
    }
    default:
      fail('Choose what the QR code should do.');
  }
  const bytes = byteLength(value);
  if (bytes > qrMaxBytes)
    fail(
      `That is ${bytes.toLocaleString('en-GB')} bytes, more than a QR code can hold (${qrMaxBytes.toLocaleString('en-GB')}). Shorten it, or put it on a web page and link to that instead.`,
    );
  return { value, summary, label: labels[type] };
}
