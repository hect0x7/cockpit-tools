const fs = require("fs");
const path = require("path");
const { execSync } = require("child_process");

console.log("[compress-binary] Looking for cockpit-tools.exe to compress with UPX...");

const candidatePaths = [
  path.resolve(__dirname, "../src-tauri/target/release/cockpit-tools.exe"),
  path.resolve(__dirname, "../target/release/cockpit-tools.exe"),
  path.resolve(process.cwd(), "target/release/cockpit-tools.exe"),
  path.resolve(process.cwd(), "src-tauri/target/release/cockpit-tools.exe"),
  path.resolve(process.cwd(), "../src-tauri/target/release/cockpit-tools.exe"),
];

let targetExe = null;
for (const p of candidatePaths) {
  if (fs.existsSync(p)) {
    targetExe = p;
    break;
  }
}

if (!targetExe) {
  console.warn("[compress-binary] WARNING: cockpit-tools.exe not found in candidates:", candidatePaths);
  process.exit(0);
}

const beforeSize = fs.statSync(targetExe).size;
console.log(`[compress-binary] Found target: ${targetExe} (${(beforeSize / (1024 * 1024)).toFixed(2)} MB)`);

try {
  console.log("[compress-binary] Running: upx --best --lzma " + targetExe);
  execSync(`upx --best --lzma "${targetExe}"`, { stdio: "inherit" });
} catch (err) {
  console.warn("[compress-binary] UPX with lzma failed, retrying standard --best...", err.message);
  try {
    execSync(`upx --best "${targetExe}"`, { stdio: "inherit" });
  } catch (err2) {
    console.error("[compress-binary] UPX failed completely:", err2.message);
  }
}

if (fs.existsSync(targetExe)) {
  const afterSize = fs.statSync(targetExe).size;
  console.log(`[compress-binary] UPX Compression Finished! Size: ${(beforeSize / (1024 * 1024)).toFixed(2)} MB -> ${(afterSize / (1024 * 1024)).toFixed(2)} MB (Reduced by ${(((beforeSize - afterSize) / beforeSize) * 100).toFixed(1)}%)`);
}
