/**
 * Figma 노드 12개의 스테이 이미지를 my-assets/images/ 에 저장한다.
 * 
 * 사용법: node scripts/save-stay-images.mjs
 */
import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const MCP_URL = process.env.FIGMA_MCP_URL || "http://127.0.0.1:3845/mcp";
const HEADERS = { "Content-Type": "application/json", Accept: "application/json, text/event-stream" };

// Figma 데스크톱 MCP 는 글 응답 끝에 원격 서버를 권하는 문장을 한 줄 붙인다.
const FIGMA_PROMO = /\s*Figma recommends using the remote MCP server[^\n]*\s*$/;

/** MCP 글 응답에서 Figma 가 덧붙인 안내 문장을 뗀다. */
function cleanMcpText(text) {
  return String(text ?? "").replace(FIGMA_PROMO, "");
}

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
const stayImages = [
  { nodeId: "2319:2916", filename: "stay-gangneung.png" },
  { nodeId: "2319:2917", filename: "stay-jeonju.png" },
  { nodeId: "2319:2920", filename: "stay-busan.png" },
  { nodeId: "2319:2922", filename: "stay-jeju.png" },
  { nodeId: "2319:2928", filename: "stay-seoul.png" },
  { nodeId: "2319:2925", filename: "stay-incheon.png" },
  { nodeId: "2319:2924", filename: "stay-gyeongju.png" },
  { nodeId: "2319:2927", filename: "stay-sokcho.png" },
  { nodeId: "2319:2930", filename: "stay-andong.png" },
  { nodeId: "2319:2929", filename: "stay-mokpo.png" },
  { nodeId: "2319:2933", filename: "stay-chuncheon.png" },
  { nodeId: "2319:2932", filename: "stay-daegu.png" },
];

async function saveStayImages() {
  const root = process.env.DS_ROOT ? resolve(process.env.DS_ROOT) : fileURLToPath(new URL("..", import.meta.url));
  const imagesDir = join(root, "my-assets/images");
  
  // 디렉토리가 없으면 생성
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

  for (const [index, { nodeId, filename }] of stayImages.entries()) {
    console.log(`[${index + 1}/${stayImages.length}] Downloading ${filename} (node ${nodeId})...`);
    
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

saveStayImages().catch((error) => {
  console.error(`Fatal error: ${error.message}`);
  process.exit(1);
});
