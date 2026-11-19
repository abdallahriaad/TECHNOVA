# TechNova — Website (HTML + CSS + JS)

Static front-end for the TechNova website. Supports English/Arabic (LTR/RTL) and is fully responsive.

## How to run
Open `index.html` in a browser (double-click). No installation needed.
For best results (QR codes, fonts), use an internet connection, or run a local server:
```
npx serve .
```

## Structure
```
TECHNOVA/
├── index.html        Home (hero, about, services, stats, projects, academy, partners, news, CTA)
├── about.html        About Us (story, vision & mission, goals & values, specializations)
├── services.html     Services (7 services with detailed descriptions)
├── projects.html     Projects gallery (filter + details popup + GitHub links)
├── academy.html      TechNova Academy (courses, workshops, trainers, online registration)
├── verify.html       Certificate verification (Valid / Invalid + QR code)
├── leadership.html   Founder, management and team
├── careers.html      Job application form (CV upload, department selection)
├── blog.html         Blog & news (categories, search, article popup)
├── contact.html      Contact form + official contact info + social links
├── css/style.css     All styles
├── js/data.js        All content (services, projects, courses, certificates, posts, team)
├── js/main.js        Header/footer, language switch, animations, forms, verification
└── image/            logo.jpeg (source), logo-transparent.png, logo-mark.png (favicon)
```

## Editing content
- **Logo:** the cropped transparent exports `image/logo-transparent.png` and `image/logo-mark.png` are used on the site; update them when replacing the source `image/logo.jpeg`.
- **Services / projects / courses / articles / team / partners:** edit `js/data.js`.
- **Certificates (demo database):** `CERTIFICATES` in `js/data.js`. Demo IDs: `TN-2026-0001` … `TN-2026-0004`.
- **Contact details & social links:** `CONTACT` in `js/data.js`.
- **Founder photo:** put the image in `assets/` and set `FOUNDER.photo` in `js/data.js`.
- **Page text:** each element has the English text inside it and the Arabic in its `data-ar` attribute.

## Notes
- Forms (contact, careers, registration) validate input and include basic spam protection (honeypot + time check), but only show a success message. They need a backend to actually send/store data.
- Certificate verification searches the demo list in `data.js`. In production it should query a database through an API.
- The admin dashboard, user roles and database are back-end features and are not part of this front-end.
