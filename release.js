export const repo = "https://github.com/samrat2825/asapmac";
export const fallback = {
  url: repo + "/releases/download/v0.12.0/ASAP-0.12.0.dmg",
  version: "0.12.0",
};
export function dmg(data) {
  const file = data.assets?.find(
    (a) =>
      a.state === "uploaded" && /^ASAP[-.].*\.dmg$/i.test(a.name) && a.size > 0,
  );
  const prefix =
    repo + "/releases/download/" + encodeURIComponent(data.tag_name) + "/";
  if (
    data.draft ||
    data.prerelease ||
    !file ||
    file.browser_download_url !== prefix + encodeURIComponent(file.name)
  )
    return null;
  return {
    url: file.browser_download_url,
    version: data.tag_name.replace(/^v/, ""),
  };
}
export async function current() {
  const r = await fetch(
    "https://api.github.com/repos/samrat2825/asapmac/releases/latest",
    { signal: AbortSignal.timeout(5000) },
  );
  if (!r.ok) throw Error("GitHub unavailable");
  return (
    dmg(await r.json()) || { url: repo + "/releases/latest", version: null }
  );
}
