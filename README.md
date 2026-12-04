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
├── login.html        Sign in (email + password, show/hide password, remember me)
├── register.html     Create account (name, email, phone, password strength, confirm, terms)
├── dashboard.html    Public dashboard for visitors (key numbers, projects + charts, upcoming programs, news, quick verify)
├── admin.html        Admin panel (overview, certificates, academy, projects, blog, team, messages) — not linked publicly
├── css/style.css     All site styles (including the public dashboard)
├── css/admin.css     Admin-panel-only styles
├── js/admin.js       Admin panel logic (reads js/data.js; messages & registration chart are demo data)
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
- `dashboard.html` (public) builds all its numbers and charts from `js/data.js`, so it updates automatically when content changes. It shows no personal data (no trainee names, no messages).
- `admin.html` is a front-end-only admin panel: it is not linked from the public site and has no login. Before going live it needs a backend for authentication, real messages/registrations, and editing content. Until then, `MESSAGES` and `REG_DEMO` in `js/admin.js` are sample data.
- User roles and the database are back-end features and are not part of this front-end.
- `login.html` / `register.html` are front-end only: any valid input "succeeds" and redirects. Connect `#loginForm` and `#registerForm` (see `initAuth()` in `js/main.js`) to a real auth API before going live, and never store passwords in the browser.
