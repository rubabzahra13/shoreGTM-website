# Shore GTM Website: Design Variants

| Folder     | What it is                          | Deployed at |
|------------|-------------------------------------|-------------|
| `design1/` | Next.js + TypeScript + Tailwind app | `/design1`  |
| `design2/` | Next.js + TypeScript app            | `/design2`  |
| `design3/` | Next.js + TypeScript app            | `/design3`  |

---

## Run a design locally

Requires Node.js 18.18 or newer.

```bash
git clone https://github.com/rubabzahra13/shoreGTM-website.git
cd shoreGTM-website/design3      # or design1, design2
npm install
npm run dev
```

Open http://localhost:3000. Every design has the pages `/`, `/what-we-do`, `/about`, `/insights`
and `/contact`.

If port 3000 is busy, run `npx next dev -p 3123`. Press `Ctrl + C` to stop.

Copy and content direction for design2 is in [`design2/CONTENT.md`](design2/CONTENT.md). For design3,
see [`design3/CONTENT.md`](design3/CONTENT.md), [`design3/ASSETS.md`](design3/ASSETS.md) and
[`design3/CREDITS.md`](design3/CREDITS.md).

---

## Deploy all designs on Vercel

Deploy the **repository root** as one project. `vercel.json` holds all the settings.

| URL        | Shows                      |
|------------|----------------------------|
| `/`        | Links to all three designs |
| `/design1` | Design 1 and its pages     |
| `/design2` | Design 2 and its pages     |
| `/design3` | Design 3 and its pages     |

To run the same build on your machine (stop any dev server first):

```bash
npm run install:all
npm run build                    # output goes to dist/
```

How it works:

- `scripts/build.mjs` exports each app as a static site with `BASE_PATH` set to the design's
  path (such as `/design3`), then collects both in `dist/`. Local development does not set it.
- `site/index.html` is the page at the base URL.
- design1 requests its images and videos from `/images` and `/videos`, so `vercel.json`
  maps those two paths into `/design1`.
- design2 and design3 build image paths with `asset()` in their `src/lib/asset.ts`. Use it for new images.
- All apps are static. Server features (API routes, server actions) will not work in this setup.
- Every page is sent with `noindex`, so search engines skip these previews. Remove the `headers`
  block in `vercel.json` and the robots tag in `site/index.html` for a live site.

## Note for design1

`src/components/gtm-operating-system-panel.tsx` imports `gtm-os-wheel`, which was never committed.
No page uses the panel, so it is excluded from type checking in `design1/tsconfig.json` to let
the build pass. Add the missing component, or delete the panel, and then remove that exclusion.
