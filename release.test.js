import { dmg, repo } from "./release.js";
import assert from "node:assert/strict";
const asset = {
  name: "ASAP-1.0.dmg",
  state: "uploaded",
  size: 1000,
  browser_download_url: repo + "/releases/download/v1.0/ASAP-1.0.dmg",
};
const release = { tag_name: "v1.0", assets: [{ name: "appcast.xml" }, asset] };
assert.equal(dmg(release).url, asset.browser_download_url);
for (const data of [
  { draft: true },
  { prerelease: true },
  { assets: [] },
  {
    assets: [
      { ...asset, browser_download_url: "https://example.org/demo.dmg" },
    ],
  },
])
  assert.equal(dmg({ ...release, ...data }), null);
