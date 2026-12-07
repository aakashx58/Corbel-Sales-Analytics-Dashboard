# Corbel — Sales Analytics Dashboard

An interactive omnichannel sales analytics dashboard built with **Next.js 15 (App Router)**, **React 19**, **TypeScript**, **Tailwind CSS v4**, **Motion**, and **Lucide React** for tracking online and in-store retail operations.

<img width="1919" height="890" alt="image" src="https://github.com/user-attachments/assets/1b009cfa-6408-433f-be6d-2ef175b11971" />

## Features

- **Sales Dashboard (`/`)**
  - **Channel Scoping:** Switch seamlessly between **Overview**, **Online**, and **In store** metrics.
  - **Animated KPI Tiles:** Active sales (mini bars), Revenue (animated sparkline), Units sold (progress ring), and Conversion rate (equalizer bars) with count-up figures and period deltas.
  - **Sales Performance Gauge:** Animated arc gauge out of 100 points with live tick highlights and actionable summary notes.
  - **Monthly Revenue Chart:** Interactive 12-month bar chart (including year comparison and forecast indicators) with a gliding highlight lens, dynamic tooltip, keyboard navigation, and **CSV export**.
  - **Visits Analytics:** 4-week **Visits by time** heatmap with interactive hover tooltips and a **Visits** source breakdown donut chart.
  - **Live Shoppers Odometer:** Rolling digit strip tracking active shoppers across website and physical stores.
- **Orders Queue**
  - Filter orders by status (**All**, **Pending**, **Paid**, **Packed**, **Shipped**, **Delivered**), search by order/customer, and open an interactive fulfilment drawer (`OrderSheet`) to advance order stages.
- **Settings**
  - Manage **Profile**, **Appearance** (**Light** / **Dark** theme with View Transitions wipe when supported, plus 4 palettes: `mono`, `pastel`, `ocean`, `sage`), **Store**, **Notifications**, and **Team**.
- **Responsive Navigation & All 13 Interactive Pages**
  - Desktop left dock + top `PillTabs` (with adaptive `More` menu below `1440px`) and mobile bottom navigation bar + `More` sheet, with full interactive views for **Products**, **Customers**, **Feedback**, **Messages**, **Email**, **Analytics**, **Automations**, **Integrations**, **Workspace**, and **Help Center**.

## Tech Stack

- **Framework:** [Next.js 15](https://nextjs.org/) (`15.4.9`, App Router)
- **UI & Language:** React 19, TypeScript 5
- **Styling:** Tailwind CSS v4 (`@tailwindcss/postcss`, `tw-animate-css`)
- **Animations:** [Motion](https://motion.dev/) (`motion/react`)
- **Icons:** [Lucide React](https://lucide.dev/)

## Project Structure

```text
├── .vscode/
│   └── launch.json                  # VS Code server, client, and full-stack debug configs
├── app/
│   ├── globals.css                  # Tailwind CSS v4 entry
│   ├── layout.tsx                   # Root layout and metadata
│   └── page.tsx                     # Home route rendering CorbelDemo
├── components/
│   ├── corbel-demo.tsx              # Client wrapper synced with host dark class
│   └── ui/
│       ├── corbel-sales-dashboard.tsx # Main CorbelDashboard shell, Dashboard, Orders, Settings
│       └── corbel-unlocked-views.tsx  # Interactive Products, Customers, Feedback, Messages, Email, Analytics, Automations, Integrations, Workspace & Help views
├── hooks/
│   └── use-mobile.ts                # Viewport breakpoint hook
├── lib/
│   └── utils.ts                     # cn() class merging helper
├── .env.example                     # Example environment variables
├── metadata.json                    # App metadata
├── next.config.ts                   # Next.js configuration
├── package.json
└── tsconfig.json
```

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Configure environment variables (optional)

Copy `.env.example` to `.env.local` if you need runtime environment variables:

```bash
cp .env.example .env.local
```

| Variable | Description |
| --- | --- |
| `GEMINI_API_KEY` | Optional server-side API key if extending with Gemini endpoints. |
| `APP_URL` | Base URL where the application is hosted. |

### 3. Run the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Next.js development server on port `3000`. |
| `npm run build` | Create an optimized production build. |
| `npm run start` | Start the production server after building. |
| `npm run lint` | Run ESLint across the repository (`eslint .`). |
| `npm run clean` | Clear Next.js build cache (`next clean`). |

## Component API

`CorbelDashboard` (`@/components/ui/corbel-sales-dashboard`) accepts the following optional props:

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `storeName` | `string` | `"Corbel Supply Co."` | Store title shown in the top bar. |
| `ownerName` | `string` | `"Mara Reyes"` | Signed-in owner name used for team display and initials. |
| `palette` | `"mono" \| "pastel" \| "ocean" \| "sage"` | `"mono"` | Initial color palette (can be changed live in Settings). |
| `theme` | `"light" \| "dark"` | `"light"` | Initial color scheme (can be toggled via dock or Settings). |
| `className` | `string` | `""` | Additional CSS classes for the root container. |

## Debugging in VS Code

A `.vscode/launch.json` file is included with three launch configurations:

- **Next.js: debug server-side** — Launches `npm run dev` inside the Node debugger.
- **Next.js: debug client-side** — Launches Chrome attached to `http://localhost:3000`.
- **Next.js: debug full stack** — Starts `npm run dev` with the Node inspector and automatically opens Chrome once `localhost:3000` is ready.
