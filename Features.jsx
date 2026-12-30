import React, { useState } from "react";
import {
  Wind,
  Gauge,
  TextQuote,
  Command,
  MousePointer2,
  PanelsTopLeft,
  FolderOpen,
  ChartSpline,
  CodeXml,
  PawPrint,
  Settings2,
  RefreshCw,
  Keyboard,
  PanelTop,
  AppWindow,
  Search,
  AudioLines,
} from "lucide-react";

// The order here matches Layout.builtIn in the macOS app.
export const shelf = [
  [
    "timer",
    "Timer",
    "Focus",
    "Pick 15, 25 or 40 minutes, or adjust in five-minute steps. The countdown stays at the notch after you release the key. Hover to pause or stop it.",
  ],
  [
    "music-cards",
    "Music Cards",
    "Media",
    "Browse cover art and playback history. Tap with two fingers to pause or resume, swipe right for next or left for previous, and hold the swipe to keep skipping. Artwork and upcoming tracks depend on the player.",
  ],
  [
    "mirror",
    "Mirror",
    "Media",
    "Check your camera under the notch before a call while keeping the pad open. Closing the mirror turns the camera off.",
  ],
  [
    "run",
    "ASAP Run",
    "Focus",
    "Jump over stacks of keys with Space as the track speeds up. Press M to mute, beat your local best score or press Esc to quit.",
  ],
  [
    "notes",
    "Deck Notes",
    "Work",
    "Write, edit and resize speaker cues that stay open as you switch slides. Cover hides the text. Use window sharing for presentations because sharing the entire display can reveal notes.",
  ],
  [
    "screenshot",
    "Screenshot",
    "Media",
    "Capture the entire screen with a click. ASAP sends the same shortcut as Shift + Command + 3.",
  ],
  [
    "cards",
    "Cards",
    "Work",
    "Browse masked payment cards with a swipe. Use Touch ID or your Mac password to reveal and copy details. Keep sensitive information closed when sharing your screen.",
  ],
  [
    Wind,
    "Breathing",
    "Focus",
    "Follow the ring for one minute. Inhale for three seconds, hold for three and breathe out for four. Repeat the session whenever you like.",
  ],
  [
    Gauge,
    "Speed Test",
    "Data",
    "Check download speed, upload speed and latency with macOS networkQuality. Stop or rerun the test from the shelf. A fast connection can use over 200 MB.",
  ],
  [
    "favorites",
    "Favorites",
    "Work",
    "Add a contact or enter a phone number. Swipe between people and start FaceTime, send a message or open a WhatsApp chat if installed.",
  ],
  [
    "ai-limits",
    "AI Limits",
    "AI",
    "Check remaining usage and reset times for Claude Code and Codex through their installed tools. Codex usage is separate from regular ChatGPT chats.",
    "Gemini limits via the Antigravity CLI.",
  ],
  [
    "tasks",
    "My Tasks",
    "Work",
    "Add a task, choose a priority and tick it off. Finished items move below the line, with a running count. The list stays on your Mac.",
  ],
  [
    TextQuote,
    "Snippets",
    "Work",
    "Paste saved text into the active app and restore your clipboard afterward. Snippets are plain text, so leave out passwords.",
    "Search, add and edit snippets on the shelf or open the list with Right ⌘ + Right ⌥ + S.",
  ],
  [
    "servers",
    "My Servers",
    "Data",
    "Switch between Linux servers and see CPU, RAM and disk usage via SSH keys or the Prometheus API with node exporter. Refresh every 5, 15, 30 or 60 seconds while the card is visible.",
  ],
  [
    "color-picker",
    "Color Picker",
    "Work",
    "Sample a pixel with the magnifier. ASAP copies its hex value for use in designs or CSS.",
  ],
  [
    "chat",
    "ASAP Chat",
    "AI",
    "Ask a quick question offline with Apple Intelligence. Apple’s on-device model answers in the card. Closing it clears the conversation. Chat can’t run commands or change settings on your Mac.",
  ],
];
const extras = [
  [
    MousePointer2,
    "Brightness & volume",
    "Controls",
    "Slide vertically along the left edge to adjust screen brightness or the right edge to adjust volume. Use the middle to move the pointer.",
  ],
  [
    Command,
    "Hold or lock",
    "Controls",
    "Hold Right ⌘ for a quick adjustment. Double-tap it or press ⌃⌥L to lock the pad. Its dashed outline turns solid. Drag sliders with the pointer and click through outside the pad.",
  ],
  [
    AudioLines,
    "Playback controls",
    "Media",
    "Play, pause and skip tracks from the button row. Install the optional media-control helper for macOS Now Playing integration. Spotify also has a dedicated fallback.",
  ],
  [
    "draw",
    "Draw on Screen",
    "Media",
    "Press ⌃⌥D or click Draw to annotate your screen in red. Press Delete to clear or Esc to stop. Share the whole display if viewers should see your marks.",
  ],
  [
    PanelsTopLeft,
    "Custom layout",
    "Controls",
    "Four controls sit between the sliders.",
    "Open Edit Layout from the menu bar. Reorder and hide shelf tiles, customize the row in Settings → Layout and swipe between pages of buttons.",
  ],
  [
    PanelTop,
    "Shape shortcuts",
    "Controls",
    "Teach a gesture by tracing it three times and assigning an action.",
    "Enter the full gesture pad with Right ⌘ + Right ⌥. Six starter shapes are ready to use.",
  ],
  [
    Keyboard,
    "Editing shortcuts",
    "Work",
    "Assign Undo, Redo, Copy, Paste, Select All, New Tab or Close Tab to a button or shape.",
  ],
  [
    FolderOpen,
    "Apps & folders",
    "Work",
    "Assign an app or folder to a gesture or button to open it directly from the trackpad.",
  ],
  [
    AppWindow,
    "Mac commands",
    "Controls",
    "Open Spotlight or Mission Control, lock your screen or assign Shut Down to a shortcut.",
  ],
  [
    ChartSpline,
    "Widget catalogue",
    "Data",
    "Pin a number or graph to the shelf and click to refresh it.",
    "Search presets for crypto prices, weather, air quality, currency exchange, npm downloads and GitHub stars.",
  ],
  [
    CodeXml,
    "Custom widgets",
    "Data",
    "Build a live chart from a URL or cURL request. Choose fields for the number and graph. Requests are stored in Keychain. Developers can also use trusted scripts that return JSON.",
  ],
  [
    PawPrint,
    "Shelf pets",
    "Focus",
    "Choose Mr. ASAP, a cat, dog, fox, rabbit, panda, frog, duck or penguin, or hide the pet. Watch it nap or walk. Double-click for a paw swipe or lean, triple-click for a lap.",
    "Local pet sounds, including Mr. ASAP’s greeting.",
  ],
  [
    Settings2,
    "Personal settings",
    "Controls",
    "Adjust size, position and opacity, launch at login and choose up to three modifier keys. Anonymous usage sharing is optional.",
    "Replay the welcome tour from the menu bar. Customize the gesture, snippet and settings shortcuts. Right ⌘ + Right ⌥ + comma opens Settings.",
  ],
  [
    RefreshCw,
    "Updates & feedback",
    "Controls",
    "Check for updates in the menu bar or let Sparkle handle them. Send Feedback opens a form with your app and macOS versions filled in.",
  ],
];
const features = [
  shelf.at(-1),
  shelf[10],
  ...shelf.filter((x, i) => i !== 15 && i !== 10),
  ...extras,
];
export function Icon({ id }) {
  if (typeof id === "string")
    return <img className="padIcon" src={"./pad/pad-" + id + ".svg"} alt="" />;
  const Glyph = id;
  return <Glyph aria-hidden="true" />;
}
export function Features() {
  const [filter, setFilter] = useState("All"),
    [query, setQuery] = useState("");
  const matches = features.filter(
    (item) =>
      (filter === "All" || item[2] === filter) &&
      item
        .slice(1)
        .join(" ")
        .toLowerCase()
        .includes(query.trim().toLowerCase()),
  );
  return (
    <section id="features">
      <h2>Everything on the pad.</h2>
      <p>
        Explore the 16 shelf tools, trackpad controls and shortcuts.{" "}
        <strong>Preview</strong> marks additions in the latest source beyond
        v0.12.0.
      </p>
      <div className="browse">
        <div>
          {["All", "AI", "Controls", "Work", "Media", "Focus", "Data"].map(
            (f) => (
              <button
                key={f}
                aria-pressed={f === filter}
                onClick={() => setFilter(f)}
              >
                {f}
              </button>
            ),
          )}
        </div>
        <label>
          <Search size={18} />
          <input
            type="search"
            aria-label="Search features"
            placeholder="Find a feature"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </label>
      </div>
      <div className="catalog">
        {matches.map(([id, name, group, body, preview]) => (
          <article key={name}>
            <h3>
              <Icon id={id} />
              {name}
            </h3>
            <p>{body}</p>
            {name === "ASAP Chat" && (
              <small>
                Requires Apple silicon, macOS 26 or later and an available Apple
                Intelligence model.
              </small>
            )}
            {preview && (
              <small>
                <b>Preview</b> {preview}
              </small>
            )}
          </article>
        ))}
      </div>
      {!matches.length && (
        <p role="status">
          No matching features.{" "}
          <button
            onClick={() => {
              setQuery("");
              setFilter("All");
            }}
          >
            Clear filters
          </button>
        </p>
      )}
    </section>
  );
}
