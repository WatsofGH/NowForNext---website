"use client";
import React, { useRef, useEffect, useState, useCallback } from "react";
import { SECTION_IDS, SectionId } from "@/config/sections";
import { TeamCircle } from "@/components/team/team-circle";
import { TeamList } from "@/components/team/team-list";
import { SHOW_TEAM } from "@/config/team";
import {
  MAX_LOAD_MS,
  INTRO_FALLBACK_FRAMES as FALLBACK_FRAMES,
  OUTRO_FALLBACK_FRAME as OUTRO_FALLBACK,
} from "@/config/fallback-frames";

// CONFIGURATION: Match these numbers to your FFmpeg output
const SEQUENCES = {
  intro: {
    id: "landing-page",
    totalFrames: 125,
    startFrame: 6, // resting frame before the visitor scrolls
    directory: `/sequences/intro`,
    // Lighter set for phones: every 2nd frame, 1080px wide, lossy webp
    mobile: { totalFrames: 63, directory: `/sequences/intro-mobile` },
  },
  outro: {
    id: "what-we-offer",
    totalFrames: 129,
    startFrame: 1,
    directory: `/sequences/outro`,
    mobile: { totalFrames: 65, directory: `/sequences/outro-mobile` },
  },
};

// Matches Tailwind's `md` breakpoint: below this we use the mobile frame set.
const MOBILE_QUERY = "(max-width: 767px)";

// How many intro frames must be loaded before the loading screen goes away.
const READY_FRAMES = 20;

type Frame = HTMLImageElement | ImageBitmap;
const isReady = (f: Frame | undefined): f is Frame =>
  !!f && ("complete" in f ? f.complete : true);

type ImagePanel = {
  type: "image";
  src: string;
  mobileSrc?: string;
  id: SectionId;
};
type VideoPanel = {
  type: "video";
  src: string;
  poster: string;
  id: SectionId;
};
type SequencePanel = {
  type: "sequence";
  sequenceKey: "intro" | "outro";
  id: SectionId;
};
type ContactPanel = { type: "contact"; id: SectionId };
type WhoWeArePanel = { type: "who-we-are"; id: SectionId };
type ClientsPanel = { type: "clients"; id: SectionId };
type TeamPanel = { type: "team"; id: SectionId };
type PanelData =
  | ImagePanel
  | VideoPanel
  | SequencePanel
  | ContactPanel
  | WhoWeArePanel
  | ClientsPanel
  | TeamPanel;

const PANELS_DATA: PanelData[] = [
  { type: "sequence", sequenceKey: "intro", id: SECTION_IDS[0] },
  {
    type: "image",
    src: `/desktop/a-block.webp`,
    mobileSrc: `/mobile/a-block-mobile.webp`,
    id: SECTION_IDS[1],
  },
  {
    type: "image",
    src: `/desktop/b-block.webp`,
    mobileSrc: `/mobile/b-block-mobile.webp`,
    id: SECTION_IDS[2],
  },
  {
    type: "image",
    src: `/desktop/c-block.webp`,
    mobileSrc: `/mobile/c-block-mobile.webp`,
    id: SECTION_IDS[3],
  },
  {
    type: "image",
    src: `/desktop/d-block.webp`,
    mobileSrc: `/mobile/d-block-mobile.webp`,
    id: SECTION_IDS[4],
  },
  {
    type: "image",
    src: `/desktop/e-block.webp`,
    mobileSrc: `/mobile/e-block-mobile.webp`,
    id: SECTION_IDS[5],
  },
  {
    type: "image",
    src: `/desktop/f-block.webp`,
    mobileSrc: `/mobile/f-block-mobile.webp`,
    id: SECTION_IDS[6],
  },
  {
    type: "video",
    src: "https://player.vimeo.com/video/1255177829?autopause=0&player_id=0&app_id=58479&dnt=1&title=0&byline=0&portrait=0&badge=0&color=1B286B",
    poster: `/desktop/why-we-started-cover.webp`,
    id: SECTION_IDS[7],
  },
  { type: "who-we-are", id: SECTION_IDS[8] },
  { type: "sequence", sequenceKey: "outro", id: SECTION_IDS[9] },
  { type: "clients", id: SECTION_IDS[10] },
  ...(SHOW_TEAM ? [{ type: "team" as const, id: SECTION_IDS[11] }] : []),
  { type: "contact", id: SECTION_IDS[12] },
];

