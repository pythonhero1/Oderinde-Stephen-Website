// Free browser tools ported from the owner's standalone repositories (image background remover,
// QR code generator, PDF merger, JPG to PDF converter, image compressor and resizer). Each entry
// holds the page copy for FreeTool.astro, plus the questions shared by the page and its FAQPage
// structured data (SEO.astro). The tools themselves run in src/scripts/free-tools.ts.
import type { ArtVariant } from '../components/premium/PageArt.astro';

export type ToolKind = 'background' | 'qr' | 'merge' | 'jpg-pdf' | 'compress';

export interface FreeTool {
  path: string;
  kind: ToolKind;
  /** Short name used in navigation, structured data and cross-links. */
  name: string;
  note: string;
  title: string;
  highlight: string;
  lead: string;
  art: ArtVariant;
  /** Visible heading above the tool's form, and its submit button. */
  action: string;
  button: string;
  /** Short reassurance shown under the tool. */
  privacy: string;
  applicationCategory: string;
  audiences: [string, string][];
  whyLead: string;
  reasons: [string, string][];
  steps: [string, string][];
  tips: string[];
  limits: string[];
  faqs: [string, string][];
  related: [string, string][];
  cta: string;
  /** Extra card sections shown after "Who it is for". */
  sections?: {
    id: string;
    eyebrow: string;
    title: string;
    highlight: string;
    lead: string;
    items: [string, string][];
  }[];
}

const onDevice =
  'Your files are processed in your browser and are never uploaded to this website or stored anywhere.';

