// Ensulo's staging loader (tools/release/staging-embed.ts in the source repository). It imports the
// newest release of its own minor line, as jsDelivr's data API names it, at that release's exact
// address, so every chunk comes from one release. On any failure: the release beside this file.
const here = import.meta.url;
const line =
  /^https:\/\/cdn\.jsdelivr\.net\/gh\/([\w.-]+\/[\w.-]+)@v(\d+)\.(\d+)\.(\d+)\/dist\/staging\.js$/.exec(here);
let entry = new URL("./ensulo.js", here).href;
if (line) {
  const repo = line[1], major = line[2], minor = line[3], patch = line[4];
  const stop = new AbortController();
  const timer = setTimeout(() => stop.abort(), 3000);
  try {
    const answer = await fetch(
      "https://data.jsdelivr.com/v1/packages/gh/" + repo + "/resolved?specifier=" + major + "." + minor,
      { cache: "no-cache", signal: stop.signal },
    );
    const found = /^(\d+)\.(\d+)\.(\d+)$/.exec(String((await answer.json()).version));
    if (found && found[1] === major && found[2] === minor && Number(found[3]) > Number(patch)) {
      entry = "https://cdn.jsdelivr.net/gh/" + repo + "@v" + found[0] + "/dist/ensulo.js";
    }
  } catch (error) {
    // The release beside this file.
  } finally {
    clearTimeout(timer);
  }
}
await import(entry);
