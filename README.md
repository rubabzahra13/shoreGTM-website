# Shore GTM Website: Design Variants

| Folder     | What it is                          | Deployed at |
|------------|-------------------------------------|-------------|
| `design1/` | Next.js + TypeScript + Tailwind app | `/design1`  |
| `design2/` | Next.js + TypeScript app            | `/design2`  |
| `design3/` | Empty starter                       | Not deployed |

---

## Run a design locally

Requires Node.js 18.18 or newer.

```bash
git clone https://github.com/rubabzahra13/shoreGTM-website.git
cd shoreGTM-website/design2      # or design1
npm install
npm run dev
```

Open http://localhost:3000. The pages are `/`, `/what-we-do`, `/about`, `/insights` and `/contact`.

If port 3000 is busy, run `npx next dev -p 3123`. Press `Ctrl + C` to stop.

Copy and content direction for design2 is in [`design2/CONTENT.md`](design2/CONTENT.md).

---

## Deploy both designs on Vercel

Deploy the **repository root** as one project. `vercel.json` holds all the settings.

| URL        | Shows                      |
|------------|----------------------------|
| `/`        | Links to both designs      |
| `/design1` | Design 1 and its pages     |
| `/design2` | Design 2 and its pages     |

To run the same build on your machine (stop any dev server first):

```bash
npm run install:all
npm run build                    # output goes to dist/
```

How it works:

- `scripts/build.mjs` exports each app as a static site with `BASE_PATH` set to `/design1` or
  `/design2`, then collects both in `dist/`. Local development does not set it.
- `site/index.html` is the page at the base URL.
- design1 requests its images and videos from `/images` and `/videos`, so `vercel.json`
  maps those two paths into `/design1`.
- design2 builds its image paths with `asset()` in `design2/src/lib/asset.ts`. Use it for new images.
- Both apps are static. Server features (API routes, server actions) will not work in this setup.
- Every page is sent with `noindex`, so search engines skip these previews. Remove the `headers`
  block in `vercel.json` and the robots tag in `site/index.html` for a live site.

### Adding design3

Give it the same `next.config.ts` pattern as design2, then add it to `DESIGNS` in
`scripts/build.mjs`, to `install:all` in `package.json`, and to `site/index.html`.

---

## Note for design1

`src/components/gtm-operating-system-panel.tsx` imports `gtm-os-wheel`, which was never committed.
No page uses the panel, so it is excluded from type checking in `design1/tsconfig.json` to let
the build pass. Add the missing component, or delete the panel, and then remove that exclusion.
