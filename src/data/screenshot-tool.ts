// Website screenshot generator (/website-screenshot-generator/): page copy, plus questions shared
// by the page and its FAQPage structured data.

// Who the tool is for: [icon path (24 × 24 line icon), title, text].
export const screenshotAudiences: [string, string, string][] = [
  [
    'M3 10.5L12 4l9 6.5M5 9v11h14V9M10 20v-6h4v6',
    'Business owners',
    'See your website the way customers do on a laptop and a phone, without borrowing devices. Spot a broken menu, a cut-off button or text that is too small before a customer does.',
  ],
  [
    'M8 7l-5 5 5 5M16 7l5 5-5 5M13.5 4.5l-3 15',
    'Web designers and developers',
    'Check responsive layouts after a launch or an update, attach screenshots to handover notes and bug reports, and keep before-and-after records of a redesign.',
  ],
  [
    'M4 7h16v12H4zM9 7V5h6v2M4 12h16',
    'Agencies and freelancers',
    'Add desktop and mobile captures of a prospect’s current site to proposals and audits, and present finished work to clients in a laptop and phone mockup.',
  ],
  [
    'M4 19V9M10 19V5M16 19v-7M22 19H2',
    'Marketers and SEO specialists',
    'Record how a landing page, campaign page or article looked on the day it went live, then compare it after design, content or offer changes.',
  ],
  [
    'M4 5h16v11H8l-4 4zM8 9.5h8M8 12.5h5',
    'Content and support teams',
    'Show exactly what a visitor sees when you report a layout problem, write a help article or brief a colleague, instead of describing it in words.',
  ],
  [
    'M3 8l9-4 9 4-9 4zM7 10v5c0 1.5 2.2 3 5 3s5-1.5 5-3v-5',
    'Students and job seekers',
    'Build portfolio and case-study images from live projects, with matching desktop and mobile views and a mockup ready for a CV site or LinkedIn post.',
  ],
];

// Why website screenshots matter: [title, text].
export const screenshotReasons: [string, string][] = [
  [
    'Visitors arrive on different screens',
    'A layout that looks right on a wide monitor can wrap, overlap or hide content on a phone. Seeing both views side by side is the quickest way to notice before visitors do.',
  ],
  [
    'Google looks at the mobile version',
    'Google mainly uses the mobile version of a page’s content for indexing and ranking, so the mobile view is the one to check first when a page is not performing in search.',
  ],
  [
    'A dated website snapshot',
    'A website snapshot is a screenshot kept as a record of a page on a given day. Pages change with every update, plugin or theme change, so snapshots help before a redesign or migration and when you need to check what was published.',
  ],
  [
    'Clearer feedback, fewer emails',
    'One screenshot shows the problem and its surroundings, which saves rounds of back-and-forth with a designer, developer, client or support team.',
  ],
  [
    'Proof that a change worked',
    'After a launch, migration or update, capture your key pages on both screen sizes to confirm nothing broke, then keep the images with the project notes.',
  ],
  [
    'Stronger proposals and portfolios',
    'Real captures of real pages are more convincing than descriptions, and a device mockup presents them in a clean, consistent format.',
  ],
];

// Tips for good captures and what the tool cannot capture.
export const screenshotTips: string[] = [
  'Paste the exact page you need, including its path, such as example.com/pricing. The homepage is not always the page with the problem.',
  'Choose Visible screen to check what visitors see first, and Full page for a complete record or a design review.',
  'Cookie and consent banners are hidden automatically so the page itself stays visible. Other pop-ups, such as newsletter sign-ups or country selectors, may still appear.',
  'If part of a full-page capture is blank, the site may load images only as you scroll. Capture again, or use Visible screen for that part of the page.',
  'Very long pages take longer to capture. If a full-page capture times out, try again or use Visible screen.',
  'Each capture takes two screenshots. If the screenshot service is busy, the page waits and tries again on its own; for many captures, leave a short pause between them.',
  'Add the date to the file names when you save them, such as example-com-mobile-2026-12-14.png, so you can compare versions later.',
];

