import React, { useState, useEffect, useRef } from "react";
import { createRoot } from "react-dom/client";
import {
  Github,
  ChevronLeft,
  ChevronRight,
  MessageCircle,
  Play,
  Pause,
  SkipBack,
  SkipForward,
  PenTool,
  Timer,
  ScanFace,
  Plus,
  Minus,
  Command,
  LockKeyhole,
  Hand,
  Pipette,
  SquareCheck,
  Menu,
  X,
} from "lucide-react";
import "@fontsource-variable/manrope";
import "@fontsource-variable/caveat";
import { repo, current, fallback } from "./release";
import "./style.css";
import { Features, Icon, shelf } from "./Features";

function Download({ release }) {
  return (
    <a className="download" href={release.url}>
      <svg
        width="20"
        height="23"
        viewBox="0 0 24 26"
        fill="currentColor"
        aria-hidden="true"
      >
        <path d="M17.6.6c.2 1.6-.5 3.2-1.4 4.3-1 1.1-2.5 2-4 1.9-.2-1.5.5-3.1 1.5-4.1C14.6 1.6 16.3.7 17.6.6Zm3.9 8.5c-3.2 1.9-3.6 7.2.8 9.1-.5 1.5-1.3 3-2.3 4.4-1.3 1.9-2.4 3.2-4.4 2.5-2.8-1.1-3.7-1-6.1 0-2 .8-3.3-.6-4.7-2.5C.3 16.4.7 7 7.9 6.9c1.8 0 3.2 1.1 4.4 1.1 1 0 3.1-1.4 5.1-1.2 1.5.1 3 .8 4.1 2.3Z" />
      </svg>
      {release.version ? "Download for Mac" : "View latest release"}
    </a>
  );
}
function Brand() {
  return (
    <a href="#top" className="brand">
      <img src="./asap.svg" alt="" />
      ASAP
    </a>
  );
}
function Header() {
  const [open, set] = useState(false);
  return (
    <header>
      <Brand />
      <nav className={open ? "open" : ""} onClick={() => set(false)}>
        <a href="#how">How it works</a>
        <a href="#features">Features</a>
        <a href="#gestures">Gestures</a>
        <a href="#faq">FAQ</a>
      </nav>
      <a className="git" href={repo}>
        <Github size={18} /> GitHub
      </a>
      <button
        className="mobile"
        aria-expanded={open}
        aria-label="Menu"
        onClick={() => set(!open)}
      >
        {open ? <X /> : <Menu />}
      </button>
    </header>
  );
}
function ShelfPreview({ item, close }) {
  const [id, name, , body, preview] = item;
  const [seconds, tick] = useState(null);
  const [done, toggle] = useState(false);
  const exit = useRef(null);
  useEffect(() => {
    exit.current?.focus({ preventScroll: true });
  }, [name]);
  useEffect(() => {
    if (!seconds) return;
    const t = setTimeout(() => tick(seconds - 1), 1000);
    return () => clearTimeout(t);
  }, [seconds]);
  return (
    <div className="featureFace" role="group" aria-label={name + " preview"}>
      <button ref={exit} aria-label="Back to pad" onClick={close}>
        <X />
      </button>
      <Icon id={id} />
      <strong>{name}</strong>
      {name === "Timer" ? (
        seconds === null ? (
          <div className="presets">
            {[15, 25, 40].map((m) => (
              <button key={m} onClick={() => tick(m * 60)}>
                {m} min
              </button>
            ))}
          </div>
        ) : (
          <button onClick={() => tick(null)}>
            {Math.floor(seconds / 60)}:{String(seconds % 60).padStart(2, "0")} ·
            Reset
          </button>
        )
      ) : name === "My Tasks" ? (
        <button aria-pressed={done} onClick={() => toggle(!done)}>
          {done ? "✓ Done" : "○ Try the trackpad"}
        </button>
      ) : name === "Breathing" ? (
        <div className="breath" />
      ) : null}
      <p>{body}</p>
      {name === "ASAP Chat" && (
        <small>Apple silicon · macOS 26+ · Apple Intelligence on</small>
      )}
      {preview && <small>Preview · {preview}</small>}
    </div>
  );
}
function Slider({ name, initial }) {
  const [v, set] = useState(initial);
  return (
    <div className="slider">
      <i style={{ height: v + "%" }} />
      <span>
        <Icon id={name} />
        {v}%
      </span>
      <input
        aria-label={"Demo " + name}
        type="range"
        min="0"
        max="100"
        value={v}
        onChange={(e) => set(+e.target.value)}
      />
    </div>
  );
}
function Sketch({ reset }) {
  const [points, set] = useState([]);
  const point = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    return [
      ((e.clientX - r.left) * 300) / r.width,
      ((e.clientY - r.top) * 136) / r.height,
    ];
  };
  useEffect(() => set([]), [reset]);
  return (
    <svg
      className="sketch"
      viewBox="0 0 300 136"
      preserveAspectRatio="none"
      aria-label="Practice drawing here"
      onPointerUp={() => set([])}
      onPointerCancel={() => set([])}
      onPointerDown={(e) => {
        e.currentTarget.setPointerCapture(e.pointerId);
        set([point(e)]);
      }}
      onPointerMove={(e) => {
        if (e.currentTarget.hasPointerCapture(e.pointerId)) {
          const p = point(e);
          set((a) => [...a.slice(-800), p]);
        }
      }}
    >
      <path
        d={points.length ? "M" + points.map((p) => p.join(" ")).join(" L") : ""}
      />
      {!!points.length && (
        <circle
          cx={points.at(-1)?.[0] ?? 246}
          cy={points.at(-1)?.[1] ?? 47}
          r="6"
        />
      )}
    </svg>
  );
}
function Pad() {
  const [msg, set] = useState(""),
    [play, setPlay] = useState(false),
    [reset, clear] = useState(0);
  const timer = useRef(),
    rail = useRef(),
    sound = useRef();
  const [active, select] = useState(null),
    [bounds, setBounds] = useState([true, false]);
  function sync() {
    const e = rail.current;
    setBounds([
      e.scrollLeft < 2,
      e.scrollLeft + e.clientWidth >= e.scrollWidth - 2,
    ]);
  }
  function move(n) {
    rail.current.scrollBy({ left: n * rail.current.clientWidth * 0.916 });
  }
  function close() {
    rail.current.children[shelf.indexOf(active)]?.focus({
      preventScroll: true,
    });
    select(null);
  }
  useEffect(() => () => clearTimeout(timer.current), []);
  function flash(text) {
    clearTimeout(timer.current);
    set(text);
    timer.current = setTimeout(() => set(""), 2300);
  }
  const buttons = [
    [SkipBack, "Previous", () => flash("Previous track")],
    [
      play ? Pause : Play,
      play ? "Pause" : "Play",
      () => {
        setPlay(!play);
        flash(play ? "Playback paused" : "Playback resumed");
      },
    ],
    [SkipForward, "Next", () => flash("Next track")],
    [
      PenTool,
      "Draw",
      () => {
        clear((n) => n + 1);
        flash("Drag in the middle to draw");
      },
    ],
  ];
  return (
    <div className="demo" aria-label="Interactive preview of ASAP">
      <aside>
        Try it here!
        <svg viewBox="0 0 115 62">
          <path d="M3 4Q26 57 107 43M91 34L109 43 94 56" />
        </svg>
      </aside>
      <div
        className="glass"
        onKeyDown={(e) => {
          if (e.key === "Escape" && active) close();
        }}
      >
        <button
          className="pet"
          aria-label="Greet Mr. ASAP"
          onClick={() => {
            flash("Hi there!");
            sound.current.currentTime = 0;
            sound.current.play().catch(() => {});
          }}
        >
          <img src="./pad/mascot.svg" alt="" />
        </button>
        <audio ref={sound} preload="none" src="./pad/asap.wav" />
        <div
          className="shelf"
          ref={rail}
          onScroll={sync}
          aria-label="Tool shelf"
          role="group"
        >
          {shelf.map((item) => (
            <button
              key={item[1]}
              aria-pressed={item === active}
              onClick={(e) => {
                set("");
                e.currentTarget.scrollIntoView({
                  block: "nearest",
                  inline: "nearest",
                });
                select(item === active ? null : item);
              }}
            >
              <Icon id={item[0]} />
              {item[1]}
            </button>
          ))}
        </div>
        {active ? (
          <ShelfPreview key={active[1]} item={active} close={close} />
        ) : null}
        <div className="panel" style={{ display: active ? "none" : "flex" }}>
          <Slider name="brightness" initial={62} />
          <div className="center">
            <div className="row">
              {buttons.map(([I, t, action]) => (
                <button key={t} onClick={action}>
                  <Icon id={t.toLowerCase()} />
                  {t}
                </button>
              ))}
            </div>
            <Sketch reset={reset} />
          </div>
          <Slider name="volume" initial={38} />
        </div>
      </div>
      <div className="railnav">
        <button
          disabled={bounds[0]}
          aria-label="Previous shelf tools"
          onClick={() => move(-1)}
        >
          <ChevronLeft />
        </button>
        <span>Scroll the shelf</span>
        <button
          disabled={bounds[1]}
          aria-label="Next shelf tools"
          onClick={() => move(1)}
        >
          <ChevronRight />
        </button>
      </div>
      <div role="status" className={msg ? "tip active" : "tip"}>
        {msg}
      </div>
    </div>
  );
}
const steps = [
  [
    Command,
    "Hold Right Command",
    "ASAP appears over the app you’re using. Release the key and your trackpad goes back to normal.",
  ],
  [
    Hand,
    "Slide or click",
    "Slide up the left edge for a brighter screen, or down the right to lower the volume. Click a tile for music, notes or a timer.",
  ],
  [
    LockKeyhole,
    "Double-tap to keep it open",
    "Double-tap Right Command to pin the pad. Double-tap again when you’re done.",
  ],
];
const shapes = [
  [
    "Z",
    "ASAP Chat",
    MessageCircle,
    "Ask Apple Intelligence a question offline. On Macs without the model, Z starts ASAP Run.",
    "M65 44H205L65 170H205",
  ],
  [
    "✓",
    "My Tasks",
    SquareCheck,
    "Check off a task without switching windows.",
    "M50 114L96 163L217 44",
  ],
  [
    "C",
    "Color Picker",
    Pipette,
    "Sample a color from your screen and copy its hex code.",
    "M200 55C76 -20 8 225 200 158",
  ],
  [
    "△",
    "Timer",
    Timer,
    "Bring up a countdown for your next focus session.",
    "M135 30L45 175L225 175L135 30",
  ],
  [
    "O",
    "Mirror",
    ScanFace,
    "Take a quick look at your camera before a meeting.",
    "M135 32a76 76 0 1 1 -1 0",
  ],
  [
    "S",
    "Draw",
    PenTool,
    "Mark up the screen while you explain a point.",
    "M189 50C99 -7 29 94 133 105S178 221 73 164",
  ],
];
function Gestures() {
  const [index, set] = useState(0);
  const [, title, Icon, description, d] = shapes[index];
  return (
    <section id="gestures">
      <div className="copy">
        <h2>Draw a shortcut.</h2>
        <p>
          In the latest source preview, press Right ⌘ + Right ⌥ and trace a
          shape with one finger. Press Esc to leave gesture mode. Teach ASAP
          your own shapes in Settings.
        </p>
        <div className="choices">
          {shapes.map(([sign, label], i) => (
            <button
              key={label}
              aria-label={label}
              aria-pressed={index === i}
              onClick={() => set(i)}
            >
              {sign}
            </button>
          ))}
        </div>
      </div>
      <div className="trace" aria-live="polite">
        <svg viewBox="0 0 270 210">
          <path key={title} pathLength="1" d={d} />
        </svg>
        <h3>
          <Icon />
          {title}
        </h3>
        <p>{description}</p>
      </div>
    </section>
  );
}
const questions = [
  [
    "Which Macs can run ASAP?",
    "ASAP targets macOS 14 Sonoma or later. It’s designed around a Mac trackpad. ASAP Chat requires an Apple silicon Mac running macOS 26 or later, with Apple Intelligence enabled and the model available.",
  ],
  [
    "How do I install it?",
    <>
      Open the downloaded DMG, drag ASAP to Applications, then launch it. The
      project says builds are not notarized yet. Review the{" "}
      <a href={repo + "#install"}>official installation notes</a> before
      granting access.
    </>,
  ],
  [
    "Why does it need Accessibility access?",
    "ASAP uses this permission to detect the held key and keep the pointer still while you use the pad. You can revoke it in System Settings → Privacy & Security.",
  ],
  [
    "Can I change the shortcut?",
    "Yes. Under Settings → General, choose a combination of up to three modifier keys. You can also change the pad’s size, position, opacity and pet.",
  ],
  [
    "Is ASAP free? ",
    <>
      Yes. ASAP is free and{" "}
      <a href={repo + "/blob/main/LICENSE"}>MIT licensed</a>. No account is
      required. Anonymous usage sharing is optional.
    </>,
  ],
];
function App() {
  const [release, set] = useState(fallback);
  useEffect(() => {
    const update = () =>
      current()
        .then(set)
        .catch(() => {});
    update();
    window.addEventListener("focus", update);
    return () => window.removeEventListener("focus", update);
  }, []);
  return (
    <>
      <main>
        <section className="hero" id="top">
          <Header />
          <div className="intro">
            <h1>
              Your trackpad, <em>unlocked.</em>
            </h1>
            <p>
              Hold <kbd>Right ⌘</kbd> to turn your Mac’s trackpad into a control
              pad.
              <br /> Adjust brightness, control music and launch tools with a
              touch.
            </p>
            <Download release={release} />
            <a className="version" href={repo + "/releases/latest"}>
              {release.version && "v" + release.version + "  ·  "}macOS 14+ ·
              Free &amp; open source
            </a>
          </div>
          <Pad />
        </section>
        <div className="wrap">
          <section id="how">
            <h2>One key to get started.</h2>
            <div className="steps">
              {steps.map(([I, t, p]) => (
                <article key={t}>
                  <I size={31} />
                  <h3>{t}</h3>
                  <p>{p}</p>
                </article>
              ))}
            </div>
            <small>
              This browser demo shows the latest source layout. It won’t change
              your Mac’s settings. The download is the latest stable release.
            </small>
          </section>
          <Features />
          <Gestures />
          <section id="faq">
            <h2>Questions?</h2>
            <div>
              {questions.map(([q, a]) => (
                <details key={q}>
                  <summary>
                    {q}
                    <Plus />
                    <Minus />
                  </summary>
                  <p>{a}</p>
                </details>
              ))}
            </div>
          </section>
        </div>
        <section className="end">
          <h2>Give your trackpad a try.</h2>
          <Download release={release} />
        </section>
      </main>
      <footer>
        <Brand />
        <span>ASAP by Samrat Patel, Shubhranshu Pandey, and contributors.</span>
        <a href={repo}>Source code</a>
        <a href={repo + "/releases"}>Releases</a>
        <a href={repo + "/issues"}>Support</a>
      </footer>
    </>
  );
}
createRoot(document.getElementById("root")).render(<App />);
