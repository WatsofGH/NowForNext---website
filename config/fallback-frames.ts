// Worst case: if the page still isn't ready MAX_LOAD_MS after navigation
// start, the loading screen goes away and both animations are replaced by
// static images: the intro by two frames (original intro frames 21 and 97)
// stacked under each other, the outro by its last frame.
//
// These are the mobile-set files (mobile frame n = original frame 2n-1, so
// 11 -> 21, 49 -> 97 and outro 65 -> 129): small enough to load on a very
// slow connection. Kept in a plain module (not a client component) so the
// layout can preload them from the very start of the HTML.

export const MAX_LOAD_MS = 8000;

export const INTRO_FALLBACK_FRAMES = [
  {
    src: "/sequences/intro-mobile/intro_frame_0011.webp",
    alt: "Let's step into an iterative journey: Now For Next to create true future value",
  },
  {
    src: "/sequences/intro-mobile/intro_frame_0049.webp",
    alt: "The Business Leaders' individual transformation journey and the Business transformation journey",
  },
];

export const OUTRO_FALLBACK_FRAME = {
  src: "/sequences/outro-mobile/outro_frame_0065.webp",
  alt: "True future value: A individual growth, B organisational health, C leadership development, D vision and business strategy, E strategy execution and innovation, F ecosystem mobilisation",
};