export const freeTools: FreeTool[] = [
  {
    path: 'image-background-remover',
    kind: 'background',
    name: 'Image Background Remover',
    note: 'Transparent PNG cut-outs',
    title: 'Image background',
    highlight: 'remover',
    lead: 'Remove the background from a photo in your browser, fix any rough edges by hand and download the subject as a transparent PNG. Useful for product photos, profile pictures, logos and website graphics. Free, with no sign-up and no upload.',
    art: 'store',
    action: 'Remove a background',
    button: 'Remove background',
    privacy:
      'Your image is processed on your device and is never uploaded. The first time you use the tool, your browser downloads the background removal model from IMG.LY’s servers: about 200 MB for Best edges, or about 60 MB for Faster.',
    applicationCategory: 'MultimediaApplication',
    audiences: [
      [
        'Online shops',
        'Put product photos on a clean white or brand-coloured background so a collection page looks consistent, even when the photos were taken in different places.',
      ],
      [
        'Business owners',
        'Cut out a team photo, a product or a logo for your website, a flyer or a social post without booking a designer for a small job.',
      ],
      [
        'Designers and developers',
        'Prepare quick cut-outs for mockups, hero images and presentations, and tidy the edges with the built-in brushes before you download.',
      ],
      [
        'Marketers and social media managers',
        'Make thumbnails, banners and adverts where the subject sits over a colour, pattern or second photo.',
      ],
    ],
    whyLead: 'A clean cut-out lets the same photo work on a product page, an advert and a slide.',
    reasons: [
      [
        'Consistent product pages',
        'Product photos on the same background make a catalogue easier to scan and help the products, not the setting, stand out.',
      ],
      [
        'Images that fit any layout',
        'A transparent PNG can sit over any colour or section of a page, so one cut-out works across your website, adverts and documents.',
      ],
      [
        'Private by design',
        'The image never leaves your device, which matters for unreleased products, client work and photos of people.',
      ],
      [
        'Faster small jobs',
        'Simple cut-outs take seconds rather than a round of emails with a designer, leaving design time for the work that needs it.',
      ],
    ],
    steps: [
      [
        'Choose an image',
        'Select a JPG, PNG, WebP or AVIF photo and choose Best edges or Faster. The clearer the subject, the cleaner the result.',
      ],
      [
        'Remove the background',
        'Select Remove background. The first run downloads the model, so it takes longer than later runs.',
      ],
      [
        'Check and fix the cut-out',
        'The editor shows the result on a checked pattern, which marks the transparent areas. Paint with Erase or Restore to fix any spots, zoom in for detail and hold the compare button to see the original.',
      ],
      [
        'Download the PNG',
        'Save the transparent PNG and place it on any background in your website builder, design tool or document.',
      ],
    ],
    tips: [
      'Use a photo where the subject is in focus and clearly separated from the background, with even lighting.',
      'Plain or blurred backgrounds give cleaner edges than busy scenes with similar colours to the subject.',
      'Hair, fur, glass and fine detail are the hardest parts. Zoom in, switch the backdrop to white or black, and use a small Restore brush to bring back detail.',
      'For a website, convert the PNG to WebP with the image compressor once you have placed it on its final background, to keep the file small.',
      'On an older phone or a slow connection, choose Faster: the first download is much smaller, though the edges are rougher. A laptop or desktop is quicker for several images.',
    ],
    limits: [
      'Choosing which object to keep automatically. It keeps the main subject it detects, though you can erase anything else by hand.',
      'Rebuilding see-through detail such as wisps of hair, smoke or glass. The brushes keep or remove parts of the photo; they cannot redraw them.',
      'Several images at once. Process one image at a time.',
      'Very large images on low-memory devices, which may fail. Resize the photo first if that happens.',
    ],
    faqs: [
      [
        'Is the background remover free?',
        'Yes. Choose an image, remove the background and download the transparent PNG. There is no sign-up, watermark or limit on the number of images.',
      ],
      [
        'Is my image uploaded anywhere?',
        'No. The image is processed in your browser on your own device. Only the background removal model is downloaded, from IMG.LY’s servers, the first time you use the tool.',
      ],
      [
        'Why is the first run slow?',
        'Your browser downloads the AI model and its runtime before the first image: about 200 MB for Best edges, or about 60 MB for Faster. Later images in the same visit start much sooner, and your browser may keep the files for future visits. In browsers with WebGPU, Best edges runs on your graphics card, which is much faster.',
      ],
      [
        'What file do I get?',
        'A PNG with a transparent background, named after your original file. PNG keeps the transparency that JPG cannot store.',
      ],
      [
        'Which image formats can I use?',
        'JPG, PNG, WebP and AVIF. If your phone saves photos as HEIC, export or share them as JPG first.',
      ],
      [
        'How do I put the cut-out on a white or coloured background?',
        'Place the transparent PNG over the colour in your website builder, design tool, presentation or document. Most tools also let you set a background colour behind an image.',
      ],
      [
        'Can I fix mistakes in the cut-out?',
        'Yes. After the background is removed, paint with Erase to remove leftover background or Restore to bring back parts of the subject. You can change the brush size, zoom in, undo strokes and compare with the original before you download.',
      ],
      [
        'Why are some edges rough or missing?',
        'Fine detail such as hair, and subjects that share colours with the background, are hard to separate automatically. Use Erase and Restore in the editor to fix them by hand. A sharper photo with a plainer background also gives a cleaner result.',
      ],
      [
        'Which technology does it use?',
        'Background removal uses IMG.LY’s open-source background removal library, licensed under AGPL-3.0, running in your browser.',
      ],
    ],
    related: [
      ['Ecommerce development', '/ecommerce-development/'],
      ['Product page specification checklist', '/ecommerce-product-page-specification-checklist/'],
      ['Where to find business website images', '/where-to-find-business-website-images/'],
      ['Shopify store setup', '/platforms/shopify/store-setup/'],
    ],
    cta: 'Need product pages that sell, not just clean photos?',
  },
  {
    path: 'qr-code-generator',
    kind: 'qr',
    name: 'QR Code Generator',
    note: 'Links, PDFs, Wi-Fi, contacts and more',
    title: 'QR code',
    highlight: 'generator',
    lead: 'Make a QR code for a link, text, a PDF or other file, Wi-Fi, a contact card, email, phone, SMS, WhatsApp, a location or an event. Download it as a PNG or a sharp SVG for print. The codes do not expire and do not track scans. Free, with no sign-up.',
    art: 'browser',
    action: 'Create a QR code',
    button: 'Generate QR code',
    privacy:
      'The QR code is created in your browser. What you enter, including Wi-Fi passwords and contact details, is never sent to this website or stored anywhere.',
    applicationCategory: 'UtilitiesApplication',
    audiences: [
      [
        'Shops, cafés and restaurants',
        'Link table cards, menus, windows and receipts to your menu, booking page, reviews or online shop, and put a Wi-Fi code on the counter so guests can join without asking.',
      ],
      [
        'Service businesses',
        'Add a contact card code to business cards and vans, a WhatsApp code to flyers, and a PDF code to quotes that links to your full price list or brochure.',
      ],
      [
        'Event organisers',
        'Point posters, tickets and badges to the programme PDF, a registration form, the venue on a map or a calendar entry people can save in one scan.',
      ],
      [
        'Designers and printers',
        'Download an SVG that stays sharp at any size, ready for packaging, signage and print artwork.',
      ],
    ],
    whyLead: 'A QR code connects printed material to the right page, file or action.',
    reasons: [
      [
        'From paper to page in one scan',
        'A QR code saves people typing a long address, a Wi-Fi password or a phone number, which makes printed material a direct route to you.',
      ],
      [
        'Codes that never expire',
        'These are static QR codes: the content is stored in the code itself, so it keeps working without a subscription or a redirect service.',
      ],
      [
        'No tracking',
        'Scans go straight to your link, file or contact details without passing through another company’s servers first.',
      ],
      [
        'Print-ready files',
        'The SVG download is a vector file, so it stays crisp on a sticker or a large banner alike.',
      ],
    ],
    sections: [
      {
        id: 'qr-types',
        eyebrow: 'WHAT IT MAKES',
        title: 'What you can put in a',
        highlight: 'QR code',
        lead: 'Choose the type first, so the phone that scans the code knows what to do with it.',
        items: [
          [
            'Link',
            'Any web page: your home page, menu, booking form, reviews page, online shop or a Google Form. Phones open it in the browser.',
          ],
          [
            'PDF, image or document',
            'A menu, brochure, price list, manual, photo, Word document, spreadsheet or slides. The code links to where the file is stored online, so people can view or download it.',
          ],
          [
            'Plain text',
            'A short note, instructions, a serial number or a discount code, shown on screen when scanned. Up to 2,331 bytes, about 2,300 English characters.',
          ],
          [
            'Wi-Fi',
            'The network name and password, so guests join in one scan without typing. Works with the camera on iPhone and Android.',
          ],
          [
            'Contact card (vCard)',
            'Name, company, job title, phone, email, website and address, saved to the phone’s contacts in one tap. Popular on business cards and name badges.',
          ],
          [
            'Email, phone, SMS and WhatsApp',
            'Start an email with the subject filled in, call a number, or open a text or WhatsApp chat with your message ready to send.',
          ],
          [
            'Location',
            'An address, a place name or coordinates, opened in a maps app ready for directions.',
          ],
          [
            'Calendar event',
            'The event name, start and end time, place and details, added to the calendar in one scan.',
          ],
        ],
      },
      {
        id: 'pdf-qr-code',
        eyebrow: 'FILES',
        title: 'How to make a QR code for a',
        highlight: 'PDF or file',
        lead: 'A QR code holds only a little text, so it cannot contain the file itself. It holds a link to where the file is stored. Put the file online, then make a code for its share link.',
        items: [
          [
            'On your website',
            'Upload the PDF or image to your website’s media library and copy its address. This is the best option for menus and brochures, because you can replace the file later under the same address without reprinting the code.',
          ],
          [
            'Google Drive',
            'Upload the file, select Share, set General access to “Anyone with the link” and copy the link. Without that setting, people who scan are asked to sign in.',
          ],
          [
            'Dropbox',
            'Select Share, then Copy link. A link ending in ?dl=0 opens a preview; change it to ?dl=1 if you want the file to download straight away.',
          ],
          [
            'OneDrive',
            'Select Share, choose “Anyone with the link can view” and copy the link. Some work accounts only allow sharing inside your organisation.',
          ],
        ],
      },
    ],
    steps: [
      [
        'Choose what the code opens',
        'Pick Link, Text, PDF or file, Wi-Fi, Contact card, Email, Phone, SMS, WhatsApp, Location or Event.',
      ],
      [
        'Fill in the details',
        'Enter the address, text or details. For a PDF, image or document, paste its public share link.',
      ],
      [
        'Generate and test',
        'Choose a PNG size, select Generate QR code, then scan the preview with your phone camera to check it does what you expect.',
      ],
      [
        'Download',
        'Save the PNG for screens and documents, or the SVG for print and design software.',
      ],
    ],
    tips: [
      'Always scan the code with an iPhone and an Android phone before printing, and check it opens, joins or saves exactly what you expect.',
      'Less content makes a simpler code that scans more easily. Link to a page rather than putting long text in the code.',
      'For a file, test the share link in a private browser window first. If it asks you to sign in, people who scan will be asked too.',
      'Keep a dark code on a light background with the white border around it. Inverted or low-contrast codes can fail to scan.',
      'Print codes at least 2 cm wide, and larger for posters or dense codes such as contact cards.',
    ],
    limits: [
      'Storing a file inside the code. A PDF, image or document has to be online, and the code links to it.',
      'Changing the destination after printing. A static code always opens the content inside it, so link to a page or file you can update.',
      'Counting scans. Use analytics on the page the code links to, for example a campaign link, instead.',
      'Logos, colours or custom shapes inside the code.',
      'Formatted text. Text codes show plain text only, without bold, headings or links.',
    ],
    faqs: [
      [
        'Is the QR code generator free?',
        'Yes. Choose a type, generate the code and download it as PNG and SVG. There is no sign-up, watermark or limit.',
      ],
      [
        'How do I make a QR code for a PDF?',
        'Put the PDF online first, on your website, Google Drive, Dropbox or OneDrive, and copy its public share link. Choose PDF or file, paste the link and generate the code. Scanning it opens the PDF.',
      ],
      [
        'Can I make a QR code for an image, Word document or other file?',
        'Yes, in the same way as a PDF. Upload the image, DOCX, spreadsheet or slides, make the share link public, and paste it under PDF or file. The code links to the file rather than containing it.',
      ],
      [
        'How do I make a Wi-Fi QR code?',
        'Choose Wi-Fi, enter the network name and password and pick the security type, which is WPA for most routers. Scanning the code with a phone camera offers to join the network.',
      ],
      [
        'Can I put my contact details in a QR code?',
        'Yes. Choose Contact card and fill in the details you want to share. The code holds a vCard, so phones offer to save it as a new contact.',
      ],
      [
        'Can a QR code show text without opening a website?',
        'Yes. Choose Text and type up to about 2,300 characters. Phones show the text on screen when the code is scanned. Shorter text makes a code that is easier to scan.',
      ],
      [
        'Do the QR codes expire?',
        'No. These are static QR codes: the content is stored in the code itself, so it keeps working for as long as the page or file it points to exists.',
      ],
      [
        'Can I change the link after printing?',
        'Not in the code itself. To keep that flexibility, point the code to a page or file on your own website and update that, or redirect its address, when you need to.',
      ],
      [
        'Can I track how many people scan the code?',
        'The code does not track scans. To measure visits, add campaign parameters to the link, such as ?utm_source=flyer, and check them in your website analytics.',
      ],
      [
        'Should I download the PNG or the SVG?',
        'Use the PNG for websites, emails and documents. Use the SVG for print, packaging and design software, because it stays sharp at any size.',
      ],
      [
        'Why will my QR code not scan?',
        'Check that it is large enough, dark on a light background, has its white border and is not stretched or blurred. Long text and full contact cards make dense codes, so print those larger.',
      ],
      [
        'Is what I enter stored?',
        'No. The code is created in your browser, and what you type, including Wi-Fi passwords, is never sent to this website.',
      ],
    ],
    related: [
      ['Restaurant menu website for mobile', '/restaurant-menu-website-mobile/'],
      ['Landing page design', '/landing-page-design/'],
      ['Local business location pages', '/local-business-location-pages/'],
      ['GA4 form submission tracking', '/ga4-form-submission-tracking/'],
    ],
    cta: 'Want the page behind your QR code to win the customer?',
  },
  {
    path: 'pdf-merger',
    kind: 'merge',
    name: 'PDF Merger',
    note: 'Combine PDFs in order',
    title: 'PDF',
    highlight: 'merger',
    lead: 'Combine two or more PDF files into one document in the order you choose, then download the merged PDF. Your files stay on your device. Free, with no sign-up and no watermark.',
    art: 'merge',
    action: 'Merge PDF files',
    button: 'Merge PDFs',
    privacy: onDevice,
    applicationCategory: 'BusinessApplication',
    audiences: [
      [
        'Business owners and freelancers',
        'Send one proposal, contract or invoice pack instead of several attachments, in the order the reader needs.',
      ],
      [
        'Office and admin teams',
        'Combine scans, forms and supporting documents for an application, a report or an archive.',
      ],
      [
        'Agencies and consultants',
        'Join a cover letter, audit and pricing into a single file that is easier to forward and approve.',
      ],
      [
        'Students and job seekers',
        'Put a CV, cover letter and certificates into one PDF when an application allows only one upload.',
      ],
    ],
    whyLead: 'One document in the right order is easier to read, send and approve.',
    reasons: [
      [
        'One file is easier to read',
        'A single document in a set order is easier to review, print and forward than several separate attachments.',
      ],
      [
        'Fewer upload problems',
        'Many forms and portals accept only one file. Merging first saves splitting your application across fields.',
      ],
      [
        'Private documents stay private',
        'Contracts, invoices and personal documents are combined on your device and never uploaded.',
      ],
      ['No software to install', 'It works in a modern browser on a computer, tablet or phone.'],
    ],
    steps: [
      ['Add your PDFs', 'Choose two or more PDF files. You can add more files in several goes.'],
      [
        'Set the order',
        'Use Up and Down to arrange the files, and Remove to take one out. Pages keep their order inside each file.',
      ],
      ['Merge', 'Select Merge PDFs. Larger files take a little longer.'],
      ['Download', 'Save merged.pdf and open it once to check the pages before you send it.'],
    ],
    tips: [
      'Name your files in the order you want before adding them, so the list is easier to arrange.',
      'Remove password protection first. Locked or encrypted PDFs cannot be combined.',
      'Check the merged file’s page count, shown under the download, against the files you added.',
      'For very large scans, compress them in the software that created them before merging, to keep the result small enough to email.',
    ],
    limits: [
      'Password-protected or encrypted PDFs.',
      'Reordering or deleting individual pages inside a file. Files are added whole.',
      'Bookmarks and outlines from the original files, which may not carry over.',
      'Fillable form fields and digital signatures, which may stop working in the merged copy.',
    ],
    faqs: [
      [
        'Is the PDF merger free?',
        'Yes. Add your PDFs, set the order and download the merged file. There is no sign-up, watermark or limit on the number of files.',
      ],
      [
        'Are my PDFs uploaded?',
        'No. The files are combined in your browser on your own device and are never uploaded to this website or stored anywhere.',
      ],
      [
        'How many PDFs can I merge?',
        'Two or more. There is no set limit, but very large files depend on your device’s memory, so a phone may struggle with long scanned documents.',
      ],
      [
        'Can I change the order of the files?',
        'Yes. Use Up and Down next to each file before merging. Pages inside each file stay in their original order.',
      ],
      [
        'Why could a PDF not be read?',
        'The file may be password protected, encrypted or damaged. Open it in a PDF reader, remove the protection if you own the document, and try again.',
      ],
      [
        'Will links and bookmarks still work?',
        'Pages, text and images are copied as they are. Bookmarks may be lost, and fillable forms or digital signatures may not work in the merged copy, so keep the originals.',
      ],
      [
        'Does merging reduce quality?',
        'No. Pages are copied without being converted to images, so text stays sharp and searchable.',
      ],
      [
        'Can I merge images into a PDF?',
        'Use the JPG to PDF converter to turn photos and scans into a PDF, then merge that PDF with others here.',
      ],
    ],
    related: [
      ['Document automation', '/workflow-automation/document-automation/'],
      ['How to write a website brief', '/how-to-write-a-website-brief/'],
      ['Website project change requests', '/website-project-change-requests/'],
      ['How to price a website discovery phase', '/how-to-price-a-website-discovery-phase/'],
    ],
    cta: 'Still assembling documents by hand every week?',
  },
  {
    path: 'jpg-to-pdf-converter',
    kind: 'jpg-pdf',
    name: 'JPG to PDF Converter',
    note: 'Photos and scans to one PDF',
    title: 'JPG to PDF',
    highlight: 'converter',
    lead: 'Turn photos, scans and screenshots into one PDF, one image per A4 page, in the order you choose. Works with JPG, PNG, WebP and AVIF. Free, with no sign-up and no upload.',
    art: 'migrate',
    action: 'Convert images to PDF',
    button: 'Create PDF',
    privacy: onDevice,
    applicationCategory: 'BusinessApplication',
    audiences: [
      [
        'Anyone sending documents',
        'Turn phone photos of receipts, forms, IDs or letters into one tidy PDF for an application or an email.',
      ],
      [
        'Small business owners',
        'Collect delivery notes, receipts and signed paperwork into a single file for your bookkeeper or records.',
      ],
      [
        'Designers and agencies',
        'Combine screenshots or design exports into a simple PDF for client review or approval.',
      ],
      [
        'Students and teachers',
        'Turn photos of handwritten work, worksheets or notes into one PDF that is easy to submit and print.',
      ],
    ],
    whyLead: 'A PDF turns a batch of photos into a document people can file, print and forward.',
    reasons: [
      [
        'One file instead of many photos',
        'A single PDF keeps the pages in order and is easier to send, upload and print than a batch of image attachments.',
      ],
      [
        'Accepted almost everywhere',
        'Forms, portals and offices that will not accept image files almost always accept PDFs.',
      ],
      [
        'Consistent pages',
        'Every image is centred on an A4 page with a small margin, in portrait or landscape to match the image.',
      ],
      [
        'Private documents stay private',
        'Receipts, IDs and letters are converted on your device and never uploaded.',
      ],
    ],
    steps: [
      [
        'Choose your images',
        'Select JPG, PNG, WebP or AVIF files. You can add more in several goes.',
      ],
      ['Set the order', 'Use Up and Down to arrange the pages, and Remove to take an image out.'],
      ['Create the PDF', 'Select Create PDF. Each image becomes one A4 page.'],
      ['Download', 'Save images.pdf and check the pages before you send it.'],
    ],
    tips: [
      'Photograph documents flat, in good light, from directly above, and crop the photos before converting.',
      'Portrait images make portrait pages and landscape images make landscape pages, so rotate photos the right way first.',
      'Very large photos are reduced to 2,400 pixels on the longest side, which keeps the PDF a manageable size while staying sharp on A4.',
      'Transparent areas in PNG images become white in the PDF.',
      'To add the result to other PDFs, use the PDF merger afterwards.',
    ],
    limits: [
      'HEIC photos from some phones. Export or share them as JPG first.',
      'Making text searchable or editable. The pages are images.',
      'Page sizes other than A4, or custom margins.',
      'Animated images, which convert as a single frame.',
    ],
    faqs: [
      [
        'Is the JPG to PDF converter free?',
        'Yes. Choose your images, set the order and download the PDF. There is no sign-up, watermark or limit.',
      ],
      [
        'Are my images uploaded?',
        'No. The PDF is created in your browser on your own device, and the images are never uploaded to this website or stored anywhere.',
      ],
      [
        'Which image formats can I convert?',
        'JPG, PNG, WebP and AVIF. HEIC photos from some phones are not supported in every browser, so export or share them as JPG first.',
      ],
      [
        'What page size is the PDF?',
        'A4. Portrait images go on portrait pages and landscape images on landscape pages, centred with a small margin.',
      ],
      [
        'Can I put several images on one page?',
        'Not with this tool. Each image becomes its own page. To combine several images on one page, arrange them in a document or design tool first.',
      ],
      [
        'Will the PDF be very large?',
        'Images are resized to at most 2,400 pixels on the longest side and saved as high-quality JPEG, which keeps files reasonable. Many full-resolution photos will still make a larger file.',
      ],
      [
        'Is the text in my scans searchable?',
        'No. Each page is an image. To search or copy the text, run the PDF through a reader or scanner app with text recognition (OCR).',
      ],
      [
        'Can I add the images to an existing PDF?',
        'Yes. Create the PDF here, then combine it with your other file in the PDF merger.',
      ],
    ],
    related: [
      ['Document automation', '/workflow-automation/document-automation/'],
      ['Prepare website content before design', '/prepare-website-content-before-design/'],
      ['Where to find business website images', '/where-to-find-business-website-images/'],
      [
        'Collect actionable website design feedback',
        '/collect-actionable-website-design-feedback/',
      ],
    ],
    cta: 'Turning paperwork into a website form or automated workflow?',
  },
  {
    path: 'image-compressor-resizer',
    kind: 'compress',
    name: 'Image Compressor & Resizer',
    note: 'Smaller, faster images',
    title: 'Image compressor',
    highlight: 'and resizer',
    lead: 'Resize images to exact dimensions, compress them under a file size limit and convert them to WebP, JPG or PNG. Process several images at once in your browser, with no upload. Free, with no sign-up.',
    art: 'systems',
    action: 'Compress and resize images',
    button: 'Process images',
    privacy: onDevice,
    applicationCategory: 'MultimediaApplication',
    audiences: [
      [
        'Website owners',
        'Shrink photos before uploading them to WordPress, Shopify, Wix or Squarespace, so pages load faster for visitors.',
      ],
      [
        'Online shops',
        'Give product images consistent dimensions and smaller files across the whole catalogue.',
      ],
      [
        'Bloggers and marketers',
        'Prepare article images, email graphics and social posts at the size each platform needs.',
      ],
      [
        'Anyone filling in forms',
        'Get a photo or scan under an upload limit such as 200 KB or 1 MB without installing software.',
      ],
    ],
    whyLead: 'Right-sized images are one of the simplest ways to make a website feel faster.',
    reasons: [
      [
        'Faster pages',
        'Images are often the heaviest part of a page. Smaller files load sooner, especially on mobile connections.',
      ],
      [
        'Better search performance',
        'Page speed is part of how people experience a site, and Google measures loading in its Core Web Vitals. Right-sized images are one of the simplest improvements.',
      ],
      [
        'Upload limits met first time',
        'Set a maximum size in KB and the tool lowers the quality, and the dimensions if needed, to fit.',
      ],
      [
        'Location data removed',
        'Exported images do not keep the original’s metadata, such as camera details or GPS location from a phone.',
      ],
    ],
    steps: [
      [
        'Choose images',
        'Select one or more JPG, PNG, WebP or AVIF files. You can add more in several goes.',
      ],
      ['Pick the output', 'Choose WebP, JPG or PNG, and optionally a maximum file size in KB.'],
      [
        'Set dimensions if needed',
        'Enter a width or a height to resize in proportion, or both for exact dimensions. Leave them empty to keep the size.',
      ],
      [
        'Process and download',
        'Select Process images, compare the before and after sizes, and download each result.',
      ],
    ],
    tips: [
      'For websites, WebP usually gives the smallest file at good quality, and all current browsers display it.',
      'Use JPG where WebP is not accepted, for example some email tools and older systems.',
      'Keep PNG for logos, screenshots and graphics with transparency. Photos are much larger as PNG.',
      'Resize to the largest size the image will actually be displayed. A 4,000-pixel photo in an 800-pixel column wastes data.',
      'Entering both width and height sets exact dimensions and can stretch the image if the proportions differ. Enter one to keep proportions.',
    ],
    limits: [
      'Reaching a size limit for PNG by quality alone. PNG is lossless, so only smaller dimensions reduce it.',
      'Keeping transparency in JPG, which fills transparent areas with white.',
      'Animated GIFs or HEIC photos.',
      'Images larger than 40 megapixels after resizing.',
    ],
    faqs: [
      [
        'Is the image compressor free?',
        'Yes. Choose your images, set the format, size limit or dimensions, and download the results. There is no sign-up, watermark or limit.',
      ],
      [
        'Are my images uploaded?',
        'No. Images are processed in your browser on your own device and are never uploaded to this website or stored anywhere.',
      ],
      [
        'How do I get an image under a size limit, such as 100 KB?',
        'Enter the limit in Max size in KB. For WebP and JPG the tool lowers the quality first, then the dimensions if needed. The result shows the new size, and warns you if it could not reach the limit.',
      ],
      [
        'Which format should I choose?',
        'WebP for websites, JPG where WebP is not accepted, and PNG for logos, screenshots and images that need transparency.',
      ],
      [
        'How do I resize without stretching the image?',
        'Enter only the width or only the height. The other side is calculated to keep the original proportions.',
      ],
      [
        'Can I process several images at once?',
        'Yes. Add as many images as you need; each one gets its own preview and download with the same settings.',
      ],
      [
        'Does compression remove photo location data?',
        'Yes. The exported image is redrawn in your browser, so metadata such as camera details and GPS location is not carried over.',
      ],
      [
        'What size should images be for a website?',
        'Roughly the largest width they appear at on screen, often 1,200 to 2,000 pixels for full-width images and less for images in columns, saved as WebP.',
      ],
    ],
    related: [
      ['Website performance', '/website-performance/'],
      ['Why your hero image LCP is still slow', '/why-hero-image-lcp-is-still-slow/'],
      ['Responsive images and mobile art direction', '/responsive-images-mobile-art-direction/'],
      ['WordPress speed optimisation', '/platforms/wordpress/speed-optimisation/'],
    ],
    cta: 'Is your website still slow after compressing the images?',
  },
];

export const freeToolFor = (path: string) => freeTools.find((tool) => tool.path === path);
