# Otemaa's Fashion

Website for Otemaa's Fashion, a seamstress in Sokoban, Kumasi, Ghana. Customers can browse
ready-made clothes, request custom orders, and continue the conversation on WhatsApp.

## Stack

- [Next.js](https://nextjs.org) (App Router) with TypeScript
- Tailwind CSS
- Hosted on Vercel

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

| Script                 | What it does                    |
| ---------------------- | ------------------------------- |
| `npm run dev`          | Start the development server    |
| `npm run build`        | Build for production            |
| `npm run start`        | Run the production build        |
| `npm run lint`         | Lint TypeScript with ESLint     |
| `npm run lint:css`     | Lint CSS with Stylelint         |
| `npm run format`       | Format everything with Prettier |
| `npm run format:check` | Check formatting                |

A Husky pre-commit hook runs lint-staged, and the `Check` workflow runs the shared hygiene
checks on every push and pull request.

## Updating content

Everything on the site is edited in `content/site.ts`:

- `business`: name, WhatsApp number (international format, no `+`), location, hours, payment
- `gallery`: custom-work photos. Add the image to `public/images/gallery/`, import it at the top
  of the file, and add an entry with a descriptive `alt` and its `category`
- `products`: ready-made items for the shop (name, price in cedis, sizes, category, image,
  `available`). While the list is empty, the shop shows an "Ask what's available" message
- `testimonials` and `policies`: replace the placeholder entries before launch

Original photos go in `assets-raw/`, which is not committed.
