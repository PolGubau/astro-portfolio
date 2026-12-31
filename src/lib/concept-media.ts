// The same hashed videos are shared by the homepage previews and the Lab.
const videos = import.meta.glob<string>("/src/assets/concepts/*.mp4", {
  eager: true,
  import: "default",
  query: "?url",
});

export function getVideoUrl(name: string): string {
  const url = videos[`/src/assets/concepts/${name}.mp4`];
  if (!url) throw new Error(`Missing experiment video: ${name}`);
  return url;
}
