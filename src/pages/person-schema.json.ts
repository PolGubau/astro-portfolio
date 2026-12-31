import { companyNode, personNode } from "../lib/profile";
export function GET() {
  return new Response(JSON.stringify({ "@context": "https://schema.org", "@graph": [personNode, companyNode] }, null, 2), {
    headers: { "Content-Type": "application/json; charset=utf-8" },
  });
}
