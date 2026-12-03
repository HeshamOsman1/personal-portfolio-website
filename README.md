# Hesham Osman | Portfolio

React (Vite) front end + Node.js serverless function (`api/contact.js`) for the contact form.
Light and dark mode, saved in the browser and following the system setting by default.

## Run locally
```bash
npm install
npm run dev            # front end only (contact form needs the API)
# or, to run the front end and /api together:
npm i -g vercel && vercel dev
```

## Contact form (email)
Set these environment variables (see `.env.example`):
- `GMAIL_USER`
- `GMAIL_APP_PASSWORD` (Google App Password, not your normal password)

## Deploy
1. Push to GitHub.
2. Import the repo in Vercel (framework: Vite, build: `npm run build`, output: `dist`).
3. Add the two environment variables in Vercel > Settings > Environment Variables, then redeploy.

## Icons and illustrations
- Tool icons are in `src/icons.js` (paths from simple-icons, CC0, and devicon, MIT). To add a tool, add its key there, then use it in `src/data.js`.
- Skill illustrations are SVG components in `src/illustrations.jsx` and follow the light/dark theme automatically.
- Skills and projects are linked: select a tool in Skills to highlight the projects that use it (tags in `src/data.js`).

## Adding a certificate
1. Put the image in `public/certs/` (e.g. `aws-saa.jpg`).
2. Copy an entry in `certificates` inside `src/data.js` and set `image: "/certs/aws-saa.jpg"`, plus `credentialUrl` if you have a verification link.
3. `tools` takes icon keys (e.g. `"aws"`, `"kubernetes"`); selecting that tool in Skills highlights the certificate.