// ─── Video Embed ───────────────────────────────────────────────────────────────
// A local cover sits on top of the Vimeo player. The player (dnt=1, so no tracking
// cookies) is preloaded hidden once the section is near the viewport, so a click
// on the cover can start playback without waiting for the iframe to load.
const VIDEO_TITLE = "Are you leading the change?";

const VideoEmbed = ({ src, poster }: { src: string; poster: string }) => {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const [preload, setPreload] = useState(false);
  const [ready, setReady] = useState(false);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const el = wrapperRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setPreload(true);
          observer.disconnect();
        }
      },
      { rootMargin: "800px 0px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Once the player has loaded and the cover was clicked, tell it to play.
  useEffect(() => {
    if (playing && ready) {
      iframeRef.current?.contentWindow?.postMessage(
        JSON.stringify({ method: "play" }),
        "https://player.vimeo.com",
      );
    }
  }, [playing, ready]);

  return (
    <div
      ref={wrapperRef}
      className="relative w-full max-w-[1200px] aspect-video overflow-hidden"
    >
      {(preload || playing) && (
        <iframe
          ref={iframeRef}
          className="absolute -top-px -left-px w-[calc(100%+2px)] h-[calc(100%+2px)] max-w-none border-0"
          frameBorder="0"
          src={src}
          title={VIDEO_TITLE}
          allow="autoplay; fullscreen; picture-in-picture; clipboard-write; encrypted-media; web-share"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
          onLoad={() => setReady(true)}
        />
      )}
      {!playing && (
        <button
          type="button"
          onClick={() => setPlaying(true)}
          aria-label={`Play video: ${VIDEO_TITLE}`}
          className="group absolute inset-0 w-full h-full cursor-pointer"
        >
          <img
            src={poster}
            alt=""
            className="absolute inset-0 w-full h-full object-cover"
          />
          <span className="absolute inset-0 flex items-center justify-center">
            <span className="flex items-center justify-center w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-[#1B286B] shadow-lg transition-transform group-hover:scale-110 group-focus-visible:scale-110">
              <svg viewBox="0 0 24 24" className="w-7 h-7 sm:w-9 sm:h-9 ml-1 fill-white" aria-hidden="true">
                <path d="M8 5v14l11-7z" />
              </svg>
            </span>
          </span>
        </button>
      )}
    </div>
  );
};

