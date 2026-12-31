import { profileText } from "../lib/profile";
export function GET() {
  return new Response(profileText, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
