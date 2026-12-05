# Mohamed Ismail Mansy portfolio

A bilingual React, TypeScript, and Vite portfolio with English/Arabic layouts and Motion animations.

## Run

```powershell
npm ci
npm run dev
```

Open the local URL printed by Vite. Stop the server with **Ctrl+C** before starting another copy for this project.

```powershell
npm run build
npm run preview
```

The production output is in `dist/`.

## Edit content

Profile details, contact links, translations, form labels, and the Formspree endpoint are in `src/data/portfolio.ts`.

Course contact buttons open an email addressed to Mansy with the selected course in the subject.

## SEO

Titles, descriptions, social metadata, and structured data for the services and courses share the same bilingual content source. Set `profile.siteUrl` to the final public HTTPS URL before building to generate the canonical URL, absolute social image URLs, and sitemap. The build also generates `robots.txt`.

Run `powershell -ExecutionPolicy Bypass -File scripts/generate-social.ps1` after changing the name or roles to refresh both sharing images.

## Contact form

The form posts to `https://formspree.io/f/xeagwkrp` with these fields:

| Field | Email content |
| --- | --- |
| `name` | Visitor's name |
| `phone` | Phone number; Arabic digits and formatting are normalized |
| `city` | Chosen city and region in both languages, or a manually entered city |
| `company` | Company name |
| `message` | Short note, up to 600 characters |

The payload also includes an email `subject`, interface `language`, and a `_gotcha` spam honeypot. All five visible fields are required. The form retains entered values on a failed request, prevents duplicate submissions while sending, and shows success only after Formspree accepts the request. If Formspree requests a CAPTCHA, the visitor can continue to its hosted verification step.

Delivery uses the recipient and notification settings already configured for this endpoint in Formspree. This project does not change those settings. A submitted phone number provides the reply channel; there is no visitor email field.

City suggestions include the full downloaded locality registry across all 13 Saudi regions. See `THIRD_PARTY_NOTICES.md` for source and license details.

## Validation

```powershell
npm test
npm run build
```

Tests mock outbound requests; they never submit to the live endpoint or send emails. Actual inbox delivery must be checked with a deliberate submission after deployment.
