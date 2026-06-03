# Trivora Tools

![Trivora Logo](./public/logo.png)

![Trivora Open Graph Banner](./app/og-image.png)

## Project Overview

Trivora Tools is a modern Next.js utility platform built with a clean app router structure. It provides a suite of browser-first tools focused on productivity, content generation, and developer workflow support.

### Key features

- ✅ Multiple online utilities including URL shortening, QR generation, color palette creation, image compression, JSON formatting, and markdown editing
- ✅ Fully responsive UI using Next.js 16 App Router and Tailwind CSS support
- ✅ SEO-aware metadata tools with Open Graph and Twitter preview generation
- ✅ Client-side interactive utilities with polished motion and modern UX
- ✅ Contact and privacy pages ready for production

## What’s Included

- `app/` route structure with nested tool pages
- `components/` reusable layout and navigation components
- `lib/mongodb.js` database connection helper
- `app/api/` serverless routes for contact and URL shortening
- `public/logo.png` brand logo asset
- `app/og-image.png` Open Graph banner asset for social preview

## Tools and Pages

- `/tools/base64-encoder`
- `/tools/color-palette`
- `/tools/image-compressor`
- `/tools/json-formatter`
- `/tools/markdown-editor`
- `/tools/meta-tag-generator`
- `/tools/password-generator`
- `/tools/qr-generator`
- `/tools/unit-converter`
- `/tools/url-shortener`

Additional static pages:

- `/about`
- `/contact`
- `/privacy-policy`
- `/terms`
- `/blog`

## Technology Stack

- Next.js 16
- React 19
- Tailwind CSS 4
- ESLint
- MongoDB driver
- Framer Motion
- `react-markdown` + `rehype-highlight`
- `browser-image-compression`
- `html2canvas`
- `qr-code-styling`

## Getting Started

### Install dependencies

```bash
npm install
```

### Run development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for production

```bash
npm run build
npm start
```

## Environment and Deployment Notes

- The project is configured as a private Next.js app in `package.json`
- Server-side email/contact handling uses `@emailjs/browser` and `nodemailer`
- URL shortener and contact endpoints are implemented under `app/api`
- To deploy, use Vercel, Netlify, or any Node-compatible hosting provider with Next.js support

## Recommended Repository Assets

- `./public/logo.png` — brand logo used throughout the site
- `./app/og-image.png` — Open Graph banner used for social sharing and preview cards

## Contribution

1. Fork the repository
2. Create a branch: `git checkout -b feature/your-feature`
3. Commit your changes: `git commit -m "Add new feature"`
4. Push to the branch: `git push origin feature/your-feature`
5. Open a pull request

## License

This repository currently does not specify a license. Add one in `package.json` and repository settings if you want to open source it.
