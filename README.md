This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Keep Going

Open `/keep-going` for the Fullstack study roadmap. Apply its additive PostgreSQL
schema once to the database configured by `DATABASE_URL`, then generate the client.

```bash
npx prisma db execute --schema prisma/schema.prisma --file prisma/study-plan.sql
npx prisma generate
```

Choose an existing plan from the server list or name a new blank plan. Anyone
who can access Keep Going can open and edit any plan on the list.

Plans and saved check-ins live in PostgreSQL. The browser remembers the selected
plan. The schema update adds public selection IDs to existing plans and preserves
their data. The list shows each plan's last update date and uses a short reference
for plans without a name.
Check-ins can be viewed from the calendar. Past edits are temporarily enabled
through `ALLOW_PAST_EDITS` in `src/lib/study-plan.ts`.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
