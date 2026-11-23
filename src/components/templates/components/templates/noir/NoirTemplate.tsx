"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./noir.css";

export interface NoirTemplateProps {
  /** Elemento que hace scroll. Si no lo pasas, se usa la ventana (página normal). */
  scrollRoot?: HTMLElement | null;
  className?: string;
}

export default function NoirTemplate({ scrollRoot, className }: NoirTemplateProps) {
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
      // CURSOR
      const cursor = root.querySelector<HTMLElement>(".cursor");
      if (cursor) {
        on<MouseEvent>(window, "mousemove", (e) => {
          gsap.to(cursor, { x: e.clientX, y: e.clientY, duration: 0.15, ease: "power2.out" });
        });
      }

      // NAVBAR
      gsap.from(".navbar", { y: -100, opacity: 0, duration: 1, ease: "power4.out" });

      // HERO
      gsap
        .timeline()
        .from(".hero-small", { y: 30, opacity: 0, duration: 0.7 })
        .from(".hero h1", { y: 100, opacity: 0, duration: 1, ease: "power4.out" }, "-=.3")
        .from(".hero-description", { y: 30, opacity: 0, duration: 0.7 }, "-=.5")
        .from(".hero-actions", { y: 30, opacity: 0, duration: 0.7 }, "-=.4")
        .from(".hero-background", { scale: 0.4, opacity: 0, duration: 1.5, ease: "power3.out" }, "-=1");

      // FONDO DEL HERO GIRANDO
      gsap.to(".hero-background", { rotation: 360, duration: 35, repeat: -1, ease: "none" });

      // INTRO
      gsap.from(".intro-content h2", {
        scrollTrigger: { trigger: ".intro", start: "top 70%" },
        y: 100, opacity: 0, duration: 1.2, ease: "power4.out",
      });
      gsap.from(".intro-content p", {
        scrollTrigger: { trigger: ".intro", start: "top 60%" },
        y: 50, opacity: 0, duration: 1, delay: 0.3,
      });

      // SERVICIOS
      gsap.from(".service", {
        scrollTrigger: { trigger: ".services-list", start: "top 75%" },
        y: 70, opacity: 0, duration: 0.8, stagger: 0.15, ease: "power3.out",
      });

      // PROYECTOS
      gsap.from(".projects-title", {
        scrollTrigger: { trigger: ".projects", start: "top 75%" },
        y: 80, opacity: 0, duration: 1, ease: "power4.out",
      });
      gsap.from(".project", {
        scrollTrigger: { trigger: ".project-grid", start: "top 75%" },
        y: 100, opacity: 0, duration: 1, stagger: 0.2, ease: "power4.out",
      });

      // NÚMEROS (contadores)
      root.querySelectorAll<HTMLElement>(".counter").forEach((counter) => {
        const target = Number(counter.dataset.target);
        gsap.to(counter, {
          scrollTrigger: { trigger: counter, start: "top 85%" },
          innerText: target,
          duration: 2,
          snap: { innerText: 1 },
          ease: "power2.out",
        });
      });

      // CONTACTO
      gsap.from(".contact-content h2", {
        scrollTrigger: { trigger: ".contact", start: "top 70%" },
        y: 100, opacity: 0, duration: 1.2, ease: "power4.out",
      });
      gsap.from(".contact-button", {
        scrollTrigger: { trigger: ".contact", start: "top 60%" },
        y: 40, opacity: 0, duration: 0.8, delay: 0.4,
      });

      // HOVER EN PROYECTOS
      root.querySelectorAll<HTMLElement>(".project").forEach((project) => {
        const image = project.querySelector<HTMLElement>(".project-image");
        on(project, "mouseenter", () => gsap.to(image, { scale: 1.03, duration: 0.6, ease: "power3.out" }));
        on(project, "mouseleave", () => gsap.to(image, { scale: 1, duration: 0.6, ease: "power3.out" }));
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
      ScrollTrigger.defaults({ scroller: window });
    };
  }, [scrollRoot]);

  return (
    <div ref={rootRef} className={`tpl-noir${className ? ` ${className}` : ""}`}>
      {/* CURSOR */}
      <div className="cursor"></div>
      {/* NAVBAR */}
      <header className="navbar">
        <a href="#" className="logo">
          N
          <span>O</span>
          IR
        </a>
        <nav className="nav-links">
          <a href="#inicio">Inicio</a>
          <a href="#servicios">Servicios</a>
          <a href="#proyectos">Proyectos</a>
          <a href="#contacto">Contacto</a>
        </nav>
        <button className="menu-button">
          <span></span>
          <span></span>
        </button>
      </header>
      {/* HERO */}
      <main>
        <section className="hero" id="inicio">
          <div className="hero-background"></div>
          <div className="hero-content">
            <p className="hero-small">CREATIVE DIGITAL STUDIO</p>
            <h1>
              Ideas que{" "}
              <span>dejan huella.</span>
            </h1>
            <p className="hero-description">
              Creamos identidades visuales, experiencias digitales y contenido que transforma ideas en marcas memorables.
            </p>
            <div className="hero-actions">
              <a href="#proyectos" className="button button-dark">
                Ver proyectos
                <span>↗</span>
              </a>
              <a href="#contacto" className="button button-light">Hablemos</a>
            </div>
          </div>
          <div className="hero-number">01</div>
          <div className="hero-line"></div>
          <div className="scroll-indicator">
            <span>SCROLL</span>
            <div></div>
          </div>
        </section>
        {/* INTRO */}
        <section className="intro">
          <div className="intro-label">
            <span>01</span>
            QUIÉNES SOMOS
          </div>
          <div className="intro-content">
            <h2>
              No hacemos{" "}
              <em>diseño.</em>
              {" "}Creamos{" "}
              <strong>presencia.</strong>
            </h2>
            <p>
              Somos un estudio creativo enfocado en construir experiencias visuales modernas, estratégicas y memorables para marcas que quieren destacar.
            </p>
          </div>
        </section>
        {/* SERVICES */}
        <section className="services" id="servicios">
          <div className="section-header">
            <div>
              <span className="section-number">02</span>
              {" "}
              <span className="section-label">SERVICIOS</span>
            </div>
            <h2>
              Lo que{" "}
              <em>hacemos.</em>
            </h2>
          </div>
          <div className="services-list">
            <article className="service">
              <span className="service-number">01</span>
              <div className="service-main">
                <h3>Brand Identity</h3>
                <p>Identidades visuales diseñadas para construir reconocimiento y personalidad.</p>
              </div>
              <span className="service-arrow">↗</span>
            </article>
            <article className="service">
              <span className="service-number">02</span>
              <div className="service-main">
                <h3>Web Design</h3>
                <p>Experiencias digitales elegantes, rápidas y enfocadas en resultados.</p>
              </div>
              <span className="service-arrow">↗</span>
            </article>
            <article className="service">
              <span className="service-number">03</span>
              <div className="service-main">
                <h3>Motion Design</h3>
                <p>Animación y movimiento para darle vida a cada concepto.</p>
              </div>
              <span className="service-arrow">↗</span>
            </article>
            <article className="service">
              <span className="service-number">04</span>
              <div className="service-main">
                <h3>Creative Content</h3>
                <p>Contenido visual pensado para conectar con audiencias digitales.</p>
              </div>
              <span className="service-arrow">↗</span>
            </article>
          </div>
        </section>
        {/* PROJECTS */}
        <section className="projects" id="proyectos">
          <div className="projects-title">
            <span className="section-number">03</span>
            <h2>
              Selected{" "}
              <em>work.</em>
            </h2>
          </div>
          <div className="project-grid">
            <article className="project project-large">
              <div className="project-image project-one">
                <span>01</span>
              </div>
              <div className="project-info">
                <div>
                  <h3>Monument</h3>
                  <p>Brand Identity / Art Direction</p>
                </div>
                <span>2026</span>
              </div>
            </article>
            <article className="project">
              <div className="project-image project-two">
                <span>02</span>
              </div>
              <div className="project-info">
                <div>
                  <h3>Atelier</h3>
                  <p>Digital Experience</p>
                </div>
                <span>2026</span>
              </div>
            </article>
            <article className="project">
              <div className="project-image project-three">
                <span>03</span>
              </div>
              <div className="project-info">
                <div>
                  <h3>Obsidian</h3>
                  <p>Creative Direction</p>
                </div>
                <span>2025</span>
              </div>
            </article>
          </div>
        </section>
        {/* NUMBERS */}
        <section className="numbers">
          <div className="number-item">
            <strong className="counter" data-target="42">0</strong>
            <span>PROYECTOS</span>
          </div>
          <div className="number-item">
            <strong className="counter" data-target="18">0</strong>
            <span>MARCAS</span>
          </div>
          <div className="number-item">
            <strong className="counter" data-target="7">0</strong>
            <span>PAÍSES</span>
          </div>
          <div className="number-item">
            <strong>∞</strong>
            <span>IDEAS</span>
          </div>
        </section>
        {/* CTA */}
        <section className="contact" id="contacto">
          <div className="contact-number">04</div>
          <div className="contact-content">
            <p>¿TIENES UNA IDEA?</p>
            <h2>
              Hagamos algo{" "}
              <em>increíble.</em>
            </h2>
            <a href="mailto:hola@noirstudio.com" className="contact-button">
              hola@noirstudio.com
              <span>↗</span>
            </a>
          </div>
        </section>
      </main>
      {/* FOOTER */}
      <footer>
        <div className="footer-logo">
          N
          <span>O</span>
          IR
        </div>
        <p>© 2026 NOIR CREATIVE STUDIO</p>
        <div className="footer-social">
          <a href="#">IG</a>
          <a href="#">BE</a>
          <a href="#">LI</a>
        </div>
      </footer>
      {/* GSAP */}
    </div>
  );
}
