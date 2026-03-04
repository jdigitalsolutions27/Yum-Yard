# Yum Yard

Premium, high-conversion restaurant website for Yum Yard built with Next.js App Router, TypeScript, Tailwind CSS, shadcn-style UI primitives, Framer Motion, React Hook Form, Zod, and Lucide icons.

## Run locally

```bash
npm install
npm run dev
```

## Edit content

- Menu items: `data/menu.ts`
- Categories: `data/categories.ts`
- Best sellers: `data/bestSellers.ts`
- Offers: `data/offers.ts`
- Reviews: `data/reviews.ts`
- FAQs: `data/faqs.ts`
- Branch details: `data/branches.ts`
- Site images and contact constants: `lib/constants.ts`
- SEO defaults: `lib/seo.ts`

## Main routes

- `/` homepage
- `/menu` smart menu system
- `/order` checkout flow
- `/reservations` booking form
- `/gallery` image gallery
- `/offers` promotions
- `/about` brand story
- `/contact` inquiry form and location details

## API routes

- `POST /api/orders`
- `POST /api/reservations`
- `POST /api/inquiries`

## Notes

- Remote images are centralized in `lib/constants.ts`.
- Cart state, branch selection, and language toggle live in `components/providers.tsx`.
- If you want to replace the branding or restaurant info, start with `lib/constants.ts` and the `data/` files.
