import { readFile } from "node:fs/promises";
import { resolve } from "node:path";
export async function GET() {
  // The source is checked into the repository; this endpoint is prerendered.
  const bytes = await readFile(resolve(process.cwd(), "src/assets/media/me.webp"));
  return new Response(new Uint8Array(bytes), { headers: { "Content-Type": "image/webp" } });
}
