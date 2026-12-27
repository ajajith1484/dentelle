# Dentelle Studio website (React)

A React rebuild of https://dentelle.framer.website/, made with Vite, React Router, Motion and Lenis.

## Run it

    npm install
    npm run dev       # http://localhost:5208
    npm run build     # production files in dist/
    npm run preview   # serve dist/ on the same port

## Where things are

- `src/pages/`: Home, About, the listing pages (services, transformations, pricing, blog, contact) and the detail pages
- `src/components/`: navigation, footer, shared sections and animation helpers
- `src/data/site.js`: all page text, contact details, FAQs and testimonials
- `src/data/text.json`: article, patient story, privacy and terms text
- `src/styles.css`: all styling; colours and sizes are variables at the top
- `public/images/`, `public/videos/`: local copies of the media

## Before publishing

- The booking form is not connected. It says so and sends nothing. Set `formEndpoint` in `src/data/site.js`.
- The address, phone, email, testimonials, patient stories and statistics are the template's sample content.
- All six articles share one body text and all four patient cases share one story, as in the original.
- Dentelle is a Framer template credited to Artificer Design Studio. Check that you have the right to use its design, photos and text outside Framer.
- Host it with a fallback to `index.html` so that direct links such as `/about` work.

# dentelle
