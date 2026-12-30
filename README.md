# ASAP for Mac

[Visit the live site](https://asap-for-mac.tallcob2048.chatgpt.site)

ASAP by Samrat Patel, Shubhranshu Pandey, and contributors.

Community landing page for [ASAP](https://github.com/samrat2825/asapmac), built with React and Vite. The interactive preview simulates trackpad controls entirely in the browser.

## Development

Use Node.js 22 and run `npm ci` followed by `npm run dev`. Run `npm test` to check release selection. Run `npm run build` to generate the static site in dist/ for any static host.

## Downloads

The page checks GitHub's latest stable release on load. The Mac installer comes directly from samrat2825/asapmac. Keep the verified fallback in release.js up to date for visitors who cannot reach the GitHub API.

The ASAP mascot, pad icons and greeting come from the app repository. See public/ASAP-LICENSE.txt for the original license.

## Feature guide

The 16 built-in shelf tiles follow Layout.builtIn in [ASAP at 3d512fd](https://github.com/samrat2825/asapmac/tree/3d512fd030b39f7c4176a0b2ef52b9a0a89744d6). The demo simulates the layout and shows feature descriptions. It does not run AI, access a camera or read local data. Update the preview labels in Features.jsx when these changes ship beyond v0.12.0. The release link updates independently.
