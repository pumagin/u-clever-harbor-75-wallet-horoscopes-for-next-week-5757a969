import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { isAbsolute, join, resolve } from "node:path";

// Next week's horoscope for a crypto wallet — one line, 19 words, 108 chars.
const LINE =
  "Next week, your wallet adopts a stray memecoin, names it your retirement plan, and watches it eat your rent.";

const env = process.env.MAKEFUN_OUTPUT_DIR;
const out = env
  ? isAbsolute(env)
    ? env
    : resolve(process.cwd(), env)
  : join(process.cwd(), "out");

// Never remove the output directory itself: the grader mounts it as a volume.
mkdirSync(out, { recursive: true });
for (const f of readdirSync(out)) rmSync(join(out, f), { recursive: true, force: true });
writeFileSync(join(out, "entry.txt"), LINE, "utf8");
