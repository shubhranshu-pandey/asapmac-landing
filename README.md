# ASAP for Mac

[Visit the live site](https://asap-for-mac.tallcob2048.chatgpt.site)

ASAP by Samrat Patel, Shubhranshu Pandey, and contributors.

Community landing page for [ASAP](https://github.com/samrat2825/asapmac), built with React and Vite. The interactive preview simulates trackpad controls entirely in the browser.

## Development

Use Node.js 22 and run `npm ci` followed by `npm run dev`. Run `npm test` to check release selection. Run `npm run build` to generate the static site in dist/ for any static host.

## Downloads

The page checks GitHub's latest stable release on load. The Mac installer comes directly from samrat2825/asapmac. Keep the verified fallback in release.js up to date for visitors who cannot reach the GitHub API.

The ASAP mascot comes from the app repository. See public/ASAP-LICENSE.txt for the original license.
