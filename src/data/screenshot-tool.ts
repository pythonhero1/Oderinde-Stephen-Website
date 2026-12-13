// Website screenshot generator (/website-screenshot-generator/): questions shared by the page
// and its FAQPage structured data.
export const screenshotFaqs: [string, string][] = [
  [
    'What size are the screenshots?',
    'The desktop viewport is 1440 × 900 pixels and the mobile viewport is 390 × 844 pixels. With Full page selected, each image extends vertically to include the rest of the page.',
  ],
  [
    'Can I capture a page that requires a login?',
    'The generator captures publicly accessible pages. A page behind a login or a browser verification challenge may show that screen instead of the page you expected.',
  ],
  [
    'Why do the desktop and mobile screenshots look different?',
    'Responsive sites can rearrange menus, columns and images at smaller screen widths. Comparing the two views helps you spot layout differences before sharing a page.',
  ],
  [
    'Is the screenshot generator free?',
    'Yes. Enter a public web address, generate the desktop and mobile screenshots and download them as PNG files, along with a laptop and phone mockup. There is no sign-up.',
  ],
  [
    'Are the websites I capture stored?',
    'No. The address is sent to Cloudflare’s browser service to load the page and take the screenshot, and the image comes straight back to your browser. Neither the address nor the image is saved on this website.',
  ],
];
