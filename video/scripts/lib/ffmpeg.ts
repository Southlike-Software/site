// O ffmpeg que vem com o Remotion (@remotion/compositor-*): sem instalar nada.
import { dirname, join } from "node:path";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const dir = dirname(require.resolve("@remotion/compositor-linux-x64-gnu/package.json"));

export function ffmpeg(args: string[], bin: "ffmpeg" | "ffprobe" = "ffmpeg"): string {
  const run = Bun.spawnSync([join(dir, bin), "-hide_banner", ...args], {
    env: { ...process.env, LD_LIBRARY_PATH: dir },
    stdout: "pipe",
    stderr: "pipe",
  });
  const out = run.stdout.toString() + run.stderr.toString();
  if (run.exitCode !== 0) throw new Error(`${bin} falhou:\n${out.slice(-3000)}`);
  return out;
}
