// Transcripts of the site videos, split by chapter. Drafted with speech-to-text from the audio
// and corrected by hand (UK spelling, product names); the captions in public/videos/*.vtt match.
// `start` is the chapter's start in seconds.
import type { VideoKey } from './videos';

export const videoChapters: Record<VideoKey, { name: string; start: number; text: string }[]> = {
  about: [
    {
      name: 'Who I am',
      start: 0,
      text: "Hello, I'm Stephen. I'm a website designer and developer. Here's a quick introduction so you know who you'd be working with. I've been building websites since 2020. Business websites, online stores, bilingual platforms, author websites, and the systems that connect them.",
    },
    {
      name: 'Who I help',
      start: 20,
      text: "I work with three kinds of clients: business owners who need a website that brings in enquiries; individuals and creators like authors and coaches with a story to share; and agencies who need white-label builds delivered under their own brand. The industries are just as varied. Construction, security, finance, engineering, health and fitness, startups, publishing, and e-commerce. And if your industry isn't on the list, I can build something custom for it.",
    },
    {
      name: 'How I work',
      start: 53,
      text: 'I work across platforms too. WordPress, Shopify, Wix, Squarespace, Framer and Webflow. But the goal always comes before the platform. Because every website I build has three jobs. It should say clearly what you offer. It should guide visitors to take action. And it should be easy to update as your business grows.',
    },
    {
      name: 'What to expect',
      start: 76,
      text: "So what can you expect when we work together? You speak directly with me, the person doing the work. You know what's included before anything starts. You review the progress and give feedback along the way. And you learn how to manage the finished website. It all happens online, so I can work with you wherever you are in the world.",
    },
    {
      name: 'How to start',
      start: 98,
      text: "Not sure what you need yet? Explore the solutions menu. It lists everything I can help with. Websites and stores, platforms, systems and automation, and moving from one platform to another. Pick the one you need, and its page explains how I can help. When you're ready to start, type your website address on the home page and click Get my proposal. The proposal page opens with your address filled in and a live preview of your site. Tell me what you need, like a redesign, an online store, or a booking system. Then choose a budget and a timeline. Continue to your details. Add your name, your email, and anything I should know. Tick the box and send your request. I review your website personally, then email you a written proposal with the scope, a timeline, and a fixed price. It's free with no obligation. No website yet? Leave the address empty or book a free call instead. So tell me, what do you want your website to achieve? Get a free proposal or book a free call and let's build it together.",
    },
  ],
  walkthrough: [
    {
      name: 'Introduction',
      start: 0,
      text: "Hi, I'm Stephen. I design and build websites. This is how a website project runs with me, from the first call to a live website. Let me walk you through it on my own site. Every project follows five steps. Pick one on the wheel and you see what happens and exactly what you receive.",
    },
    {
      name: 'Step 1: Discover',
      start: 22,
      text: 'Step one, discover. On the contact page, there are three ways to start. Enter your website for a free written proposal, book a free call or use the project form. The form takes about two minutes. Choose what you need, add a budget and a timeline if you have them, then tell me about your goals. Your enquiry builds up beside the form as you go and I read every message personally. You receive a written proposal with a clear scope and a fixed price.',
    },
    {
      name: 'Step 2: Plan and design',
      start: 54,
      text: 'Step two, plan and design. We agree the pages and the key messages. Then you approve a visual design before any build work starts.',
    },
    {
      name: 'Step 3: Build',
      start: 64,
      text: 'Step three, build on the platform that suits you. That could be WordPress with Elementor, Divi or Bricks, Shopify or WooCommerce if you sell online, or Wix, Squarespace, Framer or Webflow. Figma handles the design and n8n, Make and Zapier handle the automation. You get a private preview link so you can review the site as it grows.',
    },
    {
      name: 'Step 4: Launch',
      start: 89,
      text: "Step four, launch. I test phones, speed, forms, tracking and search setup before the site goes live. You can test a website yourself too. This is my free technology detector checking the site you're looking at right now. It shows what a website is built with, the evidence behind each match and how it does on search and AI readiness. There are more free tools as well for screenshots, images, PDFs and QR codes.",
    },
    {
      name: 'Step 5: Grow',
      start: 119,
      text: "Step five, grow. Care is optional. Updates, backups and improvements based on what visitors actually do. And if you want proof first, the portfolio shows real projects with links to the live websites. Five steps, one developer, no surprises. Enter your website for a free proposal or book a free call and let's get started.",
    },
  ],
  // The Emberlund case study video: one part, from the owner's caption file.
  emberlund: [
    {
      name: 'Walkthrough',
      start: 0,
      text: "This is Emberlund, a concept lighting store that opens in the dark. Pull the cord, and the lamps come on, one by one. Every lamp has its own switch. And its light falls where real light would: on the wall, on the table, on the letters. By day, a lamp is something you look at. By night, it decides how everything else looks. So this sentence proves it. The sun sets, and you carry the only lamp. Keep scrolling, and all twelve lamps swing past in 3D. Step through a lamp, and into four different rooms. Watch one lamp come apart, go back together, and switch on. The shop isn't a grid. It's a showroom. Flip a switch, and only the lamps that suit that room stay lit. Prefer a simple list? It's one click away, with every filter you'd expect. On the product page, turn the lamp around. Then make its light warmer, or cooler. Add it to your bag, and it flies there. The checkout is a demo, but it works all the way through. It's built for phones, for keyboards, and for screen readers. Emberlund was designed and built by Oderinde Stephen. If you want a website people remember, let's build yours. Visit oderindestephen.com, and get in touch.",
    },
  ],
  // The Wrackney case study video: one part, from the owner's caption file.
  wrackney: [
    {
      name: 'Walkthrough',
      start: 0,
      text: "This is Wrackney, a concept hotel on a tidal island. Pull the sea up the window, and the whole room changes with it. Switch off the lamps, and you're sitting in the dark, under the sea. There are four rooms. Point at a name. The lamps go down, and come up again in the next one. Or scroll, and watch one sea fill all four windows. The whole island is a model on a table. Swing the lamp around it, then fill the tray. Go in close, and each place rises over the last, like a tide. At supper, one lamp hangs over a dark table, and finds each dish for you. Twice a day, the only road goes under. So the page walks you over: from the parked car, past the bell, to the front door. Until the sea takes the road back. Booking works around the tide, so every day shows when the road is dry. It's a demo, but it works all the way through. It's built for phones, for keyboards, and for screen readers. Wrackney was designed and built by Oderinde Stephen. If you want a website people remember, let's build yours. Visit oderindestephen.com, and get in touch.",
    },
  ],
  // The Foldaway case study video: one part, from the owner's caption file.
  foldaway: [
    {
      name: 'Walkthrough',
      start: 0,
      text: "This is Foldaway, a concept restaurant inside a pop-up book. Change the season, and the whole site changes with it. Or bring on the evening. It folds like real paper, so you can close the street with your hand. Scroll, and the page turns to the table. Choose a starter, a main and a pudding. Each one pops up, and the bill adds itself up. In the kitchen, lift the lids, open the oven, and spin the spices. Slide through the year, and the garden changes what it grows. Every page goes on below the book, with the same paper food, and the people who cook it. To book, choose a day, a time and a table. Type your name, and it appears on a card in the room. It's a demo, but it works all the way through. It's built for phones, for keyboards, and for screen readers. And when you reach the end, the book closes. Foldaway was designed and built by Oderinde Stephen. If you want a website people remember, let's build yours. Visit oderindestephen.com, and get in touch.",
    },
  ],
  // The Dropwise case study video: one part, from the owner's caption file.
  dropwise: [
    {
      name: 'Walkthrough',
      start: 0,
      text: "This is Dropwise, a concept perfume house where you can see what you smell. Pick three notes, and each one becomes a coloured ink. Light ones rise. Heavy ones sink. Drag inside the bottle, and you stir it yourself. Name it, and the name is engraved on the glass. Scroll through a day of wearing it. The first note fades, the heart opens, and the last one stays. Twelve notes wait on the shelf, each with its own moving ink. Not sure what you like? Search by feeling. Six perfumes come ready mixed, and each one changes the colour of the room. In the mixing room, count the drops, and change the glass. The house shows how a perfume is built, one layer at a time. Then add it to your basket, and check out. It's a demo, but it works all the way through. It's built for phones, for keyboards, and for screen readers. Dropwise was designed and built by Oderinde Stephen. If you want a website people remember, let's build yours. Visit oderindestephen.com, and get in touch.",
    },
  ],
  wholehouse: [
    {
      name: 'Walkthrough',
      start: 0,
      text: "This is Wholehouse, a concept project with ten business dashboards in one app. One menu takes you from a hospital to a record label. Every business has its own colour, and its own tools. Change the dates, and every number and chart follows. In the hospital, pick a bed to see who's in it. Send them home, and the bed is free. In sales, drag a deal to Won, and the money moves with it. The record label has its albums. The shop has its products. And the blog plans its stories on a board. Need a report? Finish the sentence, and the chart is ready. Search finds any person, page or job in seconds. And at night, turn the lights down. It's built for phones, for keyboards, and for screen readers. Wholehouse was designed and built by Oderinde Stephen. If your business needs a dashboard people enjoy using, let's build it. Visit oderindestephen.com, and get in touch.",
    },
  ],
  hotfoot: [
    {
      name: 'Walkthrough',
      start: 0,
      text: "This is Hotfoot, a concept food delivery app. To choose dinner, you spin the table. Stop on tacos, and the taco places nearby come up. Tap a dish, and the plate grows to meet you. Choose how hot it is, and add a soft egg. Your basket is a paper ticket. Add a promo code, tip your rider, and slide to order. Then watch your rider come to you, street by street. If you need to tell them something, send a message. To add an address, slide the map to your door. The street and number follow along. Deals are tickets too. Tear one off, and it goes straight in your basket. Hotfoot opens in any browser. On a computer, scan the code to open it on your phone. Search, favourites and past orders are one tap away. It's built for keyboards and screen readers too. Hotfoot was designed and built by Oderinde Stephen. If your business needs an app people enjoy using, let's build it. Visit oderindestephen.com, and get in touch.",
    },
  ],
  otherhalf: [
    {
      name: 'Walkthrough',
      start: 0,
      text: 'Does this top go with those trousers? And will they fit me? Meet Otherhalf, a fashion app cut at the waist. Swipe the top. Swipe the bottom. Stop when they match. Now, make that person you. Your age, your skin, your hair, and a different size above and below. Every piece is draped in 3D, on real body shapes, so it folds and fits the way cloth does. Found a match? Step into the studio, and see it from every side. Come in close, on the top or the bottom. Get both, and the pair costs a tenth less, even from two different shops. While you wait, the two halves travel towards each other, and meet at your door. It opens from a link, on any phone or computer. Otherhalf is designed and built by Oderinde Stephen. Want an app people love to use? Visit oderindestephen.com.',
    },
  ],
  pearmain: [
    {
      name: 'Walkthrough',
      start: 0,
      text: 'This is Pearmain, a website for a made-up dental practice. And this is where it was built: Squarespace. Every section sits in the normal editor, from the apple to the booking form. The big moments, like the bitten photos, are custom code. The form, menu and footer are standard Squarespace, so the owner can change them. And the phone version is one click away. On the finished site, visitors pick what’s wrong. They get an answer, a time and a price. And as they scroll, every photo gets bitten. Designed and built by Oderinde Stephen. Want a Squarespace site with this much character? Visit oderindestephen.com.',
    },
  ],
  halfstorey: [
    {
      name: 'Walkthrough',
      start: 0,
      text: 'This is Halfstorey, a website for a made-up architecture studio. It’s built in Squarespace. The header, form and footer are standard parts, so the owner can change them. The page is a building, and the menu is a lift. Press a floor, and ride down. On the third floor, steel doors slide open to show the library. On the second, visitors pick their stairs. The words, the drawing and the measurements all change. And on a phone, the lift sits right under your thumb. Designed and built by Oderinde Stephen. Want a website people want to explore? Visit oderindestephen.com.',
    },
  ],
  plated: [
    {
      name: 'Walkthrough',
      start: 0,
      text: 'A catering business is judged by its website before anyone tastes the food. This is Plated: a Southern catering company in Tallahassee, Florida. The owner came with a logo, three brand colors, and finished wording, but no live website, and no professional food photography. The goal was something clean and polished, in time for a January launch. So the home page sets the table first. Black, green and gold, warm ivory, and elegant type. The slogan leads, and the first button asks for a quote. Further down, visitors see the two ways to order, the menu style, and the kinds of events Plated caters. A gallery of catering photos closes the page. The service page explains full service and drop off catering. The about page tells the story. And the FAQ answers the questions people ask before they call. The booking page does the real work. One form collects the event type, the date, the guest count and the catering style. So every quote request arrives with the details that matter. The owner also had a specific idea. Let customers enter an invoice number and their event last name, then pay a deposit, or the remaining balance. So the page has its own invoice form, built for exactly that. On a phone, everything stacks into one clean column, with buttons that are easy to tap. Five pages, four forms, and one clear path from first look to booked event. Need a website that works as hard as you do? Visit oderindestephen.com.',
    },
  ],
  aforesaid: [
    {
      name: 'Walkthrough',
      start: 0,
      text: 'This is Aforesaid, a website for a made-up law firm. It’s built in Squarespace. The header, form and footer are standard parts, so the owner can change them. Say what happened, and red tape covers the legal wording, until only the plain answer is left. Scroll down, and seven strips tear away to show who the paperwork was for. Legal words are swapped for everyday ones, and the prices print out like a receipt. On a phone, the answer is just as plain. Designed and built by Oderinde Stephen. Want a website people understand in seconds? Visit oderindestephen.com.',
    },
  ],
  bakos: [
    {
      name: 'Walkthrough',
      start: 0,
      text: 'This is a website redesign for a cozy mystery author. Let me show you what changed. Here is where we started. The old home page opened with a very tall header and one book cover. You had to scroll to find the buy buttons, and further down, one of them was cut off. Her books were spread over several pages. This one showed three covers, with no description and no buy button. Events were pushed out to the edges. And the free story offer was split between two pages. So the brief was clear. Keep the colors she loves. Make every book easy to buy. And give readers a simple way to join her newsletter. Here is the new home page. The newest book comes first, with its story and three places to buy it, all on one screen. The street of old houses, and the black cats on the roofs, come straight from the world of her books. Scroll down, and all six mysteries stand on a shelf, in reading order. On the books page, every book in the series has its own card. The cover, a short hook, and buttons for Amazon, Barnes and Noble, and Kobo. The free story now has a clear path. A pop up invites readers to join, and the contact page has a sign up form, next to a separate form for messages. The about page introduces the author, and the news page lists six local bookstores that carry her books. And on a phone, the buttons are big, the text is easy to read, and nothing gets lost. She left a five star review, and said I went above and beyond in all aspects of redesigning her website. Eight menu pages became five, and her old pages are still saved. If your website is hiding your best work, let’s fix it. Visit oderindestephen.com.',
    },
  ],
  elbowroom: [
    {
      name: 'Walkthrough',
      start: 0,
      text: 'This is Elbow Room, a website for a made-up Pilates studio. The headline breathes in, and out. It’s built in Squarespace. The header, form and footer are standard parts, so the owner can change them. Scroll, and one good stretch pushes the desk out of the way. Clip on the red spring, then the yellow, and the machine slides to match. Keep scrolling, and you’ve done the hundred without leaving your chair. Each bar fills up to show how long the class is. On a phone, there’s still room to stretch. Designed and built by Oderinde Stephen. Want a website people remember? Visit oderindestephen.com.',
    },
  ],
  meanwhile: [
    {
      name: 'Walkthrough',
      start: 0,
      text: 'This is Meanwhile, a website for made-up wedding photographers. Press the shutter, and see what you missed. It’s built in Squarespace. The header, form and footer are standard parts, so the owner can change them. The same minute plays twice. You’re on one side, and everyone else is on the other. Circle the photos you’d keep, and the page counts them. The later they stay, the lower the sun, and the higher the price. On a phone, the two sides stack up. Designed and built by Oderinde Stephen. Want a website people remember? Visit oderindestephen.com.',
    },
  ],
  thud: [
    {
      name: 'Walkthrough',
      start: 0,
      text: 'This is Thud, a website for a made-up building company. Knock out a brick, or knock it all through. It’s built in Squarespace. The header, form and footer are standard parts, so the owner can change them. Scroll, and nine weeks of work slide in, one over the next. The dust forecast shows how messy it gets, and what it costs. Everything starts a bit crooked, then settles level. On a phone, the wall still comes down. Designed and built by Oderinde Stephen. Want a website people remember? Visit oderindestephen.com.',
    },
  ],
};
