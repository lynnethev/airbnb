/**
 * Figma 노드 6개의 서울 갤러리 이미지를 my-assets/images/ 에 저장한다.
 *
 * 사용법: node scripts/save-seoul-gallery.mjs
 */
import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const MCP_URL = process.env.FIGMA_MCP_URL || "http://127.0.0.1:3845/mcp";
const HEADERS = { "Content-Type": "application/json", Accept: "application/json, text/event-stream" };

async function rpc(id, method, params, session, timeoutMs = 60_000) {
  const response = await fetch(MCP_URL, {
    method: "POST",
    headers: session ? { ...HEADERS, "Mcp-Session-Id": session } : HEADERS,
    body: JSON.stringify({ jsonrpc: "2.0", id, method, params }),
    signal: AbortSignal.timeout(timeoutMs),
  });
  if (!response.ok) throw new Error(response.status === 429 ? "Figma MCP rate limit (429)" : `Figma MCP request failed (${response.status})`);
  const raw = await response.text();
  const lines = raw.includes("data: ")
    ? raw.split("\n").filter((line) => line.startsWith("data: ")).map((line) => line.slice(6))
    : [raw];
  const event = lines.map((line) => { try { return JSON.parse(line); } catch { return null; } }).find((item) => item?.id === id);
  if (!event) throw new Error("Could not read the Figma MCP response.");
  if (event.error) throw new Error(`Figma MCP: ${event.error.message}`);
  return { session: response.headers.get("mcp-session-id"), result: event.result || {} };
}

/** get_screenshot 결과에서 그림 하나를 꺼낸다. */
function screenshotImage(result) {
  for (const item of result?.content || []) {
    const data = item?.type === "image" ? item.data : item?.type === "resource" && /^image\//.test(item.resource?.mimeType || "") ? item.resource.blob : null;
    if (typeof data !== "string" || !data) continue;
    const buffer = Buffer.from(data, "base64");
    return { buffer, mimeType: item.mimeType || item.resource?.mimeType || null };
  }
  return null;
}

// 저장할 이미지 목록
const seoulGalleryImages = [
  { nodeId: "2306:2815", filename: "stay-seoul.png" },
  { nodeId: "2319:3035", filename: "seoul-exterior.png" },
  { nodeId: "2319:3037", filename: "seoul-bathroom.png" },
  { nodeId: "2319:3033", filename: "seoul-bedroom.png" },
  { nodeId: "2319:3034", filename: "seoul-kitchen.png" },
  { nodeId: "2319:3036", filename: "seoul-living.png" },
];

async function saveSeoulGallery() {
  const root = process.env.DS_ROOT ? resolve(process.env.DS_ROOT) : fileURLToPath(new URL("..", import.meta.url));
  const imagesDir = join(root, "my-assets/images");

  if (!existsSync(imagesDir)) {
    mkdirSync(imagesDir, { recursive: true });
  }

  let session;
  try {
    session = (await rpc(1, "initialize", { protocolVersion: "2025-03-26", capabilities: {}, clientInfo: { name: "ds-starter", version: "1" } })).session;
    console.log("Figma MCP: connected.");
  } catch (error) {
    console.error(`Could not connect to Figma MCP: ${error.message}`);
    process.exit(1);
  }

  let successCount = 0;
  let failCount = 0;

  for (const [index, { nodeId, filename }] of seoulGalleryImages.entries()) {
    console.log(`[${index + 1}/${seoulGalleryImages.length}] Downloading ${filename} (node ${nodeId})...`);

    try {
      const response = await rpc(index + 2, "tools/call", {
        name: "get_screenshot",
        arguments: { nodeId, clientLanguages: "typescript,css", clientFrameworks: "react" }
      }, session, 60_000);

      const image = screenshotImage(response.result);
      if (!image?.buffer) {
        console.error(`  ✗ No image data received for ${filename}`);
        failCount++;
        continue;
      }

      const filePath = join(imagesDir, filename);
      writeFileSync(filePath, image.buffer);
      console.log(`  ✓ Saved ${filename} (${image.buffer.length} bytes)`);
      successCount++;
    } catch (error) {
      console.error(`  ✗ Failed to download ${filename}: ${error.message}`);
      failCount++;
    }
  }

  console.log(`\nDone! ${successCount} images saved, ${failCount} failed.`);
}

saveSeoulGallery().catch((error) => {
  console.error(`Fatal error: ${error.message}`);
  process.exit(1);
});
