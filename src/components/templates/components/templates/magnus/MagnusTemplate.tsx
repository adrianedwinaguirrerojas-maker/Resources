"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import "./magnus.css";

export interface MagnusTemplateProps {
  /** Elemento que hace scroll. Si no lo pasas, se usa la ventana (página normal). */
  scrollRoot?: HTMLElement | null;
  className?: string;
}

export default function MagnusTemplate({ scrollRoot, className }: MagnusTemplateProps) {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    gsap.registerPlugin(ScrollTrigger);
    const scroller: HTMLElement | Window = scrollRoot ?? window;
    ScrollTrigger.defaults({ scroller });
    const cleanups: Array<() => void> = [];
    const on = <E extends Event>(
      target: EventTarget,
      type: string,
      handler: (event: E) => void,
      options?: AddEventListenerOptions,
    ) => {
      target.addEventListener(type, handler as EventListener, options);
      cleanups.push(() => target.removeEventListener(type, handler as EventListener, options));
    };

    const ctx = gsap.context(() => {
      // SCROLL SUAVE (Lenis) sincronizado con GSAP
      const lenis = new Lenis({
        ...(scrollRoot ? { wrapper: scrollRoot, content: scrollRoot.firstElementChild as HTMLElement } : {}),
        duration: 1.2,
        smoothWheel: true,
        syncTouch: true,
      });
      lenis.on("scroll", ScrollTrigger.update);
      const tick = (time: number) => lenis.raf(time * 1000);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
      cleanups.push(() => {
        gsap.ticker.remove(tick);
        lenis.destroy();
      });

      // LOADER
      gsap
        .timeline()
        .to(".loader-progress", { width: "100%", duration: 1.8, ease: "power2.inOut" })
        .to(".loader-logo", { y: -30, opacity: 0, duration: 0.5 })
        .to(".loader", { yPercent: -100, duration: 1, ease: "power4.inOut" })
        .from(".hero-label span", { y: 30, duration: 0.7, ease: "power3.out" })
        .from(".hero-line span", { yPercent: 120, duration: 1.1, stagger: 0.12, ease: "power4.out" }, "-=.4")
        .from(".hero-description", { y: 40, opacity: 0, duration: 1, ease: "power3.out" }, "-=.6");

      // MARQUEE
      gsap.to(".marquee-track", { xPercent: -50, duration: 20, repeat: -1, ease: "none" });

      // ORBES DE FONDO
      gsap.to(".orb.one", { x: 180, y: 120, duration: 8, repeat: -1, yoyo: true, ease: "sine.inOut" });
      gsap.to(".orb.two", { x: -160, y: -130, duration: 10, repeat: -1, yoyo: true, ease: "sine.inOut" });
      gsap.to(".orb.three", { scale: 1.5, opacity: 0.5, duration: 7, repeat: -1, yoyo: true, ease: "sine.inOut" });

      // PARALLAX DEL HERO
      gsap.to(".hero-title", {
        y: 150,
        scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: 1 },
      });
      gsap.to(".hero-description", {
        y: 100,
        scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: 1 },
      });

      // STUDIO
      gsap.from(".statement", {
        y: 120,
        opacity: 0,
        scrollTrigger: { trigger: "#studio", start: "top 75%", end: "top 35%", scrub: 1 },
      });

      // TARJETAS DE PROYECTOS
      gsap.from(".project", {
        y: 120,
        opacity: 0,
        scale: 0.94,
        stagger: 0.15,
        scrollTrigger: { trigger: ".projects", start: "top 80%", end: "top 35%", scrub: 1 },
      });

      // PROYECTOS EN 3D (se inclinan hacia el mouse)
      root.querySelectorAll<HTMLElement>(".project").forEach((card) => {
        on<MouseEvent>(card, "mousemove", (e) => {
          const rect = card.getBoundingClientRect();
          const x = e.clientX - rect.left;
          const y = e.clientY - rect.top;
          gsap.to(card, {
            rotateX: (y / rect.height - 0.5) * -7,
            rotateY: (x / rect.width - 0.5) * 7,
            duration: 0.5,
            ease: "power2.out",
          });
        });
        on(card, "mouseleave", () => gsap.to(card, { rotateX: 0, rotateY: 0, duration: 0.8, ease: "power3.out" }));
      });

      // TEXTO GRANDE QUE SE MUEVE
      gsap.fromTo(
        ".big-text",
        { x: "20%" },
        {
          x: "-30%",
          scrollTrigger: { trigger: ".big-text-section", start: "top bottom", end: "bottom top", scrub: 1 },
        },
      );

      // PROCESO
      gsap.from(".process-item", {
        y: 80,
        opacity: 0,
        stagger: 0.15,
        scrollTrigger: { trigger: ".process", start: "top 80%", end: "top 30%", scrub: 1 },
      });

      // CONTACTO
      gsap.from(".contact-title", {
        y: 120,
        opacity: 0,
        scrollTrigger: { trigger: ".contact", start: "top 75%", end: "top 35%", scrub: 1 },
      });

      // CURSOR (punto + aro que lo sigue)
      const cursor = root.querySelector<HTMLElement>(".cursor");
      const ring = root.querySelector<HTMLElement>(".cursor-ring");
      let mouseX = 0;
      let mouseY = 0;
      let ringX = 0;
      let ringY = 0;
      on<MouseEvent>(window, "mousemove", (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        gsap.to(cursor, { x: mouseX, y: mouseY, duration: 0.1 });
      });
      const followRing = () => {
        ringX += (mouseX - ringX) * 0.12;
        ringY += (mouseY - ringY) * 0.12;
        gsap.set(ring, { x: ringX, y: ringY });
      };
      gsap.ticker.add(followRing);
      cleanups.push(() => gsap.ticker.remove(followRing));

      // BOTONES MAGNÉTICOS
      root.querySelectorAll<HTMLElement>(".contact-button, .circle-button, .menu").forEach((button) => {
        on<MouseEvent>(button, "mousemove", (e) => {
          const rect = button.getBoundingClientRect();
          const x = e.clientX - (rect.left + rect.width / 2);
          const y = e.clientY - (rect.top + rect.height / 2);
          gsap.to(button, { x: x * 0.2, y: y * 0.2, duration: 0.4, ease: "power3.out" });
        });
        on(button, "mouseleave", () => gsap.to(button, { x: 0, y: 0, duration: 0.7, ease: "elastic.out(1,.4)" }));
      });

      // MENÚ (gira al hacer clic)
      const menu = root.querySelector<HTMLElement>(".menu");
      if (menu) on(menu, "click", () => gsap.to(menu, { rotation: "+=90", duration: 0.6, ease: "power3.out" }));

      // LOS ENLACES INTERNOS USAN EL SCROLL SUAVE DE LENIS
      on<MouseEvent>(root, "click", (event) => {
        const id = (event.target as Element).closest<HTMLAnchorElement>('a[href^="#"]')?.getAttribute("href");
        if (!id) return;
        event.preventDefault();
        if (id === "#") lenis.scrollTo(0);
        else {
          const target = root.querySelector<HTMLElement>(id);
          if (target) lenis.scrollTo(target);
        }
      });

      // RECALCULA LOS SCROLLTRIGGERS CUANDO TERMINA DE CARGAR
      ScrollTrigger.refresh();
    }, root);

    return () => {
      cleanups.forEach((fn) => fn());
      ctx.revert();
      ScrollTrigger.defaults({ scroller: window });
    };
  }, [scrollRoot]);

  return (
    <div ref={rootRef} className={`tpl-magnus${className ? ` ${className}` : ""}`}>
      {/* =================================
     LOADER
================================= */}
      <div className="loader">
        <div className="loader-inner">
          <div className="loader-logo">MAGNUS</div>
          <div className="loader-line">
            <div className="loader-progress"></div>
          </div>
        </div>
      </div>
      {/* =================================
     GRAIN
================================= */}
      <div className="grain"></div>
      {/* =================================
     CURSOR
================================= */}
      <div className="cursor"></div>
      <div className="cursor-ring"></div>
      {/* =================================
     BACKGROUND
================================= */}
      <div className="background">
        <div className="grid"></div>
        <div className="orb one"></div>
        <div className="orb two"></div>
        <div className="orb three"></div>
      </div>
      {/* =================================
     NAVIGATION
================================= */}
      <nav>
        <div className="logo">MAGNUS</div>
        <ul className="nav-links">
          <li>
            <a href="#studio">STUDIO</a>
          </li>
          <li>
            <a href="#work">WORK</a>
          </li>
          <li>
            <a href="#process">PROCESS</a>
          </li>
          <li>
            <a href="#contact">CONTACT</a>
          </li>
        </ul>
        <div className="menu">+</div>
      </nav>
      {/* =================================
     HERO
================================= */}
      <main className="hero">
        <div className="hero-label">
          <span>Independent creative studio — 2026</span>
        </div>
        <h1 className="hero-title">
          <div className="hero-line">
            <span>WE CREATE</span>
          </div>
          <div className="hero-line">
            <span className="italic">meaning.</span>
          </div>
        </h1>
        <p className="hero-description">
          We build identities, digital experiences and visual worlds for ideas that deserve to be remembered.
        </p>
        <div className="scroll-indicator">
          <div className="scroll-line"></div>
          SCROLL TO EXPLORE
        </div>
      </main>
      {/* =================================
     MARQUEE
================================= */}
      <div className="marquee">
        <div className="marquee-track">
          <span>
            DESIGN
            <div className="dot"></div>
            MOTION
            <div className="dot"></div>
            IDENTITY
            <div className="dot"></div>
            DIGITAL
            <div className="dot"></div>
            ART DIRECTION
            <div className="dot"></div>
          </span>
          <span>
            DESIGN
            <div className="dot"></div>
            MOTION
            <div className="dot"></div>
            IDENTITY
            <div className="dot"></div>
            DIGITAL
            <div className="dot"></div>
            ART DIRECTION
            <div className="dot"></div>
          </span>
        </div>
      </div>
      {/* =================================
     STUDIO
================================= */}
      <section id="studio">
        <div className="section-number">01 — STUDIO</div>
        <h2 className="statement">
          We don't simply make design.{" "}
          <span className="muted">We create meaning,</span>
          {" "}movement and experiences that remain.
        </h2>
      </section>
      {/* =================================
     WORK
================================= */}
      <section id="work">
        <div className="section-number">02 — SELECTED WORK</div>
        <div className="projects">
          <article className="project">
            <div className="project-bg one"></div>
            <div className="project-overlay"></div>
            <div className="project-number">01</div>
            <div className="project-info">
              <div>
                <div className="project-type">Brand Identity</div>
                <div className="project-name">ECLIPSE</div>
              </div>
              <div className="project-arrow">↗</div>
            </div>
          </article>
          <article className="project">
            <div className="project-bg two"></div>
            <div className="project-overlay"></div>
            <div className="project-number">02</div>
            <div className="project-info">
              <div>
                <div className="project-type">Digital Experience</div>
                <div className="project-name">NOIR</div>
              </div>
              <div className="project-arrow">↗</div>
            </div>
          </article>
          <article className="project">
            <div className="project-bg three"></div>
            <div className="project-overlay"></div>
            <div className="project-number">03</div>
            <div className="project-info">
              <div>
                <div className="project-type">Art Direction</div>
                <div className="project-name">AETHER</div>
              </div>
              <div className="project-arrow">↗</div>
            </div>
          </article>
          <article className="project">
            <div className="project-bg four"></div>
            <div className="project-overlay"></div>
            <div className="project-number">04</div>
            <div className="project-info">
              <div>
                <div className="project-type">Creative Direction</div>
                <div className="project-name">MONUMENT</div>
              </div>
              <div className="project-arrow">↗</div>
            </div>
          </article>
        </div>
      </section>
      {/* =================================
     BIG MOTION TYPOGRAPHY
================================= */}
      <section className="big-text-section">
        <div className="big-text">
          <span className="weee">WE MAKE</span>
          {" "}
          <span>IDEAS</span>
        </div>
      </section>
      {/* =================================
     PROCESS
================================= */}
      <section id="process">
        <div className="section-number">03 — PROCESS</div>
        <h2 className="statement">
          From the first thought to the final{" "}
          <span className="muted">detail.</span>
        </h2>
        <div className="process">
          <div className="process-item">
            <div className="process-number">01</div>
            <div className="process-title">Discover</div>
            <div className="process-description">
              We understand the idea, the audience and the world surrounding the project.
            </div>
          </div>
          <div className="process-item">
            <div className="process-number">02</div>
            <div className="process-title">Create</div>
            <div className="process-description">
              We transform concepts into visual systems, motion and experiences.
            </div>
          </div>
          <div className="process-item">
            <div className="process-number">03</div>
            <div className="process-title">Refine</div>
            <div className="process-description">
              Every detail is refined until the final experience feels intentional.
            </div>
          </div>
          <div className="process-item">
            <div className="process-number">04</div>
            <div className="process-title">Launch</div>
            <div className="process-description">
              The idea leaves the studio and becomes something people can experience.
            </div>
          </div>
        </div>
      </section>
      {/* =================================
     CONTACT
================================= */}
      <section className="contact" id="contact">
        <div className="section-number">04 — CONTACT</div>
        <h2 className="contact-title">
          LET'S MAKE{" "}
          <span>something.</span>
        </h2>
        <a href="mailto:hello@magnus.com" className="contact-button">START A PROJECT</a>
      </section>
      {/* =================================
     FOOTER
================================= */}
      <footer>
        <div>© 2026 MAGNUS</div>
        <div>CREATIVE STUDIO</div>
      </footer>
      {/* =================================
     LIBRARIES
================================= */}
    </div>
  );
}
