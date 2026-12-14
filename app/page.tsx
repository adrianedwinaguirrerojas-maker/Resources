"use client";

import { useEffect, useRef, useState, type RefObject } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Link from "next/link";
import { Montserrat } from "next/font/google";
import { FaGithub } from "react-icons/fa";

import "./aurora.css";

import SmoothScroll, { getLenis } from "./components/SmoothScroll";
import { LogoMark } from "./components/Logo";

/* =====================================================
   FONT
===================================================== */
const font = Montserrat({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

/* =====================================================
   CONTENT  (edit everything here)
===================================================== */
const GITHUB_URL = "https://github.com/adrianedwinaguirrerojas-maker/Resources"; // <- your repository link
const COMPONENTS_URL = "/pagina-13";

type Theme = "navy" | "light";

// Part 2: plain list, NOT links (it only tells the visitor what exists)
const CATALOG = [
  { name: "Upload", desc: "Share your own resources" },
  { name: "Backgrounds", desc: "Ready-to-use backdrops" },
  { name: "Icons", desc: "Clean, consistent icon sets" },
  { name: "File Icons", desc: "Every file type covered" },
  { name: "Social Media Icons", desc: "All the major networks" },
  { name: "Brands", desc: "Logos of well-known brands" },
  { name: "Flags", desc: "Countries and regions" },
  { name: "World", desc: "Maps and geography" },
  { name: "Components", desc: "UI pieces ready to copy" },
  {
    name: "Web Templates",
    desc: "Complete pages to start from",
  },
  { name: "Image Filters", desc: "Shader-based visual effects" },
];

const MARQUEE = [
  "ICONS",
  "FLAGS",
  "MAPS",
  "BACKGROUNDS",
  "COMPONENTS",
  "FILTERS",
  "PAGES",
];

/* =====================================================
   HOOKS
===================================================== */

function useTheme() {
  const [theme, setTheme] = useState<Theme>("navy");

  useEffect(() => {
    if (theme === "light")
      document.documentElement.setAttribute("data-theme", "light");
    else document.documentElement.removeAttribute("data-theme");
  }, [theme]);

  useEffect(() => {
    document.body.classList.add("home-active");
    return () => {
      document.body.classList.remove("home-active");
      document.documentElement.removeAttribute("data-theme");
    };
  }, []);

  return [theme, setTheme] as const;
}

/** Loader: first visit per session only. Returns `ready`. */
function useLoader(percentRef: RefObject<HTMLSpanElement | null>) {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (sessionStorage.getItem("rs-loaded")) {
      gsap.set(".loader", { display: "none" });
      getLenis()?.start();
      setReady(true);
      return;
    }

    const counter = { value: 0 };
    const tl = gsap.timeline({
      onComplete: () => {
        sessionStorage.setItem("rs-loaded", "1");
        getLenis()?.start();
      },
    });

    tl.to(counter, {
      value: 100,
      duration: 1.6,
      ease: "power2.inOut",
      onUpdate: () => {
        if (percentRef.current)
          percentRef.current.textContent = Math.round(counter.value) + "%";
      },
    })
      .to(
        ".loader-bar i",
        { scaleX: 1, duration: 1.6, ease: "power2.inOut" },
        "<",
      )
      .to(".loader-content", { opacity: 0, y: -14, duration: 0.45 })
      .to(".loader", { yPercent: -100, duration: 0.9, ease: "power4.inOut" })
      .call(() => setReady(true), undefined, "<0.25");

    return () => {
      tl.kill();
    };
  }, [percentRef]);

  return ready;
}

/** Initial states + scroll animations */
function useScrollAnimations(rootRef: RefObject<HTMLElement | null>) {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      gsap.set(".hero-line > span", { yPercent: 110 });
      gsap.set(".hero-fade", { opacity: 0, y: 28 });
      gsap.set(".nav", { opacity: 0 });
      gsap.set(".glow-top", { opacity: 0, yPercent: -20 });
      gsap.set(".glow-bottom", { opacity: 0, yPercent: 20 });
      gsap.set(".reveal", { opacity: 0, y: 40 });

      // hero content fades while scrolling, glows drift
      gsap.to(".hero-inner", {
        yPercent: -8,
        opacity: 0,
        ease: "none",
        scrollTrigger: {
          trigger: ".hero",
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });

      // marquee speed follows scroll velocity
      const marquee = gsap.to(".marquee-track", {
        xPercent: -50,
        repeat: -1,
        duration: 30,
        ease: "none",
      });
      const tick = () => {
        const v = Math.abs(getLenis()?.velocity ?? 0);
        marquee.timeScale(1 + Math.min(v, 40) * 0.2);
      };
      gsap.ticker.add(tick);

      // generic reveal
      ScrollTrigger.batch(".reveal", {
        start: "top 88%",
        once: true,
        onEnter: (els) =>
          gsap.to(els, {
            opacity: 1,
            y: 0,
            duration: 1,
            ease: "power3.out",
            stagger: 0.08,
          }),
      });

      // catalog rows: line draws in
      gsap.utils.toArray<HTMLElement>(".catalog li").forEach((li) => {
        gsap.fromTo(
          li.querySelector(".row-line"),
          { scaleX: 0 },
          {
            scaleX: 1,
            ease: "power3.out",
            duration: 1.2,
            scrollTrigger: { trigger: li, start: "top 90%", once: true },
          },
        );
      });

      // contribute: words light up
      gsap.fromTo(
        ".contribute .word",
        { opacity: 0.15 },
        {
          opacity: 1,
          ease: "none",
          stagger: 0.15,
          scrollTrigger: {
            trigger: ".contribute",
            start: "top 65%",
            end: "center 45%",
            scrub: true,
          },
        },
      );

      return () => gsap.ticker.remove(tick);
    }, rootRef);

    return () => ctx.revert();
  }, [rootRef]);
}

