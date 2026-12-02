import http from 'http';
import fs from 'fs';
import path from 'path';

const MCP_URL = 'http://127.0.0.1:3845/mcp';
const OUTPUT_DIR = path.resolve('./my-assets/images');

const images = [
  { nodeId: '2306:2820', filename: 'stay-chuncheon.png' },
  { nodeId: '2319:3104', filename: 'chuncheon-exterior.png' },
  { nodeId: '2319:3106', filename: 'chuncheon-bathroom.png' },
  { nodeId: '2319:3102', filename: 'chuncheon-bedroom.png' },
  { nodeId: '2319:3103', filename: 'chuncheon-kitchen.png' },
  { nodeId: '2319:3105', filename: 'chuncheon-living.png' },
];

let sessionId = null;

function parseSSE(rawText) {
  // Parse SSE format: "event: message\ndata: {...}\n\n"
  const lines = rawText.split('\n');
  for (const line of lines) {
    if (line.startsWith('data:')) {
      const jsonStr = line.slice(5).trim();
      if (jsonStr) {
        try {
          return JSON.parse(jsonStr);
        } catch (e) {
          // try next data line
        }
      }
    }
  }
  return null;
}

function callMCP(method, params) {
  return new Promise((resolve, reject) => {
    const body = JSON.stringify({
      jsonrpc: '2.0',
      id: Date.now(),
      method,
      params,
    });

    const url = new URL(MCP_URL);
    const headers = {
      'Content-Type': 'application/json',
      'Accept': 'application/json, text/event-stream',
      'Content-Length': Buffer.byteLength(body),
    };
    if (sessionId) {
      headers['mcp-session-id'] = sessionId;
    }

    const options = {
      hostname: url.hostname,
      port: url.port,
      path: url.pathname,
      method: 'POST',
      headers,
    };

    const req = http.request(options, (res) => {
      const newSessionId = res.headers['mcp-session-id'];
      if (newSessionId) {
        sessionId = newSessionId;
      }

      const chunks = [];
      res.on('data', (chunk) => chunks.push(chunk));
      res.on('end', () => {
        const raw = Buffer.concat(chunks).toString();
        const parsed = parseSSE(raw);
        if (parsed) {
          resolve(parsed);
        } else {
          reject(new Error(`Failed to parse SSE response: ${raw.substring(0, 200)}`));
        }
      });
    });

    req.on('error', reject);
    req.write(body);
    req.end();
  });
}

async function initialize() {
  console.log('Initializing MCP session...');
  const response = await callMCP('initialize', {
    protocolVersion: '2024-11-05',
    capabilities: {},
    clientInfo: { name: 'image-downloader', version: '1.0.0' },
  });
  if (response.result) {
    console.log('  Session ID:', sessionId);
    console.log('  Server:', response.result.serverInfo?.name);
  } else {
    console.error('  Init failed:', JSON.stringify(response).substring(0, 200));
  }
}

async function callTool(toolName, args) {
  return callMCP('tools/call', { name: toolName, arguments: args });
}

async function downloadImage(nodeId, filename) {
  console.log(`Fetching screenshot for node ${nodeId}...`);
  const response = await callTool('get_screenshot', { nodeId });

  if (response.error) {
    console.error(`  Error:`, response.error.message || response.error);
    return false;
  }

  const result = response.result;
  const filepath = path.join(OUTPUT_DIR, filename);

  // tools/call returns content array with image items
  if (result && result.content) {
    for (const item of result.content) {
      if (item.type === 'image' && item.data) {
        const imageBuffer = Buffer.from(item.data, 'base64');
        fs.writeFileSync(filepath, imageBuffer);
        console.log(`  Saved ${filename} (${imageBuffer.length} bytes, mime: ${item.mimeType})`);
        return true;
      }
    }
    console.log(`  Content types: ${result.content.map(c => c.type).join(', ')}`);
    console.log(`  Preview: ${JSON.stringify(result).substring(0, 500)}`);
    return false;
  } else if (result && result.image) {
    const imageBuffer = Buffer.from(result.image, 'base64');
    fs.writeFileSync(filepath, imageBuffer);
    console.log(`  Saved ${filename} (${imageBuffer.length} bytes)`);
    return true;
  } else {
    console.log(`  Response keys: ${Object.keys(result || {}).join(', ')}`);
    console.log(`  Response preview: ${JSON.stringify(result).substring(0, 500)}`);
    return false;
  }
}

async function main() {
  console.log('Starting image download...\n');
  await initialize();
  console.log('');

  for (const { nodeId, filename } of images) {
    try {
      await downloadImage(nodeId, filename);
    } catch (err) {
      console.error(`  Failed to download ${filename}:`, err.message);
    }
  }

  console.log('\nDone!');
}

main().catch(console.error);
