// Prints docs/cv/cv.html to public/Ahmed_Khaled_Hussain_CV.pdf with the installed Google Chrome.
// Set CHROME to its path if it is not in the default macOS location.
import { spawnSync } from "node:child_process";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const here = fileURLToPath(new URL(".", import.meta.url));
const output = process.argv[2] ?? join(here, "../../public/Ahmed_Khaled_Hussain_CV.pdf");
const chrome = process.env.CHROME ?? "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const profile = mkdtempSync(join(tmpdir(), "cv-"));
const result = spawnSync(
  chrome,
  [
    "--headless=new",
    `--user-data-dir=${profile}`,
    "--no-first-run",
    "--no-pdf-header-footer",
    "--virtual-time-budget=8000",
    `--print-to-pdf=${output}`,
    `file://${join(here, "cv.html")}`,
  ],
  { stdio: "ignore", timeout: 40000 },
);
rmSync(profile, { recursive: true, force: true });
if (result.status !== 0)
  throw new Error(`Chrome did not finish (${result.error ?? result.status})`);
console.log(`Wrote ${output}`);
