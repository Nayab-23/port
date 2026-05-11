# Personal Portfolio

Single-page portfolio built with Next.js, TypeScript, Tailwind CSS, and Framer Motion.

## Run locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Edit content

All site content lives in [`src/data/portfolio.ts`](./src/data/portfolio.ts).

- Replace the profile image by adding your image file to [`public`](./public) and updating `portfolioData.hero.image.src`.
- Replace the resume link by updating `portfolioData.hero.resumeHref`.
- Replace GitHub, LinkedIn, and email links by editing `portfolioData.socialLinks`.
- Update resources, experience, projects, education, and contact copy in the same data file.

## Build for production

```bash
npm run build
npm run start
```
