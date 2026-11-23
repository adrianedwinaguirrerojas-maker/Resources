"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import "./studio.css";

export interface StudioTemplateProps {
  /** Elemento que hace scroll. Si no lo pasas, se usa la ventana (página normal). */
  scrollRoot?: HTMLElement | null;
  className?: string;
}

export default function StudioTemplate({ scrollRoot, className }: StudioTemplateProps) {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const scroller: HTMLElement | Window = scrollRoot ?? window;
    void scroller;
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
      const loader = root.querySelector<HTMLElement>(".loader");
      const loaderNumber = root.querySelector<HTMLElement>(".loader-number");
      const progress = root.querySelector<HTMLElement>(".loader-progress");
      const cursor = root.querySelector<HTMLElement>(".cursor");
      if (!loader || !loaderNumber || !progress || !cursor) return;

      // CONTADOR 0 → 100
      const counter = { value: 0 };
      const tl = gsap.timeline();

      tl.to(counter, {
        value: 100,
        duration: 3,
        ease: "power2.inOut",
        onUpdate: () => {
          loaderNumber.textContent = String(Math.floor(counter.value));
        },
      });
      cleanups.push(() => (loaderNumber.textContent = "0"));

      // BARRA DE PROGRESO
      tl.to(progress, { width: "100%", duration: 3, ease: "power2.inOut" }, 0);

      // CÍRCULOS DEL LOADER
      tl.to(".loader-circle", { rotation: 360, scale: 1.05, duration: 4, ease: "none", stagger: 0.15 }, 0);

      // NÚMERO FINAL
      tl.to(".loader-number", { scale: 1.08, duration: 0.5, ease: "power2.out" }, "-=.5");

      // DESAPARECE EL CONTENIDO DEL LOADER
      tl.to(".loader-content", { y: -80, opacity: 0, duration: 0.7, ease: "power3.in" });

      // LOS CÍRCULOS SE EXPANDEN
      tl.to(".loader-circle", { scale: 2, opacity: 0, duration: 1, stagger: 0.05, ease: "power3.in" }, "-=.5");

      // SALE EL LOADER
      tl.to(loader, { clipPath: "inset(0 0 100% 0)", duration: 1.2, ease: "power4.inOut" }, "-=.4");

      // NAVBAR, TEXTOS, BOTÓN Y CÍRCULO PRINCIPAL
      tl.to("nav", { opacity: 1, duration: 0.8, ease: "power3.out" }, "-=.5");
      tl.to(".small", { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" }, "-=.5");
      tl.from("h1 span", { yPercent: 120, opacity: 0, duration: 1.2, stagger: 0.12, ease: "power4.out" }, "-=.4");
      tl.to(".description", { opacity: 1, y: 0, duration: 0.9, ease: "power3.out" }, "-=.7");
      tl.to(".button", { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" }, "-=.5");
      tl.to(".circle", { opacity: 1, rotation: 180, scale: 1, duration: 1.5, ease: "power3.out" }, "-=1");

      // ORBES Y CÍRCULO GIRANDO
      gsap.to(".orb1", { x: 150, y: 100, duration: 8, repeat: -1, yoyo: true, ease: "sine.inOut" });
      gsap.to(".orb2", { x: -150, y: -100, duration: 9, repeat: -1, yoyo: true, ease: "sine.inOut" });
      gsap.to(".circle", { rotation: 360, duration: 25, repeat: -1, ease: "none" });

      // CURSOR
      on<MouseEvent>(window, "mousemove", (e) => {
        gsap.to(cursor, { x: e.clientX, y: e.clientY, duration: 0.35, ease: "power3.out" });
      });

      // CURSOR GRANDE AL PASAR POR BOTONES Y MENÚ
      root.querySelectorAll<HTMLElement>(".button, .menu li").forEach((element) => {
        on(element, "mouseenter", () => gsap.to(cursor, { scale: 3, duration: 0.3, ease: "power2.out" }));
        on(element, "mouseleave", () => gsap.to(cursor, { scale: 1, duration: 0.3, ease: "power2.out" }));
      });

      // PARALLAX DEL FONDO CON EL MOUSE
      on<MouseEvent>(window, "mousemove", (e) => {
        const x = (e.clientX / window.innerWidth - 0.5) * 30;
        const y = (e.clientY / window.innerHeight - 0.5) * 30;
        gsap.to(".grid", { x: x * 0.15, y: y * 0.15, duration: 1.5, ease: "power3.out" });
        gsap.to(".orb1", { x, y, duration: 2, ease: "power3.out" });
        gsap.to(".orb2", { x: -x, y: -y, duration: 2, ease: "power3.out" });
      });

      // Enlaces internos (#seccion): scroll suave dentro del contenedor
      on<MouseEvent>(root, "click", (event) => {
        const link = (event.target as Element).closest<HTMLAnchorElement>('a[href^="#"]');
        const id = link?.getAttribute("href");
        if (!link || !id) return;
        event.preventDefault();
        const behavior: ScrollBehavior = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";
        if (id === "#") {
          scroller.scrollTo({ top: 0, behavior });
          return;
        }
        root.querySelector(id)?.scrollIntoView({ behavior, block: "start" });
      });
    }, root);

    return () => {
      cleanups.forEach((fn) => fn());
      ctx.revert();

    };
  }, [scrollRoot]);

  return (
    <div ref={rootRef} className={`tpl-studio${className ? ` ${className}` : ""}`}>
      {/* ==================================================
         LOADER
    ================================================== */}
      <div className="loader">
        {/* CIRCULOS */}
        <div className="loader-circle"></div>
        <div className="loader-circle"></div>
        <div className="loader-circle"></div>
        {/* CONTENIDO */}
        <div className="loader-content">
          <div className="loader-top">
            <span>STUDIO.</span>
            <span>LOADING EXPERIENCE</span>
          </div>
          {/* PORCENTAJE */}
          <div className="loader-number">0</div>
          {/* LINEA */}
          <div className="loader-line">
            <div className="loader-progress"></div>
          </div>
          <div className="loader-bottom">
            <span>CREATIVE DIGITAL STUDIO</span>
            <span>2026</span>
          </div>
        </div>
      </div>
      {/* ==================================================
         BACKGROUND
    ================================================== */}
      <div className="background">
        <div className="grid"></div>
        <div className="orb orb1"></div>
        <div className="orb orb2"></div>
      </div>
      {/* ==================================================
         CURSOR
    ================================================== */}
      <div className="cursor"></div>
      {/* ==================================================
         NAVBAR
    ================================================== */}
      <nav>
        <div className="logo">STUDIO.</div>
        <ul className="menu">
          <li>HOME</li>
          <li>WORK</li>
          <li>ABOUT</li>
          <li>CONTACT</li>
        </ul>
      </nav>
      {/* ==================================================
         HERO
    ================================================== */}
      <main>
        <section className="hero">
          <div className="small">CREATIVE DIGITAL STUDIO</div>
          <h1>
            <span>CREATE</span>
            <br />
            <span>THE</span>
            {" "}
            <span>FUTURE.</span>
          </h1>
          <p className="description">
            Diseñamos experiencias digitales modernas, interactivas y memorables combinando diseño, tecnología y movimiento.
          </p>
          <a href="#" className="button">EXPLORE WORK →</a>
        </section>
        {/* CIRCULO */}
        <div className="circle"></div>
      </main>
      {/* ==================================================
         GSAP
    ================================================== */}
    </div>
  );
}
