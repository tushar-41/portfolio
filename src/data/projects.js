// Single source of truth for every project shown on the site.
export const projects = [
  {
    slug: "wisemoney",
    name: "WiseMoney",
    kind: "Expense sharing",
    year: "2025",
    url: "https://wisemoney.vercel.app",
    github: "https://github.com/tushar-41/wisemoney",
    image: "/wisemoney.png",
    description:
      "A real-time expense sharing app for friends, roommates and travel groups. Add a bill, split it, and everyone's balance updates instantly.",
    overview:
      "Shared money gets awkward when nobody remembers who paid for what. WiseMoney keeps a live ledger of every shared expense, works out who owes whom, and emails people who still have a balance to settle.",
    features: [
      {
        title: "Three ways to split",
        text: "Divide a bill equally, by percentage or by exact amounts, with sliders to adjust each person's share.",
      },
      {
        title: "Groups and one-to-one",
        text: "Track expenses inside a group or directly with one person, each with its own page, balance and history.",
      },
      {
        title: "Settlements",
        text: "Record a repayment against a person or group, and outstanding balances adjust straight away.",
      },
      {
        title: "Spending dashboard",
        text: "See total balance, what you owe, what you are owed, and your spending month by month.",
      },
    ],
    build: [
      "Data lives in four Convex tables: users, expenses, groups and settlements. Indexes on group, payer and date avoid scanning whole tables for common lookups.",
      "Each expense stores its own splits, so a person's balance is worked out from expenses and settlements instead of a running total that could drift.",
      "An Inngest cron job runs daily at 10:00 UTC, nets out one-to-one debts, and sends reminder emails through Resend.",
      "Clerk handles sign-in, with middleware protecting the app's private pages.",
    ],
    tech: ["Next.js", "Convex", "Clerk", "Inngest", "Resend", "Recharts", "Zod", "Tailwind CSS"],
  },
  {
    slug: "smartcreate",
    name: "SmartCreate",
    kind: "AI content platform",
    year: "2026",
    url: "https://smartcreate.vercel.app",
    github: "https://github.com/tushar-41/smartcreate",
    image: "/smartcreate.png",
    description:
      "An AI-assisted publishing platform where creators write, edit and publish posts, build a following, and see how their work performs.",
    overview:
      "SmartCreate puts the whole publishing loop in one place. Start from a title, let AI draft or refine the text, prepare the cover image without leaving the editor, then publish to a public profile that readers can follow.",
    features: [
      {
        title: "AI writing help",
        text: "Generate a structured draft from a title, category and tags, then enhance, expand or simplify what is there.",
      },
      {
        title: "Built-in image editor",
        text: "Crop to common ratios with face-aware focus, remove the background, add a drop shadow or overlay text.",
      },
      {
        title: "Social layer",
        text: "Public profiles, a feed with trending posts, follows, likes and comments.",
      },
      {
        title: "Creator analytics",
        text: "Daily view charts, recent activity and per-post performance in the dashboard.",
      },
    ],
    build: [
      "Six Convex tables model the product: users, posts, comments, likes, follows and daily stats.",
      "Gemini calls run in Next.js server actions, so the API key never reaches the browser. Prompts ask for clean HTML that loads into the rich text editor.",
      "Image edits are expressed as ImageKit URL transformations, so the original upload is never modified.",
      "Views are stored per post per day, which keeps the analytics chart cheap to query.",
    ],
    tech: ["Next.js", "Convex", "Clerk", "Gemini", "ImageKit", "React Quill", "Shadcn UI", "Tailwind CSS"],
  },
  {
    slug: "cozysphere",
    name: "CozySphere",
    kind: "Travel and stays",
    year: "2025",
    url: "https://cozysphere.onrender.com",
    github:
      "https://github.com/tushar-41/Cozysphere---A-travel-and-listing-website",
    image: "/cozysphere-home.png",
    description:
      "An Airbnb-inspired rental platform. Hosts list places to stay, guests search by date and budget, book, and leave reviews.",
    overview:
      "CozySphere covers both sides of a rental marketplace. Guests can find a place that is actually free on their dates and manage their trips, while hosts manage listings and follow their bookings and earnings.",
    features: [
      {
        title: "Search that fits the trip",
        text: "Filter by destination, category, price, guests and dates, then sort by price or rating.",
      },
      {
        title: "Date-based booking",
        text: "Booked dates are blocked, totals include tax, and upcoming stays can be cancelled.",
      },
      {
        title: "Host dashboard",
        text: "Hosts see active bookings, past stays and total earnings across their listings.",
      },
      {
        title: "Reviews and ratings",
        text: "Guests rate and review places, and averages feed back into search results.",
      },
    ],
    build: [
      "Server-rendered with Express and EJS, organised as MVC with separate routes, controllers and Mongoose models.",
      "An overlap query rejects dates that clash with a confirmed stay, backed by a compound index on listing, status and dates.",
      "Prices and tax are always calculated on the server from the listing, never trusted from the submitted form.",
      "Passport sessions are stored in MongoDB, Joi validates input, and ownership checks guard every edit and booking page.",
    ],
    tech: ["Node.js", "Express.js", "MongoDB", "Mongoose", "EJS", "Passport.js", "Joi", "Cloudinary"],
  },
  {
    slug: "elitecollege",
    name: "EliteCollege",
    kind: "Data and rankings",
    year: "2026",
    url: "https://elitecollege.vercel.app",
    github: "https://github.com/tushar-41/elitecollege",
    image: "/elitecollege.png",
    description:
      "A ranking platform for IP University colleges in Delhi NCR that helps students compare their options on data, not hearsay.",
    overview:
      "Choosing a college often comes down to word of mouth. EliteCollege scores IPU colleges on four weighted measures, shows how the ranking is calculated, and lets students put two colleges side by side.",
    features: [
      {
        title: "Yearly leaderboard",
        text: "Browse rankings by year, with a score breakdown for every college.",
      },
      {
        title: "Open methodology",
        text: "Placements 40%, academics 30%, infrastructure 20% and return on investment 10%, explained on the page.",
      },
      {
        title: "Side-by-side comparison",
        text: "Pick two colleges and compare their scores measure by measure.",
      },
      {
        title: "AI summary",
        text: "Gemini turns the numbers into a short, balanced comparison in plain language.",
      },
    ],
    build: [
      "Written in TypeScript on the Next.js App Router, with the leaderboard split into small typed components and a data hook.",
      "Rankings come from a separate analytics API. If it is slow or down, a timeout falls back to bundled data so the page still works.",
      "The comparison prompt runs in a Next.js route handler, which keeps the Gemini key on the server.",
      "Skeleton screens cover loading on the leaderboard, college and compare pages.",
    ],
    tech: ["Next.js", "TypeScript", "Gemini", "Recharts", "Tailwind CSS", "Vercel"],
  },
];

export const getProject = (slug) => projects.find((p) => p.slug === slug);
