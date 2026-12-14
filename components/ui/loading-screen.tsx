import LOADING_LOGO_SRC from "@/components/ui/loading-logo";

// Loading screen shown only when the page is slow to get ready. Homepage only:
// other pages have nothing to wait for and never set `data-loaded`.
//
// Part of the static HTML (needs no client JS) so it appears as soon as the HTML
// arrives, even before the JS bundle has downloaded on a slow connection.
// The logo is inlined as a data URI (see loading-logo.ts), so it needs no
// extra request either.
//
// "Only when needed": the overlay starts fully transparent and fades in after
// a short delay. If the site is ready before then, nothing is ever visible.
// panels.tsx sets `data-loaded` on <html> once the first animation frames are
// ready, which hides it.
//
// Max loading time (MAX_LOAD_MS, 8s): if the site is still not ready then, the
// loading screen goes away and the scroll animations are replaced by static
// images. panels.tsx does this by setting `data-fallback` on <html>. Because
// the JS bundle itself can arrive late on a slow connection, the same switch
// is also done here with CSS animations that fire at 8s on their own, so
// visitors never see an empty page behind the loading screen.
// A <noscript> rule covers visitors without JS.

// One full draw -> hold -> erase cycle. Kept fast because visitors usually
// only see the loader for a second or two.
const CYCLE = "2.2s";

// Infinity sign traced from the last frame of the intro sequence.
const INFINITY_PATH =
  "M 235 255 C 290 310, 335 342, 388 342 C 455 342, 503 295, 503 225 " +
  "C 503 160, 450 107, 388 107 C 320 107, 290 180, 235 255 " +
  "C 195 312, 160 343, 120 343 C 75 343, 43 307, 43 262 " +
  "C 43 217, 75 183, 120 183 C 165 183, 200 220, 235 255";

const LOADER_CSS = `
#nfn-loader {
  position: fixed;
  inset: 0;
  z-index: 100;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 28px;
  padding: 24px;
  background: #fefefe;
  color: #162871;
  font-family: "Helvetica Neue", Helvetica, Arial, sans-serif;
  text-align: center;
  animation:
    nfn-loader-in 0.35s ease 0.5s backwards,
    nfn-loader-out 0.4s ease 8s forwards;
}
#nfn-loader img { width: min(260px, 60vw); height: auto; }
#nfn-loader svg { width: min(200px, 50vw); height: auto; overflow: visible; }
#nfn-loader .nfn-infinity-path {
  animation: nfn-infinity ${CYCLE} infinite;
}
#nfn-loader p { margin: 0; font-size: 15px; letter-spacing: 0.01em; }

/* No scrolling while loading. scrollbar-gutter keeps the layout from shifting
   when the lock is released. The 8s animation releases the lock even if JS
   never runs. */
html:not([data-loaded]) {
  overflow: hidden;
  scrollbar-gutter: stable;
  animation: nfn-unlock 0s linear 8s forwards;
}
#nfn-loader { touch-action: none; overscroll-behavior: contain; }

html[data-loaded] #nfn-loader {
  animation: none;
  opacity: 0;
  visibility: hidden;
  pointer-events: none;
  transition: opacity 0.4s ease, visibility 0s linear 0.4s;
}

/* Static fallback instead of the scroll animations (see header comment).
   Both versions are in the HTML; these rules pick which one is visible. */
/* The static block starts collapsed rather than display:none, because CSS
   animations do not run on display:none elements. */
.nfn-static { height: 0; overflow: hidden; visibility: hidden; }
html[data-fallback] .nfn-seq { display: none; }
html[data-fallback] .nfn-static { height: auto; overflow: visible; visibility: visible; }
/* Same switch by CSS alone at 8s, in case JS has not arrived yet. */
html:not([data-loaded]) .nfn-seq { animation: nfn-hide 0s linear 8s forwards; }
html:not([data-loaded]) .nfn-static { animation: nfn-show 0s linear 8s forwards; }

@keyframes nfn-loader-in { from { opacity: 0; } }
@keyframes nfn-loader-out { to { opacity: 0; visibility: hidden; } }
@keyframes nfn-unlock { to { overflow: visible; } }
@keyframes nfn-hide { to { display: none; } }
@keyframes nfn-show { to { height: auto; overflow: visible; visibility: visible; } }
/* pathLength=1: offset 1 = hidden, 0 = drawn, -1 = erased from the start.
   45% draw, 10% hold, 45% erase. */
@keyframes nfn-infinity {
  0%   { stroke-dashoffset: 1;  animation-timing-function: ease-in-out; }
  45%  { stroke-dashoffset: 0; }
  55%  { stroke-dashoffset: 0;  animation-timing-function: ease-in-out; }
  100% { stroke-dashoffset: -1; }
}

@media (prefers-reduced-motion: reduce) {
  #nfn-loader .nfn-infinity-path { animation: none; stroke-dashoffset: 0; }
}
`;

export default function LoadingScreen() {
  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: LOADER_CSS }} />
      <noscript>
        <style>{`#nfn-loader{display:none}html{overflow:visible!important}`}</style>
      </noscript>
      <div id="nfn-loader" role="status" aria-live="polite">
        <img src={LOADING_LOGO_SRC} alt="NowForNext" width={260} height={89} />
        <svg viewBox="36 100 470 250" aria-hidden="true">
          <path
            className="nfn-infinity-path"
            d={INFINITY_PATH}
            fill="none"
            stroke="#97A1B0"
            strokeWidth={9}
            strokeLinecap="butt"
            strokeLinejoin="round"
            pathLength={1}
            strokeDasharray="1 1"
            strokeDashoffset={1}
          />
        </svg>
        <p>One moment, we&apos;re getting things ready.</p>
      </div>
    </>
  );
}
