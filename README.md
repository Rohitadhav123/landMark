# The Landmark Developers, demo site (white-label)

One demo site for pitching any real-estate developer. Vite, React, TypeScript, three.js, GSAP ScrollTrigger, Lenis, React Bits (VariableProximity, Magnet).

    npm install
    npm run dev
    npm run build          # dist/ for Vercel
    npm run build:single   # dist-single/index.html, one file to send or open offline

## Pitching a new client: edit only src/config.ts
- `brand`: name, city, headline, contact, RERA line, colours. Empty contact fields stay hidden.
- `projects`: up to 4–6 projects. `kind` picks the 3D building: `oasis`, `tower`, `twin`, `villas`, `commercial` or `plots` (land). Optional `images` for real photos.
- `process`, `progress`, `amenities`, `landmarks`: the lower sections.

The company and projects in the file are samples. Replace every figure with the client's real data before showing it as theirs.

## What is on the page
1. 3D stage: an animated site where the current project builds itself floor by floor; scrolling swaps projects (the old building comes down, the new one goes up). Lights on / Daylight toggle.
2. About, new launches with progress per launch, construction progress with a site photo, approach (4 steps), amenities, a drive-time map, an enquiry form, a WhatsApp chat bot, footer.
