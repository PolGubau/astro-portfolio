import { createTools, registerPortfolioTools, type ModelContext, type PortfolioData } from "./tools";

export function install(context: ModelContext) {
  const language = document.documentElement.lang;
  const locale = ["en", "es", "ca"].includes(language) ? language : "en";
  let cached: PortfolioData | undefined;
  let controller: AbortController | undefined;
  async function load(signal?: AbortSignal) {
    if (cached) return cached;
    const response = await fetch(`/webmcp/${locale}.json`, { signal, credentials: "omit" });
    if (!response.ok) throw new Error("Portfolio data is temporarily unavailable.");
    cached = await response.json() as PortfolioData;
    return cached;
  }
  function start() {
    if (controller && !controller.signal.aborted) return;
    const current = new AbortController();
    controller = current;
    void registerPortfolioTools(context, createTools(load), current).catch((error) => {
      if (controller === current && !current.signal.aborted) current.abort();
      if (controller === current) console.warn("Portfolio WebMCP registration failed", error);
    });
  }
  function stop() {
    controller?.abort();
    controller = undefined;
  }
  window.addEventListener("pagehide", stop);
  window.addEventListener("pageshow", start);
  start();
}