// ─── Who We Are Panel ──────────────────────────────────────────────────────────
const WhoWeArePanel = ({ id }: { id: SectionId }) => {
  const sections = [
    {
      heading: "WHO WE ARE",
      body: "Your business transformation partner, with the customer intimacy and warmth of the boutique, and the scale and professionalism of the 1st tier.",
    },
    {
      heading: "WHAT VALUE WE DELIVER",
      body: "Now for Next supports value driven CEOs and their teams to make their organisations 21st century ready.",
    },
    {
      heading: "WHY WE DO WHAT WE DO",
      body: "We accelerate NOW, to create true future value NEXT.",
    },
    {
      heading: "WHAT WE DO",
      body: "Support you to make your long term business transformation agenda happen, with the ability to unlock high quality expertise, when you need it.",
    },
  ];

  return (
    <div
      id={id}
      className="
        relative w-full bg-[#FEFEFE]
        min-h-[70vh]
        flex items-center
        px-8 sm:px-12 md:px-20 lg:px-28 xl:px-36
        py-16 sm:py-20
      "
    >
      <div className="w-full max-w-[860px]">
        {sections.map((s) => (
          <div key={s.heading} className="mb-10 last:mb-0">
            <h2
              className="
                mb-3
                text-[1.6rem] sm:text-[2rem] md:text-[2.4rem] lg:text-[2.8rem] xl:text-[3rem]
                font-extrabold leading-tight tracking-tight
              "
              style={{
                fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif",
                color: "#1B286B",
              }}
            >
              {s.heading}
            </h2>
            <p
              className="
                text-[0.95rem] sm:text-[1rem] md:text-[1.05rem] lg:text-[1.1rem]
                leading-relaxed
              "
              style={{
                fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif",
                color: "#1B286B",
                fontWeight: 400,
              }}
            >
              {s.body}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

// ─── Contact Panel Component ───────────────────────────────────────────────────
const ContactPanel = ({ id }: { id: SectionId }) => {
  const subject = "NowForNext";
  const bodyText = "Name:\n\nEmail:\n\nHow could we help:";

  return (
    <div
      id={id}
      className="relative w-full bg-[#FEFEFE] flex flex-col md:flex-row min-h-[85vh] gap-5 p-5"
    >
      {/* Left — image */}
      <div className="w-full md:w-1/2 overflow-hidden md:block hidden mb-5">
        <img
          src={`/tafel.webp`}
          alt="Contact"
          className="w-full h-full object-cover"
          style={{ minHeight: "320px" }}
        />
      </div>

      {/* Right — contact info */}
      <div
        className="w-full md:w-1/2 flex flex-col justify-center px-10 md:px-16 lg:px-24 py-16 md:py-0 mb-5"
        style={{ backgroundColor: "#EDEFF2" }}
      >
        <h2
          className="
                  self-start mb-6 sm:mb-8 md:mb-10
                  text-[1.6rem] sm:text-[2rem] md:text-[2.4rem] lg:text-[2.8rem] xl:text-[3rem]
                  font-extrabold leading-tight tracking-tight
                "
          style={{
            fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif",
            color: "#1B286B",
          }}
        >
          CONTACT
        </h2>

        <div className="mb-10">
          <p
            style={{
              fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif",
              fontWeight: 400,
              fontSize: "clamp(0.85rem, 1.3vw, 1rem)",
              color: "#1B286B",
              lineHeight: 1.8,
            }}
          >
            <strong>For more information:</strong>
            <br />
            Mail to{" "}
            {/* First Email Link */}
            <a
              href={`mailto:info@nowfornext.org?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(bodyText)}`}
              style={{
                fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif",
                fontWeight: 400,
                fontSize: "clamp(0.85rem, 1.3vw, 1rem)",
                color: "#9EA9BA",
                textDecoration: "none",
                display: "inline-flex",
                alignItems: "center",
                gap: "4px",
                userSelect: "text",
                transition: "color 0.2s",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLAnchorElement).style.color = "#1B286B";
                const arrow =
                  e.currentTarget.querySelector<HTMLSpanElement>(
                    ".email-arrow",
                  );
                if (arrow) {
                  arrow.style.opacity = "1";
                  arrow.style.transform = "translateX(3px)";
                }
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLAnchorElement).style.color = "#9EA9BA";
                const arrow =
                  e.currentTarget.querySelector<HTMLSpanElement>(
                    ".email-arrow",
                  );
                if (arrow) {
                  arrow.style.opacity = "0";
                  arrow.style.transform = "translateX(0)";
                }
              }}
            >
              info@nowfornext.org
              <span
                className="email-arrow"
                style={{
                  opacity: 0,
                  transform: "translateX(0)",
                  transition: "opacity 0.2s, transform 0.2s",
                  fontSize: "0.9em",
                  lineHeight: 1,
                }}
              >
                →
              </span>
            </a>
            <br />
            Or{" "}
            <a
              href="/nfn-vision-paper.pdf"
              download="NowForNext-vision-paper.pdf"
              className="group text-[#9EA9BA] transition-colors hover:text-[#1B286B]"
            >
              download the vision paper
              <span
                aria-hidden="true"
                className="ml-1 inline-block text-[0.9em] opacity-0 transition group-hover:translate-x-[3px] group-hover:opacity-100"
              >
                →
              </span>
            </a>
          </p>

          <p
            style={{
              fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif",
              fontWeight: 600,
              fontSize: "clamp(0.85rem, 1.3vw, 1rem)",
              color: "#1B286B",
              lineHeight: 1.8,
            }}
          >
            <br />
            Looking forward to connect!
          </p>
        </div>
      </div>
    </div>
  );
};

// ─── Team Panel ─────────────────────────────────────────────────────────────────
const TeamPanel = ({ id }: { id: SectionId }) => {
  return (
    <div id={id} className="relative w-full bg-[#FEFEFE] px-5 py-10 lg:pb-20">
      <h2
        className="
          mb-8 text-center lg:mb-16
          text-[1.6rem] sm:text-[2rem] md:text-[2.4rem] lg:text-[2.8rem] xl:text-[3rem]
          font-extrabold leading-tight tracking-tight
        "
        style={{
          fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif",
          color: "#1B286B",
        }}
      >
        TEAM
      </h2>
      {/* The circle's text gets too small to read below `lg`. */}
      {/* Based on the circle in the outro animation: 992px of its 1920x1080
          canvas, fitted in 80vw x 100vh and scaled by 0.8, then 15% larger. */}
      <div className="mx-auto hidden w-[min(38.03vw,84.5vh)] lg:block">
        <TeamCircle />
      </div>
      <div className="lg:hidden">
        <TeamList />
      </div>
    </div>
  );
};

// ─── Clients Panel ────────────────────────────────────────────────────────────
const ClientsPanel = ({ id }: { id: SectionId }) => {
  // `w` = relative width (x --u in the <img>), tuned so every logo has a similar visual weight
  const logos = [
    { src: `/logos/kiwa_logo.webp`, alt: "kiwa_logo", w: 0.8 },
    { src: `/logos/vanoord_logo.webp`, alt: "vanoord_logo", w: 1.23 },
    { src: `/logos/pon_logo.webp`, alt: "pon_logo", w: 0.96 },
    { src: `/logos/stoltnielsen_logo.webp`, alt: "stoltnielsen_logo", w: 1.35 },
    { src: `/logos/tpvision_logo.webp`, alt: "tpvision_logo", w: 1.35 },
    { src: `/logos/swapfiets_logo.webp`, alt: "swapfiets_logo", w: 0.9 },
    { src: `/logos/shv_logo.webp`, alt: "shv_logo", w: 0.93 },
    { src: `/logos/vinci_logo.webp`, alt: "vinci_logo", w: 1.22 },
    { src: `/logos/campina_logo.webp`, alt: "campina_logo", w: 1.22 },
    { src: `/logos/jumbo_logo.webp`, alt: "jumbo_logo", w: 1.04 },
    { src: `/logos/johnson_logo.webp`, alt: "johnson_logo", w: 1.35 },
    { src: `/logos/anwb_logo.webp`, alt: "anwb_logo", w: 0.75 },
    { src: `/logos/zeeman_logo.webp`, alt: "zeeman_logo", w: 1.09 },
    { src: `/logos/coty_logo.webp`, alt: "coty_logo", w: 0.96 },
  ];

  return (
    <div id={id} className="relative w-full bg-[#FEFEFE]">
      <div className="flex flex-col md:flex-row min-h-[30vh] md:min-h-[85vh] gap-5 p-5">
        {/* Left — heading + intro text */}
        <div
          className="w-full md:w-1/2 flex flex-col justify-center px-10 md:px-16 lg:px-24 py-16 md:py-0 mb-5"
          style={{ backgroundColor: "#EDEFF2" }}
        >
          <h2
            className="
                  self-start mb-6 sm:mb-8 md:mb-10
                  text-[1.6rem] sm:text-[2rem] md:text-[2.4rem] lg:text-[2.8rem] xl:text-[3rem]
                  font-extrabold leading-tight tracking-tight
                "
            style={{
              fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif",
              color: "#1B286B",
            }}
          >
            OUR CLIENTS
          </h2>
          <p
            style={{
              fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif",
              fontWeight: 400,
              fontSize: "clamp(0.85rem, 1.3vw, 1rem)",
              color: "#1B286B",
              lineHeight: 1.8,
            }}
          >
            We are proud to work with a diverse range of organisations that
            share our commitment to meaningful, lasting business transformation.
          </p>
        </div>

        {/* Right */}
        <div className="w-full md:w-1/2 overflow-hidden md:block hidden mb-5">
          <img
            src={`/rups.webp`}
            alt="Our clients"
            className="w-full h-full object-cover"
            style={{ minHeight: "320px" }}
          />
        </div>
      </div>

      {/* Bottom: logo grid */}
      <div
        className="
          px-8 sm:px-12 md:px-20 lg:px-28 xl:px-36
          py-12 sm:py-16
        "
      >
        <div className="grid grid-cols-2 lg:grid-cols-4 md:grid-cols-3 gap-x-10 gap-y-10 sm:gap-x-14 sm:gap-y-12 md:gap-x-16 md:gap-y-14">
          {logos.map((logo) => (
            <div
              key={logo.alt}
              className="flex items-center justify-center p-2"
            >
              <img
                src={logo.src}
                alt={logo.alt}
                className="h-auto max-w-full object-contain [--u:90px] sm:[--u:110px] md:[--u:125px]"
                style={{ width: `calc(var(--u) * ${logo.w})`, filter: "grayscale(100%)", opacity: 0.85 }}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// ─── Main PanelGrid ────────────────────────────────────────────────────────────
const PanelGrid = ({ activeId }: { activeId: string }) => {
  const containerRefs = useRef<(HTMLDivElement | null)[]>([]);
  const canvasRefs = useRef<(HTMLCanvasElement | null)[]>([]);
  const frameRefs = useRef<number[]>([]);
  const imagesRef = useRef<{ [key: string]: Frame[] }>({
    intro: [],
    outro: [],
  });
  const isMobileRef = useRef(false);
  const fallbackImagesRef = useRef<HTMLImageElement[]>([]);
  const cueDismissedRef = useRef(false);
  const lastDrawnRef = useRef<number[]>([]);
  const layoutCacheRef = useRef<{ top: number; height: number }[]>([]);
  const scrollYRef = useRef(0);
  const [showScrollIndicator, setShowScrollIndicator] = useState(true);
  const [scrollIdle, setScrollIdle] = useState(true); // visible from the start
  const lastScrollYRef = useRef(0);
  const idleTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // 1. Preload images
  useEffect(() => {
    const frameUrl = (dir: string, key: string, i: number) =>
      `${dir}/${key}_frame_${i.toString().padStart(4, "0")}.webp`;

    isMobileRef.current = window.matchMedia(MOBILE_QUERY).matches;

    // Tell the loading screen (components/ui/loading-screen.tsx) the first
    // frames are ready. Capped at MAX_LOAD_MS: if we get there first, switch
    // the intro to its static fallback so visitors are never left waiting.
    const markReady = () => {
      document.documentElement.dataset.loaded = "true";
    };
    // The cap counts from navigation start (performance.now()), not from when
    // React hydrated, so it matches what the visitor has actually waited.
    // If the site was opened on another page (e.g. /privacy) and the visitor
    // clicked through to here, the wait only starts now.
    const [nav] = performance.getEntriesByType("navigation");
    const openedHere =
      !nav || new URL(nav.name).pathname === window.location.pathname;
    const waited = openedHere ? performance.now() : 0;
    const readyTimeout = setTimeout(
      () => {
        if (document.documentElement.dataset.loaded) return;
        document.documentElement.dataset.fallback = "true";
        // Static fallback: show the scroll cue only until the first scroll.
        cueDismissedRef.current = window.scrollY > 2;
        setShowScrollIndicator(!cueDismissedRef.current);
        markReady();
      },
      Math.max(0, MAX_LOAD_MS - waited),
    );
    // Start fetching the fallback images right away so they are ready if the
    // worst case happens. The Image objects are kept in a ref on purpose: if
    // they were garbage collected the browser could drop the images from
    // memory, and showing them later would need a new request, which can get
    // stuck behind other stalled requests on a bad connection.
    fallbackImagesRef.current = [...FALLBACK_FRAMES, OUTRO_FALLBACK].map(
      (f) => {
        const img = new Image();
        img.src = f.src;
        return img;
      },
    );
    let introSettled = 0;
    const onIntroFrameSettled = () => {
      if (++introSettled >= READY_FRAMES) markReady();
    };

    // Desktop: request every frame up front (as before).
    if (!isMobileRef.current) {
      Object.entries(SEQUENCES).forEach(([key, config]) => {
        const frames: Frame[] = [];
        for (let i = 1; i <= config.totalFrames; i++) {
          const img = new Image();
          if (key === "intro" && i <= READY_FRAMES) {
            img.onload = img.onerror = onIntroFrameSettled;
          }
          img.src = frameUrl(config.directory, key, i);
          frames[i] = img;
        }
        imagesRef.current[key] = frames;
      });
      return () => clearTimeout(readyTimeout);
    }

    // Mobile: small frame set, loaded in order (intro first) with limited
    // parallelism and kept as decoded bitmaps so drawing never has to decode.
    // Frames are only stored once ready, so the draw loop can fall back to the
    // nearest loaded frame instead of freezing.
    let cancelled = false;
    const queue: { key: string; i: number; url: string }[] = [];
    Object.entries(SEQUENCES).forEach(([key, config]) => {
      imagesRef.current[key] = [];
      for (let i = 1; i <= config.mobile.totalFrames; i++) {
        queue.push({ key, i, url: frameUrl(config.mobile.directory, key, i) });
      }
    });

    const loadNext = async (): Promise<void> => {
      const job = queue.shift();
      if (!job || cancelled) return;
      try {
        const img = new Image();
        img.src = job.url;
        await img.decode();
        const bitmap = await createImageBitmap(img);
        if (cancelled) bitmap.close();
        else imagesRef.current[job.key][job.i] = bitmap;
      } catch {
        // Skip a failed frame; the draw loop falls back to a neighbour.
      }
      if (job.key === "intro" && job.i <= READY_FRAMES) onIntroFrameSettled();
      return loadNext();
    };
    for (let w = 0; w < 6; w++) loadNext();

    const images = imagesRef.current;
    return () => {
      cancelled = true;
      clearTimeout(readyTimeout);
      Object.values(images).forEach((frames) =>
        frames.forEach((f) => f instanceof ImageBitmap && f.close()),
      );
    };
  }, []);

  // 1.5 Cache layout positions
  useEffect(() => {
    const updateLayoutCache = () => {
      // Pull the intro sequence up under the sticky header so the very first
      // scroll already drives the animation (no blank gap to scroll through).
      const introEl = containerRefs.current[0];
      const headerEl = document.querySelector("header");
      if (introEl && headerEl) {
        introEl.style.marginTop = `-${headerEl.offsetHeight}px`;
      }
      layoutCacheRef.current = containerRefs.current.map((el) => {
        if (!el) return { top: 0, height: 0 };
        const rect = el.getBoundingClientRect();
        return { top: rect.top + window.scrollY, height: rect.height };
      });
    };

    // Utilize ResizeObserver to correctly update layout when images load on mobile
    const observer = new ResizeObserver(updateLayoutCache);
    observer.observe(document.body);

    const timer = setTimeout(updateLayoutCache, 50);
    window.addEventListener("resize", updateLayoutCache);

    return () => {
      clearTimeout(timer);
      window.removeEventListener("resize", updateLayoutCache);
      observer.disconnect();
    };
  }, []);

  // 2. Animation & scroll loop
  useEffect(() => {
    let animationFrameId: number;

    const renderCanvas = () => {
      PANELS_DATA.forEach((panel, index) => {
        if (panel.type !== "sequence") return;
        if (document.documentElement.dataset.fallback) return;

        const canvas = canvasRefs.current[index];
        const context = canvas?.getContext("2d");
        const sequence =
          imagesRef.current[panel.sequenceKey as "intro" | "outro"];
        const config = SEQUENCES[panel.sequenceKey as "intro" | "outro"];
        const layoutCache = layoutCacheRef.current[index];

        if (layoutCache && canvas && context && sequence.length > 0) {
          const rectTop = layoutCache.top - scrollYRef.current;
          const scrollableHeight = layoutCache.height - window.innerHeight;
          const progress = Math.max(
            0,
            Math.min(1, -rectTop / scrollableHeight),
          );
          const mobile = isMobileRef.current;
          const totalFrames = mobile
            ? config.mobile.totalFrames
            : config.totalFrames;
          // startFrame is expressed in full-set frames; scale for the lighter set
          const startFrame = Math.max(
            1,
            Math.round((config.startFrame * totalFrames) / config.totalFrames),
          );
          const targetFrameIndex = Math.max(
            startFrame,
            Math.min(totalFrames, Math.ceil(progress * totalFrames)),
          );

          if (frameRefs.current[index] === undefined)
            frameRefs.current[index] = startFrame;
          frameRefs.current[index] +=
            (targetFrameIndex - frameRefs.current[index]) *
            (mobile ? 0.3 : 0.12);

          const currentFrame = Math.round(frameRefs.current[index]);
          let drawIndex = currentFrame;
          let img: Frame | undefined = sequence[drawIndex];

          if (mobile) {
            // Frame not loaded yet: use the nearest one that is, never freeze.
            for (let d = 1; d < totalFrames && !isReady(img); d++) {
              drawIndex = currentFrame - d;
              img = sequence[drawIndex];
              if (!isReady(img)) {
                drawIndex = currentFrame + d;
                img = sequence[drawIndex];
              }
            }
            // Nothing changed since last draw: skip the work.
            if (isReady(img) && lastDrawnRef.current[index] === drawIndex) {
              return;
            }
          }

          if (isReady(img)) {
            if (mobile) lastDrawnRef.current[index] = drawIndex;
            context.clearRect(0, 0, canvas.width, canvas.height);
            const hRatio = canvas.width / img.width;
            const vRatio = canvas.height / img.height;
            const ratio = Math.min(hRatio, vRatio);
            const x = (canvas.width - img.width * ratio) / 2;
            const y = (canvas.height - img.height * ratio) / 2;
            context.drawImage(
              img,
              0,
              0,
              img.width,
              img.height,
              x,
              y,
              img.width * ratio,
              img.height * ratio,
            );
          }
        }
      });
      animationFrameId = requestAnimationFrame(renderCanvas);
    };

    animationFrameId = requestAnimationFrame(renderCanvas);
    return () => cancelAnimationFrame(animationFrameId);
  }, []);

  // 3. Scroll indicator — intro at index 0, outro at index 9
  const updateIndicatorZone = useCallback(() => {
    const introLayout = layoutCacheRef.current[0];
    const outroLayout = layoutCacheRef.current[9];
    let shouldShow = false;
    if (!introLayout) return; // layout not measured yet: keep current state

    // Show anywhere while a sequence is still playing (until its last frame)
    const inSequence = (layout: { top: number; height: number }) => {
      const top = layout.top - scrollYRef.current;
      const scrollable = layout.height - window.innerHeight;
      return top <= window.innerHeight * 0.6 && top > -scrollable;
    };
    if (inSequence(introLayout)) shouldShow = true;
    if (outroLayout && inSequence(outroLayout)) shouldShow = true;
    setShowScrollIndicator(shouldShow);
  }, []);

  const handleScroll = useCallback(() => {
    scrollYRef.current = window.scrollY;

    // Static fallback (no scroll animation): the cue is only needed until the
    // visitor scrolls once, then it stays hidden.
    if (document.documentElement.dataset.fallback) {
      if (window.scrollY > 2) cueDismissedRef.current = true;
      setShowScrollIndicator(!cueDismissedRef.current);
      return;
    }

    updateIndicatorZone();

    // Hide while scrolling, bring the hint back after a 2 second pause.
    // (The initial call on mount isn't a scroll, so the hint stays visible.)
    if (window.scrollY === lastScrollYRef.current) return;
    lastScrollYRef.current = window.scrollY;
    setScrollIdle(false);
    if (idleTimerRef.current) clearTimeout(idleTimerRef.current);
    idleTimerRef.current = setTimeout(() => {
      // re-check the zone: the layout cache may not exist yet on first load
      updateIndicatorZone();
      setScrollIdle(true);
    }, 2000);
  }, [updateIndicatorZone]);

  useEffect(() => {
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (idleTimerRef.current) clearTimeout(idleTimerRef.current);
    };
  }, [handleScroll]);

  return (
    <main className="w-full">
      {PANELS_DATA.map((panel, index) => {
        // ── Who We Are ──────────────────────────────────────────────────────
        if (panel.type === "who-we-are") {
          return (
            <div
              key={index}
              ref={(el) => {
                containerRefs.current[index] = el;
              }}
            >
              <WhoWeArePanel id={panel.id} />
            </div>
          );
        }

        // ── Clients ─────────────────────────────────────────────────────────
        if (panel.type === "clients") {
          return (
            <div
              key={index}
              ref={(el) => {
                containerRefs.current[index] = el;
              }}
            >
              <ClientsPanel id={panel.id} />
            </div>
          );
        }

        // ── Team ────────────────────────────────────────────────────────────
        if (panel.type === "team") {
          return (
            <div
              key={index}
              ref={(el) => {
                containerRefs.current[index] = el;
              }}
            >
              <TeamPanel id={panel.id} />
            </div>
          );
        }

        // ── Contact ─────────────────────────────────────────────────────────
        if (panel.type === "contact") {
          return (
            <div
              key={index}
              ref={(el) => {
                containerRefs.current[index] = el;
              }}
            >
              <ContactPanel id={panel.id} />
            </div>
          );
        }

        // ── Sequence ────────────────────────────────────────────────────────
        if (panel.type === "sequence") {
          // Both versions are always in the HTML; CSS (see loading-screen.tsx)
          // shows the static one instead of the animation once the loading cap
          // is hit, even if this JS has not arrived yet.
          const staticFrames =
            panel.sequenceKey === "intro" ? FALLBACK_FRAMES : [OUTRO_FALLBACK];
          return (
            <div
              key={index}
              id={panel.id}
              ref={(el) => {
                containerRefs.current[index] = el;
              }}
              className="w-full"
            >
              <div className="nfn-seq relative h-[250svh] md:h-[400vh] bg-[#FEFEFE]">
                <div className="sticky top-0 h-svh md:h-screen w-full flex items-center justify-center overflow-hidden">
                  <canvas
                    ref={(el) => {
                      canvasRefs.current[index] = el;
                    }}
                    width={1920}
                    height={1080}
                    className={`w-[90%] lg:w-[80%] h-full object-contain ${
                      panel.sequenceKey === "outro"
                        ? "md:scale-[0.8] scale-[1.2]"
                        : ""
                    }`}
                  />
                </div>
              </div>
              <div className="nfn-static">
                {/* On phones (<500px) the same 5:7 shape as the mobile section images (500x700). */}
                <div className="w-full max-[499px]:aspect-[5/7] bg-[#FEFEFE] flex flex-col items-center justify-center gap-8 py-8">
                  {staticFrames.map((f) => (
                    <img
                      key={f.src}
                      src={f.src}
                      alt={f.alt}
                      className={
                        panel.sequenceKey === "intro"
                          ? "w-[90%] lg:w-[80%] h-auto"
                          : "w-[90%] max-w-[640px] h-auto"
                      }
                    />
                  ))}
                </div>
              </div>
            </div>
          );
        }

        // ── Video ───────────────────────────────────────────────────────────
        if (panel.type === "video") {
          return (
            <div
              key={index}
              id={panel.id}
              ref={(el) => {
                containerRefs.current[index] = el;
              }}
              className="
                relative w-full bg-[#FEFEFE]
                flex flex-col items-center justify-center
                px-8 sm:px-12 md:px-20 lg:px-28 xl:px-36
                pt-14 sm:pt-16 md:pt-20
                pb-12 sm:pb-14 md:pb-16
                aspect-[35/18]
              "
            >
              <h2
                className="
                  self-start mb-6 sm:mb-8 md:mb-10
                  text-[1.6rem] sm:text-[2rem] md:text-[2.4rem] lg:text-[2.8rem] xl:text-[3rem]
                  font-extrabold leading-tight tracking-tight
                "
                style={{
                  fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif",
                  color: "#1B286B",
                }}
              >
                WHY WE STARTED
              </h2>
              <VideoEmbed src={panel.src} poster={panel.poster} />
            </div>
          );
        }

        // ── Image ───────────────────────────────────────────────────────────
        const isMobileVariant = panel.type === "image" && "mobileSrc" in panel;
        const mobileClasses = isMobileVariant
          ? "md:aspect-[35/18]"
          : "aspect-[35/18]";

        return (
          <div
            key={index}
            id={panel.id}
            ref={(el) => {
              containerRefs.current[index] = el;
            }}
            className={`relative w-full bg-gray-200 overflow-hidden ${mobileClasses}`}
          >
            {isMobileVariant && panel.mobileSrc ? (
              <picture>
                <source media="(min-width: 500px)" srcSet={panel.src} />
                <img
                  src={panel.mobileSrc}
                  alt="Panel"
                  className="block w-full h-auto object-cover md:absolute md:inset-0 md:h-full"
                />
              </picture>
            ) : (
              <img
                src={panel.src}
                alt="Panel"
                className="absolute inset-0 w-full h-full object-cover"
              />
            )}
          </div>
        );
      })}

      {showScrollIndicator && (
        <div
          aria-hidden={!scrollIdle}
          className={`fixed bottom-8 left-1/2 -translate-x-1/2 z-40 pointer-events-none text-[#9EA9BA] flex flex-col items-center transition-opacity duration-500 ${scrollIdle ? "opacity-100 animate-bounce" : "opacity-0"}`}
        >
          <span className="text-lg font-medium mb-2">Scroll to explore</span>
          <svg
            width="40"
            height="40"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path d="M7 13l5 5 5-5" />
            <line x1="12" y1="2" x2="12" y2="18" />
          </svg>
        </div>
      )}
    </main>
  );
};

export default PanelGrid;
