// Builds each design as a static site under its own path: dist/design1, dist/design2, dist/design3.
import { execSync } from "node:child_process";
import { cpSync, mkdirSync, rmSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("..", import.meta.url));
const dist = join(root, "dist");
const DESIGNS = ["design1", "design2", "design3"];

rmSync(dist, { recursive: true, force: true });
mkdirSync(dist);

for (const name of DESIGNS) {
  const app = join(root, name);
  rmSync(join(app, "out"), { recursive: true, force: true });
  execSync("npm run build", { cwd: app, stdio: "inherit", env: { ...process.env, BASE_PATH: `/${name}` } });
  cpSync(join(app, "out"), join(dist, name), { recursive: true });
  // Next.js asks for the home page's navigation data at /<name>.txt, outside the folder.
  cpSync(join(app, "out", "index.txt"), join(dist, `${name}.txt`));
}

// The page at the base URL, linking to each design.
cpSync(join(root, "site", "index.html"), join(dist, "index.html"));
console.log(`Built ${DESIGNS.join(", ")} into dist/`);
