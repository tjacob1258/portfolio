# Portfolio

A Next.js site. All of the text is in `content.js`.

## Run it on your computer

Needs Node.js 20.9 or newer.

    npm install
    npm run dev

Open http://localhost:3000.

## Put it online for free

1. Create a new GitHub repository and push this folder to it.
2. Go to https://vercel.com/new and sign in with GitHub.
3. Import the repository and click Deploy.

Every later push updates the site.

## Where things are

- `content.js`: your intro, links, projects, and research
- `lib/retina.js`: the center-surround model in the header
- `lib/board.js`: the clickable PCB and its circuit model
- `lib/motion.js`: picture animations on scroll
- `lib/spike.js`: the neuron model behind the section lines
- `app/icon.svg`, `favicon.ico`, `apple-icon.png`: the browser tab and home screen icons
- `app/Symbol.jsx`: the EE and BE line drawings
- `app/opengraph-image.png`: the picture shown when the site is shared as a link
- `app/globals.css`: colors, type, and layout
- `public/`: project pictures and your CV