/** Hero intro once the loader is done */
function useIntro(ready: boolean, rootRef: RefObject<HTMLElement | null>) {
  useEffect(() => {
    if (!ready) return;
    const ctx = gsap.context(() => {
      gsap
        .timeline()
        .to(".glow-top, .glow-bottom", {
          opacity: 1,
          yPercent: 0,
          duration: 1.8,
          ease: "power3.out",
          stagger: 0.15,
        })
        .to(
          ".hero-line > span",
          { yPercent: 0, duration: 1.4, ease: "power4.out", stagger: 0.12 },
          "<0.2",
        )
        .to(
          ".hero-fade",
          { opacity: 1, y: 0, duration: 1, ease: "power3.out", stagger: 0.1 },
          "-=0.9",
        )
        .to(".nav", { opacity: 1, duration: 0.9 }, "<");
    }, rootRef);
    return () => ctx.revert();
  }, [ready, rootRef]);
}

/** Navbar hide on scroll down / solid background, magnetic buttons */
function useNavAndMagnetic() {
  useEffect(() => {
    const nav = document.querySelector<HTMLElement>(".nav");
    let last = 0;
    const onScroll = () => {
      const y = window.scrollY;
      nav?.classList.toggle("nav-solid", y > 80);
      if (y > last + 4 && y > 200) nav?.classList.add("nav-hidden");
      else if (y < last - 4) nav?.classList.remove("nav-hidden");
      last = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    const cleanups: Array<() => void> = [];
    document.querySelectorAll<HTMLElement>(".magnetic").forEach((el) => {
      const mx = gsap.quickTo(el, "x", { duration: 0.6, ease: "power3" });
      const my = gsap.quickTo(el, "y", { duration: 0.6, ease: "power3" });
      const move = (e: MouseEvent) => {
        const r = el.getBoundingClientRect();
        mx((e.clientX - r.left - r.width / 2) * 0.25);
        my((e.clientY - r.top - r.height / 2) * 0.25);
      };
      const leave = () => {
        mx(0);
        my(0);
      };
      el.addEventListener("mousemove", move);
      el.addEventListener("mouseleave", leave);
      cleanups.push(() => {
        el.removeEventListener("mousemove", move);
        el.removeEventListener("mouseleave", leave);
      });
    });

    return () => {
      window.removeEventListener("scroll", onScroll);
      cleanups.forEach((fn) => fn());
    };
  }, []);
}

/* =====================================================
   UI BLOCKS
===================================================== */

function scrollToSection(id: string) {
  const el = document.getElementById(id);
  if (el) getLenis()?.scrollTo(el, { duration: 1.6 });
}

function Loader({
  percentRef,
}: {
  percentRef: RefObject<HTMLSpanElement | null>;
}) {
  return (
    <div className="loader">
      <div className="loader-content">
        <LogoMark size={56} className="loader-mark" />
        <span className="loader-brand">RESOURCES</span>
        <div className="loader-bar">
          <i />
        </div>
        <span className="loader-percent" ref={percentRef}>
          0%
        </span>
      </div>
    </div>
  );
}

function Nav({
  theme,
  onTheme,
}: {
  theme: Theme;
  onTheme: (t: Theme) => void;
}) {
  return (
    <header className="nav">
      <Link href="/" className="nav-brand" aria-label="Resources — home">
        <LogoMark size={30} className="nav-mark" />
        <span className="nav-name">Resources</span>
      </Link>

      <nav className="nav-links" aria-label="Main">
        <button onClick={() => scrollToSection("catalog")}>Collection</button>
        <button onClick={() => scrollToSection("contribute")}>
          Contribute
        </button>
        <Link href={COMPONENTS_URL}>Components</Link>
      </nav>

      <div className="nav-right">
        <div className="theme-toggle" role="group" aria-label="Theme">
          <button
            className={theme === "navy" ? "on" : ""}
            onClick={() => onTheme("navy")}
          >
            Navy
          </button>

          <button
            className={theme === "light" ? "on" : ""}
            onClick={() => onTheme("light")}
          >
            Light
          </button>
        </div>

        <a
          href={GITHUB_URL}
          className="pill pill-solid github-link"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Visit GitHub repository"
        >
          <FaGithub size={18} />
          <span>GitHub</span>
        </a>
      </div>
    </header>
  );
}

/* ---------- PART 1: hero → sends visitor to the components page ---------- */
function Hero() {
  return (
    <section className="hero">
      <div className="glow glow-bottom" aria-hidden="true" />

      <div className="hero-inner">
        <LogoMark size={60} className="hero-mark hero-fade" />
        <div className="badge hero-fade">
          <b>Free</b>
          <span>Open source library</span>
        </div>

        <h1 className="hero-title">
          <span className="hero-line">
            <span>Everything you build</span>
          </span>
          <span className="hero-line">
            <span>with, in one place</span>
          </span>
        </h1>

        <p className="hero-sub hero-fade">
          Icons, flags, maps, backgrounds, components and more. Copy what you
          need and stop starting every interface from scratch.
        </p>

        <div className="hero-actions hero-fade">
          <Link
            href={COMPONENTS_URL}
            className="pill pill-solid pill-lg magnetic"
          >
            View components
          </Link>
          <button
            className="pill pill-ghost pill-lg magnetic"
            onClick={() => scrollToSection("catalog")}
          >
            See what&apos;s inside
          </button>
        </div>
      </div>
    </section>
  );
}

function MarqueeBand() {
  const items = [...MARQUEE, ...MARQUEE, ...MARQUEE, ...MARQUEE];
  return (
    <section className="marquee" aria-hidden="true">
      <div className="marquee-track">
        {items.map((m, i) => (
          <span key={i}>{m}</span>
        ))}
      </div>
    </section>
  );
}

/* ---------- PART 2: everything we have (informative list, no links) ---------- */
function Catalog() {
  return (
    <section className="catalog-sec" id="catalog">
      <div className="catalog-head">
        <span className="eyebrow reveal">What&apos;s inside</span>
        <h2 className="reveal">
          Everything we have,
          <br />
          so far.
        </h2>
        <p className="reveal">
          {CATALOG.length} categories and growing. Open the library to explore
          each one.
        </p>
        <Link href={COMPONENTS_URL} className="pill pill-solid reveal">
          Open the library
        </Link>
      </div>

      <ol className="catalog">
        {CATALOG.map((c, i) => (
          <li key={c.name} className="reveal">
            <span className="row-n">{String(i + 1).padStart(2, "0")}</span>
            <span className="row-name">{c.name}</span>
            <span className="row-desc">{c.desc}</span>
            <i className="row-line" />
          </li>
        ))}
      </ol>
    </section>
  );
}

/* ---------- PART 3: contribute ---------- */
function Contribute() {
  const text = "Built in the open. Made better by everyone.";
  return (
    <section className="contribute" id="contribute">
      <span className="eyebrow reveal">Contribute</span>
      <h2>
        {text.split(" ").map((w, i) => (
          <span className="word" key={i}>
            {w}{" "}
          </span>
        ))}
      </h2>
      <p className="reveal">
        Found a bug, want to add an icon set or share a component? The whole
        project is open source. Fork it, improve it and send it back.
      </p>
      <a
        className="pill pill-solid pill-lg magnetic reveal github-link"
        href={GITHUB_URL}
        target="_blank"
        rel="noopener noreferrer"
      >
        <FaGithub size={20} />
        Get the source code
      </a>
    </section>
  );
}

function Footer() {
  return (
    <footer className="foot">
      <div className="foot-word" aria-hidden="true">
        RESOURCES
      </div>
      <div className="foot-bar">
        <span>Resources / 2026</span>
        <span>All rights reserved</span>
      </div>
    </footer>
  );
}

/* =====================================================
   PAGE
===================================================== */
export default function Home() {
  const rootRef = useRef<HTMLElement>(null);
  const percentRef = useRef<HTMLSpanElement>(null);

  const [theme, setTheme] = useTheme();
  const ready = useLoader(percentRef);
  useScrollAnimations(rootRef);
  useIntro(ready, rootRef);
  useNavAndMagnetic();

  return (
    <div className={`${font.variable} app`}>
      <SmoothScroll />
      <div className="grain" aria-hidden="true" />

      <Loader percentRef={percentRef} />

      <main className="home" ref={rootRef}>
        {/* Top arc is fixed to the viewport, so it stays while scrolling */}
        <div className="glow glow-top" aria-hidden="true" />

        <Nav theme={theme} onTheme={setTheme} />
        <Hero />
        <MarqueeBand />
        <Catalog />
        <Contribute />
        <Footer />
      </main>
    </div>
  );
}
