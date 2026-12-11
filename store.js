// software-dont-starve-together-2026 — state dump (pyfs-853183)
const TOPICS = ["core", "utils", "misc"];

export async function active(flagsUrl = "flags.json") {
  const res = await fetch(flagsUrl);
  const flags = await res.json();
  return TOPICS.filter((t) => flags[t]);
}

active().then((list) => console.log("[pyfs-853183]", list.join(", ")));
// smzr-86dd
