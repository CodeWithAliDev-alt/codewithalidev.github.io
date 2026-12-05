# Ali Abbas Qureshi — Portfolio

A fast, dependency-free portfolio for **Ali Abbas Qureshi**, Senior Oracle ERP Developer and Techno-Functional Consultant. Built with semantic HTML, hand-written CSS, and vanilla JavaScript. No frameworks, no build step, no CDN requests.

**Live target:** `https://codewithalidev-alt.github.io/codewithalidev.github.io/`

## Highlights

- Premium navy-and-white editorial design with self-hosted Sora, Manrope, and JetBrains Mono fonts
- Responsive layout tested from 360px phones to wide desktop screens
- Nine production ERP case studies with screenshots, capabilities, technology tags, and a live APEX link where one exists
- Credential cards with real Oracle University and Udemy verification links; local certificate images preserved from the existing portfolio
- Oracle Certified badge shown beside the Oracle credential and in the hero portrait card
- Downloadable latest ATS resume (PDF) plus an editable DOCX
- Accessible mobile navigation, skip link, keyboard-friendly project/credential dialogs, and reduced-motion support

## Project structure

```
ali-qureshi-portfolio/
├── index.html
├── 404.html
├── favicon.svg
├── site.webmanifest
├── robots.txt
├── sitemap.xml
├── .nojekyll
└── assets/
    ├── css/styles.css
    ├── js/main.js
    ├── fonts/
    ├── img/
    │   ├── profile.webp / profile.jpg
    │   ├── oracle-badge.png
    │   ├── og-cover.jpg
    │   ├── projects/
    │   └── certificates/
    └── resume/
        ├── Ali_Abbas_Qureshi_Resume.pdf
        └── Ali_Abbas_Qureshi_Resume.docx
```

## Preview locally

From this folder, run any static server:

```powershell
python -m http.server 8080
```

Then open `http://localhost:8080`. Opening `index.html` directly also works, but a server gives the most accurate font and path behavior.

## Deploy to GitHub Pages

1. Create a repository and copy the **contents** of this folder (not the folder itself) to the repository root.
2. Commit and push.
3. In GitHub, open **Settings → Pages** and deploy from the `main` branch, root folder.
4. GitHub Pages serves the site at `https://<user>.github.io/<repo>/`.

The `.nojekyll` file is included so files and folders beginning with underscores are served as-is.

### If the site moves to a different URL

The canonical URL, Open Graph URLs, JSON-LD URL, `sitemap.xml`, and `robots.txt` currently assume `https://codewithalidev-alt.github.io/codewithalidev.github.io/`. If you deploy to a different repository or custom domain, update those URLs so search engines and social previews point to the right place.

## Content notes

- Experience, education, certifications, and metrics follow the latest ATS resume. It supersedes older portfolio content where the two conflict.
- Project screenshots and functional descriptions come from the existing live portfolio. No GitHub repository links were invented because none were available.
- External verification links are included only where a real URL exists:
  - Oracle University credential verification
  - Udemy certificate
  - Oracle APEX Fundamentals and Oracle ORDS certificate images
- Credentials without a public verification URL display their available details locally instead of linking to a fabricated verification page.

## Contact

- Email: [Ali.QureshiMis@outlook.com](mailto:Ali.QureshiMis@outlook.com)
- Phone: [+92 345 3602968](tel:+923453602968)
- LinkedIn: [ali-qureshi-a576942a8](https://www.linkedin.com/in/ali-qureshi-a576942a8)
- WhatsApp: [wa.me/923453602968](https://wa.me/923453602968)
