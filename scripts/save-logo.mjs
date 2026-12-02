import { writeFileSync, mkdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = dirname(fileURLToPath(import.meta.url));
const projectRoot = join(root, "..");
const imagesDir = join(projectRoot, "my-assets/images");
mkdirSync(imagesDir, { recursive: true });

// Logo from Figma MCP (Image #4f1a2f32dc94)
const logoUrl = "http://localhost:3845/assets/4f1a2f32dc94.png";

async function saveLogo() {
  try {
    const response = await fetch(logoUrl);
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const buffer = await response.arrayBuffer();
    const bytes = new Uint8Array(buffer);
    writeFileSync(join(imagesDir, "logo.png"), bytes);
    console.log("✓ Saved logo.png");
  } catch (error) {
    console.error("Failed to save logo:", error.message);
  }
}

saveLogo();
