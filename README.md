# Yamini — Minimal Portfolio (Placeholder)

This is a small, fast portfolio site for **Yamini**, built with **Astro** and **Tailwind CSS**.  
All copy and visuals are **placeholders** and should be replaced with real content later.

The primary goal of the site is to introduce Yamini and encourage visitors to subscribe to a **weekly newsletter** via a prominent email signup form.

## Tech stack

- **Framework**: Astro (static, ships minimal JavaScript by default)
- **Styling**: Tailwind CSS utilities + custom globals
- **Deployment**: Cloudflare Pages (recommended)

## Getting started

1. **Install dependencies**

   ```bash
   npm install
   ```

2. **Run the dev server**

   ```bash
   npm run dev
   ```

   Then open the printed local URL in your browser.

3. **Build for production**

   ```bash
   npm run build
   ```

4. **Preview the production build (optional)**

   ```bash
   npm run preview
   ```

## Project structure

Key files and folders:

- `src/pages/index.astro` &mdash; Home page with hero and primary newsletter CTA.
- `src/pages/about.astro` &mdash; About page with story/background placeholders and a signup section.
- `src/pages/projects.astro` &mdash; Projects page showing `ProjectCard` components and a signup section.
- `src/components/Header.astro` &mdash; Site header with navigation and active-page highlighting.
- `src/components/Footer.astro` &mdash; Simple footer with dynamic year.
- `src/components/NewsletterForm.astro` &mdash; Email capture form **front-end only** (no backend wired up).
- `src/components/ProjectCard.astro` &mdash; Reusable project preview card.
- `src/layouts/BaseLayout.astro` &mdash; Shared layout with fonts, meta tags, header, and footer.
- `src/styles/globals.css` &mdash; Tailwind base plus global utilities and layout helpers.
- `public/robots.txt` &mdash; Basic robots rules with sitemap reference.
- `public/favicon.svg` &mdash; Simple placeholder favicon you can replace.
- `astro.config.mjs` &mdash; Astro config with Tailwind and sitemap integrations.

Everything labeled as "placeholder" is safe to replace.

## Fonts and design

- Fonts loaded from **Fontshare** (set in `BaseLayout.astro`):
  - Headings: `Khand`, bold, uppercase, impactful
  - Body: `Switzer`, clean sans-serif
- Color palette:
  - Background: white `#ffffff`
  - Text: black `#000000`
  - Accent (links, CTAs): violent red `#E10600`

Content is constrained to a centered max width for comfortable reading, with generous whitespace and minimal decoration.

## Newsletter form

The newsletter signup is a simple HTML `<form>`:

- Lives in `src/components/NewsletterForm.astro`
- Includes an **email input** and **submit button**
- Styled to stand out using the violent red accent color
- Currently posts to `#` and does not send data anywhere

To connect this to a real email provider (e.g. Mailchimp, ConvertKit, Buttondown, etc.), update the `action`, add hidden fields as required, or replace the form entirely with the provider’s embed code while keeping the surrounding layout.

## SEO & sitemap

- Each page sets sensible `<title>` and `<meta description>` via `BaseLayout.astro`.
- `@astrojs/sitemap` is enabled in `astro.config.mjs`.
- Update the `SITE_URL` constant in `astro.config.mjs` with your real production URL before going live.
- `public/robots.txt` references the sitemap using the same URL &mdash; update that when you change `SITE_URL`.

## Deploying to Cloudflare Pages

1. **Push the project to a Git repository** (GitHub, GitLab, etc.).
2. In the Cloudflare dashboard, go to **Pages** and click **Create a project**.
3. Connect your repository and choose the branch to deploy.
4. Use these build settings:
   - **Framework preset**: Astro (or "None" with custom commands)
   - **Build command**: `npm run build`
   - **Build output directory**: `dist`
5. Save and deploy. Cloudflare Pages will install dependencies, run the build, and host the static output.

After deployment, update:

- The `SITE_URL` constant in `astro.config.mjs`
- The `Sitemap:` line in `public/robots.txt`

## Customizing content

Search the codebase for the word **"placeholder"** to find content that is intended to be replaced.  
Swap headlines, paragraphs, project details, and form copy with Yamini&apos;s real information.

