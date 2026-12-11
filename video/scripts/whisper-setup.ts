// Instala o whisper.cpp e o modelo em ~/.cache/southlike-vsl/whisper (fora do repo).
import { downloadWhisperModel, installWhisperCpp } from "@remotion/install-whisper-cpp";
import { homedir } from "node:os";
import { join } from "node:path";
const to = join(homedir(), ".cache/southlike-vsl/whisper");
await installWhisperCpp({ to, version: "1.5.5" });
await downloadWhisperModel({ model: "small", folder: to });
console.log("ok", to);
