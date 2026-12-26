# Potato Master website

Marketing site for Potato Master, food safety software for UK restaurant groups. Next.js 16 (App Router), TypeScript and Tailwind CSS v4. Every page is prerendered.

```bash
npm install
npm run dev     # http://localhost:3000
npm run build
npm run lint
```

## Environment variables

Both are optional, but set the first one before going live. Changes need a redeploy.

| Name | What it does |
| --- | --- |
| `ENQUIRY_WEBHOOK_URL` | Where the contact form posts enquiries, as JSON: `name`, `email`, `business`, `subject`, `message`. A Formspree, Zapier or Make URL works. Without it, visitors are asked to send their message by email instead. |
| `NEXT_PUBLIC_APP_URL` | The product's sign-in address. Without it, `/sign-in` tells customers how to get their link. |

## Where things are

| To change | Edit |
| --- | --- |
| Prices, plan features, comparison table | `src/lib/pricing.ts` |
| Site URL, contact email, demo link | `src/lib/site.ts` |
| Guides | `src/content/articles.tsx` for the text, `src/lib/articles.ts` for titles and review dates |
| Dishes on the example labels | `src/lib/dishes.ts` |
| Homepage demos | `src/components/demos/` |
| Example data on the features and product pages | `src/components/ProductPanels.tsx`, `src/app/product/page.tsx` |
| Colours, motion, article styles | `src/app/globals.css` |
| Team members, customer quotes | `team` in `src/app/about/page.tsx`, `reviews` in `src/app/page.tsx`. Each section stays hidden while its list is empty. |

The share image is `public/og.png` (1200 x 630).