export const screenshotLimits: string[] = [
  'Pages behind a login, a paywall or a members’ area.',
  'Sites that block automated browsers or show a security check first.',
  'Private addresses: local development sites, IP addresses and intranet pages.',
  'Open menus, hover effects and later form steps. The page is captured as it first loads.',
  'A specific phone model. The mobile view is a 390 px wide browser window with touch turned on, the width of most current phones.',
];

export const screenshotFaqs: [string, string][] = [
  [
    'What size are the screenshots?',
    'The desktop viewport is 1440 × 900 pixels and the mobile viewport is 390 × 844 pixels. With Full page selected, each image extends vertically to include the rest of the page.',
  ],
  [
    'What is a website snapshot?',
    'A website snapshot is an image of how a page looked when it was captured. This generator saves snapshots as PNG screenshots of the desktop and mobile views. It does not save a copy of the site’s files that you can browse later.',
  ],
  [
    'Can I take a full page screenshot of a website?',
    'Yes. Choose Full page before you select Generate snapshots, and both the desktop and mobile screenshots include the whole scrollable page, not just the first screen.',
  ],
  [
    'What does the device mockup include?',
    'A laptop showing the top of the desktop capture and a phone showing the top of the mobile capture, saved as an 1800 × 1120 PNG. The background is transparent unless you choose a colour or add your own image.',
  ],
  [
    'Can I turn my own screenshot into a mockup?',
    'Not at the moment. The mockup is made from the desktop and mobile captures taken here, so enter the page’s URL and the mockup is created from it. You can add your own image as the background.',
  ],
  [
    'Can I change the mockup’s background, size or colour?',
    'Yes. Under the mockup, choose a transparent background, a solid colour or your own background image, pick one of five device finishes or any colour with the colour picker, and use the size slider to leave space around the devices. Select Reset to go back to the default. Background images are processed in your browser and are not uploaded.',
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
    'Is this screenshot and mockup generator free?',
    'Yes. Enter a public web address, generate the desktop and mobile screenshots and download them as PNG files, along with a laptop and phone mockup. There is no sign-up and no watermark.',
  ],
  [
    'Are the websites I capture stored?',
    'No. The address is sent to Cloudflare’s browser service to load the page and take the screenshot, and the image comes straight back to your browser. Neither the address nor the image is saved on this website.',
  ],
  [
    'Are cookie banners included in the screenshot?',
    'No. Cookie and consent banners from the common consent tools, and other banners that ask you to accept or reject cookies, are hidden so the page itself is visible. A few sites block this, and their banner may still show.',
  ],
  [
    'Why does the screenshot look different from what I see in my browser?',
    'The page is loaded in a fresh browser with no login, saved cookies or extensions. Sites can also show a different language, region, offer or test version to different visitors, so the capture shows what a first-time visitor sees.',
  ],
  [
    'How is this different from taking a screenshot on my own computer or phone?',
    'You get the desktop and mobile views of the same page at once, from a clean browser, at consistent sizes. Full page captures include the whole scrollable page without stitching images together.',
  ],
  [
    'What file format are the downloads?',
    'Screenshots and mockups download as PNG files, which keep text and edges sharp. If you need a smaller file for email or a website, convert the PNG to WebP or JPG with the free image compressor on this site.',
  ],
  [
    'Can I capture just one section of a page?',
    'Not directly. Capture the visible screen or the full page, then crop the downloaded PNG to the section you need.',
  ],
  [
    'What does “The screenshot service is busy” mean?',
    'The screenshot service handles a limited number of captures each minute. The page waits and tries again automatically; if the message stays, wait a minute and select Generate snapshots again.',
  ],
  [
    'Can I use screenshots of other people’s websites?',
    'Screenshots are commonly used for reviews, audits, research and feedback. If you plan to publish a screenshot of someone else’s website, for example in a portfolio, article or advert, make sure you have permission to use its logos, photos and text.',
  ],
];
