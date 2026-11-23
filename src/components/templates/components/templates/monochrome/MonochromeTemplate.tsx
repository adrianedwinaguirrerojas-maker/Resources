"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import "./monochrome.css";

export interface MonochromeTemplateProps {
  /** Elemento que hace scroll. Si no lo pasas, se usa la ventana (página normal). */
  scrollRoot?: HTMLElement | null;
  className?: string;
}

export default function MonochromeTemplate({ scrollRoot, className }: MonochromeTemplateProps) {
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
      const cursor = root.querySelector<HTMLElement>(".cursor");
      const title = root.querySelector<HTMLElement>("#title");
      const hero = root.querySelector<HTMLElement>(".hero");
      const circle = root.querySelector<HTMLElement>(".circle");
      if (!cursor || !title || !hero || !circle) return;

      // CURSOR
      on<MouseEvent>(window, "mousemove", (e) => {
        gsap.to(cursor, { x: e.clientX, y: e.clientY, duration: 0.35, ease: "power3.out" });
      });

      // INTRO
      const tl = gsap.timeline();
      tl.to(".circle", { scale: 1, duration: 1.4, ease: "expo.inOut" })
        .to(".circle", { scale: 0, duration: 1.2, ease: "expo.inOut" })
        .to(".small", { opacity: 1, y: -10, duration: 0.8, ease: "power3.out" })
        .from("#title", { y: 120, opacity: 0, duration: 1.2, ease: "power4.out" }, "-=.5")
        .to(".description", { opacity: 1, y: -10, duration: 0.8, ease: "power3.out" }, "-=.5")
        .to(".line", { width: "120px", duration: 1, ease: "power3.inOut" }, "-=.4");

      // HOVER DEL TÍTULO
      on(title, "mouseenter", () => {
        hero.classList.add("invert");
        gsap.to(circle, { scale: 1, duration: 0.8, ease: "power3.out" });
        gsap.to(title, { scale: 1.08, duration: 0.5, ease: "power3.out" });
      });
      on(title, "mouseleave", () => {
        hero.classList.remove("invert");
        gsap.to(circle, { scale: 0, duration: 0.8, ease: "power3.inOut" });
        gsap.to(title, { scale: 1, duration: 0.5, ease: "power3.out" });
      });
      cleanups.push(() => hero.classList.remove("invert"));

      // MOVIMIENTO DEL TÍTULO CON EL MOUSE
      on<MouseEvent>(window, "mousemove", (e) => {
        const x = (e.clientX / window.innerWidth - 0.5) * 20;
        const y = (e.clientY / window.innerHeight - 0.5) * 20;
        gsap.to(title, { x, y, duration: 1, ease: "power3.out" });
      });
    }, root);

    return () => {
      cleanups.forEach((fn) => fn());
      ctx.revert();

    };
  }, [scrollRoot]);

  return (
    <div ref={rootRef} className={`tpl-monochrome${className ? ` ${className}` : ""}`}>
      <div className="cursor"></div>
      <main className="hero">
        <div className="circle"></div>
        <div className="content">
          <div className="small">Digital Experience</div>
          <h1 id="title">VOID</h1>
          <div className="description">Black / White / Motion</div>
        </div>
        <div className="line"></div>
      </main>
    </div>
  );
}
