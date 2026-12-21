// What the QR code generator can encode: the type picker, each type's form fields (rendered by
// FreeTool.astro) and the matching content built by src/lib/qr-payload.js.
export interface QrField {
  name: string;
  label: string;
  type?: 'text' | 'url' | 'email' | 'tel' | 'password' | 'datetime-local' | 'textarea' | 'select';
  placeholder?: string;
  hint?: string;
  required?: boolean;
  /** Spans both columns. */
  wide?: boolean;
  options?: [string, string][];
  autocomplete?: string;
  maxlength?: number;
}

export interface QrType {
  id: string;
  label: string;
  /** One line under the fields: what happens when someone scans. */
  scan: string;
  /** SVG path data for a 24px stroke icon. */
  icon: string;
  fields: QrField[];
}

export const qrTypes: QrType[] = [
  {
    id: 'link',
    label: 'Link',
    scan: 'Phones open the page in the browser.',
    icon: 'M10 14a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-1 1M14 10a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l1-1',
    fields: [
      {
        name: 'url',
        label: 'Website address',
        type: 'url',
        placeholder: 'https://example.com',
        required: true,
        wide: true,
        autocomplete: 'url',
      },
    ],
  },
  {
    id: 'text',
    label: 'Text',
    scan: 'Phones show the text on screen, ready to copy. Nothing is opened.',
    icon: 'M5 6h14M5 11h14M5 16h9',
    fields: [
      {
        name: 'text',
        label: 'Text',
        type: 'textarea',
        placeholder: 'A note, a code, instructions or a short message',
        required: true,
        wide: true,
        maxlength: 2331,
      },
    ],
  },
  {
    id: 'file',
    label: 'PDF or file',
    scan: 'Phones open the file from where it is stored: a PDF, image, Word document, spreadsheet or slides.',
    icon: 'M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8zM14 3v5h5M9 13h6M9 17h4',
    fields: [
      {
        name: 'kind',
        label: 'File type',
        type: 'select',
        options: [
          ['PDF', 'PDF'],
          ['image', 'Image (JPG, PNG)'],
          ['Word document', 'Word document (DOCX)'],
          ['spreadsheet', 'Spreadsheet (XLSX)'],
          ['presentation', 'Slides (PPTX)'],
          ['file', 'Other file'],
        ],
      },
      {
        name: 'url',
        label: 'Share link to the file',
        type: 'url',
        placeholder: 'https://drive.google.com/file/d/…',
        required: true,
        hint: 'Upload the file to your website, Google Drive, Dropbox or OneDrive first, then paste its public share link here.',
      },
    ],
  },
  {
    id: 'wifi',
    label: 'Wi-Fi',
    scan: 'Phones offer to join the network without typing the password.',
    icon: 'M2 9a15 15 0 0 1 20 0M5 12.5a10 10 0 0 1 14 0M8.5 16a5 5 0 0 1 7 0M12 19.5h.01',
    fields: [
      { name: 'ssid', label: 'Network name (SSID)', required: true, autocomplete: 'off' },
      {
        name: 'security',
        label: 'Security',
        type: 'select',
        options: [
          ['WPA', 'WPA, WPA2 or WPA3'],
          ['WEP', 'WEP (older routers)'],
          ['nopass', 'No password'],
        ],
      },
      { name: 'password', label: 'Password', type: 'password', autocomplete: 'off' },
    ],
  },
  {
    id: 'email',
    label: 'Email',
    scan: 'Phones open a new email with the address, subject and message filled in.',
    icon: 'M3 6h18v12H3zM3 7l9 6 9-6',
    fields: [
      {
        name: 'to',
        label: 'Email address',
        type: 'email',
        required: true,
        placeholder: 'hello@example.com',
      },
      { name: 'subject', label: 'Subject', placeholder: 'Optional' },
      { name: 'body', label: 'Message', type: 'textarea', placeholder: 'Optional', wide: true },
    ],
  },
  {
    id: 'phone',
    label: 'Phone',
    scan: 'Phones offer to call the number.',
    icon: 'M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2',
    fields: [
      {
        name: 'number',
        label: 'Phone number',
        type: 'tel',
        required: true,
        placeholder: '+44 20 7946 0000',
        hint: 'Include the country code so the number works from abroad.',
      },
    ],
  },
  {
    id: 'sms',
    label: 'SMS',
    scan: 'Phones open a text message to the number, with your message ready to send.',
    icon: 'M4 5h16v11H9l-5 4zM8 10h8',
    fields: [
      {
        name: 'number',
        label: 'Phone number',
        type: 'tel',
        required: true,
        placeholder: '+1 555 0100',
      },
      { name: 'message', label: 'Message', type: 'textarea', placeholder: 'Optional', wide: true },
    ],
  },
  {
    id: 'whatsapp',
    label: 'WhatsApp',
    scan: 'Phones open a WhatsApp chat with the number, with your message ready to send.',
    icon: 'M4 20l1.3-4A8 8 0 1 1 8 18.7zM9 9.5c0 3 2.5 5.5 5.5 5.5l1-1.5-2-1-1 .8a4 4 0 0 1-1.8-1.8l.8-1-1-2z',
    fields: [
      {
        name: 'number',
        label: 'WhatsApp number',
        type: 'tel',
        required: true,
        placeholder: '+61 400 000 000',
        hint: 'With the country code.',
      },
      { name: 'message', label: 'Message', type: 'textarea', placeholder: 'Optional', wide: true },
    ],
  },
  {
    id: 'contact',
    label: 'Contact card',
    scan: 'Phones offer to save the details as a new contact (vCard).',
    icon: 'M4 5h16v14H4zM9 11a2 2 0 1 0 0-4 2 2 0 0 0 0 4M6 16a3 3 0 0 1 6 0M14 9h3M14 13h3',
    fields: [
      { name: 'first', label: 'First name', autocomplete: 'off' },
      { name: 'last', label: 'Last name', autocomplete: 'off' },
      { name: 'org', label: 'Company', autocomplete: 'off' },
      { name: 'title', label: 'Job title', autocomplete: 'off' },
      { name: 'tel', label: 'Phone', type: 'tel', autocomplete: 'off' },
      { name: 'mail', label: 'Email', type: 'email', autocomplete: 'off' },
      { name: 'site', label: 'Website', type: 'url', autocomplete: 'off' },
      { name: 'address', label: 'Address', autocomplete: 'off' },
    ],
  },
  {
    id: 'location',
    label: 'Location',
    scan: 'Phones open the place in a maps app, ready for directions.',
    icon: 'M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11zM12 12.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5',
    fields: [
      {
        name: 'place',
        label: 'Address, place or coordinates',
        required: true,
        wide: true,
        placeholder: 'Eiffel Tower, Paris or 48.8584, 2.2945',
      },
    ],
  },
  {
    id: 'event',
    label: 'Event',
    scan: 'Phones offer to add the event to the calendar.',
    icon: 'M4 6h16v14H4zM4 10h16M8 3v4M16 3v4',
    fields: [
      { name: 'title', label: 'Event name', required: true, wide: true },
      { name: 'start', label: 'Starts', type: 'datetime-local', required: true },
      {
        name: 'end',
        label: 'Ends',
        type: 'datetime-local',
        hint: 'Optional. One hour if left empty.',
      },
      { name: 'where', label: 'Location', placeholder: 'Optional' },
      { name: 'details', label: 'Details', placeholder: 'Optional' },
    ],
  },
];
