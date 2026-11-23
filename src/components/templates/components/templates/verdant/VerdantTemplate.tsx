"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./verdant.css";

export interface VerdantTemplateProps {
  /** Elemento que hace scroll. Si no lo pasas, se usa la ventana (página normal). */
  scrollRoot?: HTMLElement | null;
  className?: string;
}

export default function VerdantTemplate({
  scrollRoot,
  className,
}: VerdantTemplateProps) {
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
      cleanups.push(() =>
        target.removeEventListener(type, handler as EventListener, options),
      );
    };

    const ctx = gsap.context(() => {
      const navbar = root.querySelector<HTMLElement>(".navbar");
      const menuToggle = root.querySelector<HTMLElement>(".menu-toggle");
      const navLinks = root.querySelector<HTMLElement>(".nav-links");
      const mobileQuery = window.matchMedia("(max-width: 640px)");
      const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;
      if (!navbar || !menuToggle || !navLinks) return;

      // NAVBAR AL HACER SCROLL
      const updateNavbar = () => {
        const y = scrollRoot ? scrollRoot.scrollTop : window.scrollY;
        navbar.classList.toggle("scrolled", y > 30);
      };
      on(scroller, "scroll", updateNavbar, { passive: true });
      updateNavbar();
      cleanups.push(() => navbar.classList.remove("scrolled"));

      // MENÚ MÓVIL
      const closeMenu = () => {
        navLinks.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Abrir menú");
        menuToggle.textContent = "☰";
      };
      on(menuToggle, "click", () => {
        const isOpen = navLinks.classList.toggle("open");
        menuToggle.setAttribute("aria-expanded", String(isOpen));
        menuToggle.setAttribute(
          "aria-label",
          isOpen ? "Cerrar menú" : "Abrir menú",
        );
        menuToggle.textContent = isOpen ? "✕" : "☰";
      });
      navLinks
        .querySelectorAll("a")
        .forEach((link) => on(link, "click", closeMenu));
      on(mobileQuery, "change", closeMenu);
      on<KeyboardEvent>(document, "keydown", (event) => {
        if (event.key === "Escape") closeMenu();
      });
      cleanups.push(closeMenu);

      // NO FORZAR ANIMACIONES SI EL USUARIO LAS DESACTIVA
      if (reduceMotion) return;

      // Prepara los estados iniciales (ocultos) solo cuando GSAP está disponible
      root.classList.add("js-ready");
      cleanups.push(() => root.classList.remove("js-ready"));

      // HERO
      gsap
        .timeline({ defaults: { ease: "power3.out" } })
        .to(".hero-content > *", {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.13,
        })
        .to(
          ".hero-visual",
          { opacity: 1, y: 0, scale: 1, duration: 1 },
          "-=0.55",
        )
        .fromTo(
          ".hero-badge",
          { rotation: -18, scale: 0.6, opacity: 0 },
          {
            rotation: 0,
            scale: 1,
            opacity: 1,
            duration: 0.7,
            ease: "back.out(1.7)",
          },
          "-=0.5",
        );

      // REVEAL GENERAL (se excluyen las tarjetas que tienen su propia animación)
      gsap.utils.toArray<HTMLElement>(".reveal").forEach((element) => {
        if (
          element.classList.contains("service-card") ||
          element.classList.contains("project-card")
        )
          return;
        gsap.to(element, {
          opacity: 1,
          y: 0,
          duration: 0.85,
          ease: "power3.out",
          scrollTrigger: { trigger: element, start: "top 88%", once: true },
        });
      });

      // BARRA DE CONFIANZA
      gsap.to(".trust-item", {
        opacity: 1,
        y: 0,
        duration: 0.65,
        stagger: 0.12,
        ease: "power2.out",
        scrollTrigger: { trigger: ".trust", start: "top 90%", once: true },
      });

      // TARJETAS DE SERVICIOS
      gsap.to(".service-card", {
        opacity: 1,
        y: 0,
        duration: 0.7,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".services-grid",
          start: "top 82%",
          once: true,
        },
      });

      // PASOS DEL PROCESO
      gsap.from(".process-step", {
        x: 25,
        opacity: 0,
        duration: 0.65,
        stagger: 0.16,
        ease: "power2.out",
        scrollTrigger: {
          trigger: ".process-list",
          start: "top 85%",
          once: true,
        },
      });

      // TARJETAS DE PROYECTOS
      gsap.to(".project-card", {
        opacity: 1,
        y: 0,
        duration: 0.85,
        stagger: 0.18,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".projects-grid",
          start: "top 85%",
          once: true,
        },
      });

      // RECALCULA LOS SCROLLTRIGGERS (las imágenes cambian el alto de la página)
      ScrollTrigger.refresh();
      on(window, "load", () => ScrollTrigger.refresh(), { once: true });

      // Enlaces internos (#seccion): scroll suave dentro del contenedor
      on<MouseEvent>(root, "click", (event) => {
        const link = (event.target as Element).closest<HTMLAnchorElement>(
          'a[href^="#"]',
        );
        const id = link?.getAttribute("href");
        if (!link || !id) return;
        event.preventDefault();
        const behavior: ScrollBehavior = window.matchMedia(
          "(prefers-reduced-motion: reduce)",
        ).matches
          ? "auto"
          : "smooth";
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
    <div
      ref={rootRef}
      className={`tpl-verdant${className ? ` ${className}` : ""}`}
    >
      {/* NAVBAR */}
      <header className="navbar">
        <nav className="nav-inner" aria-label="Navegación principal">
          <a href="#inicio" className="logo" aria-label="Verdant, inicio">
            <span className="logo-mark">V</span>
            <span>
              VERDANT <small>BUSINESS &amp; STRATEGY</small>
            </span>
          </a>
          <button
            className="menu-toggle"
            type="button"
            aria-label="Abrir menú"
            aria-expanded="false"
            aria-controls="navLinks"
          >
            ☰
          </button>
          <div className="nav-links" id="navLinks">
            <a href="#inicio">Inicio</a>
            <a href="#nosotros">Nosotros</a>
            <a href="#servicios">Servicios</a>
            <a href="#proyectos">Proyectos</a>
            <a href="#contacto" className="nav-cta">
              Hablemos ↗
            </a>
          </div>
        </nav>
      </header>
      <main>
        {/* HERO */}
        <section className="hero" id="inicio">
          <div className="container hero-grid">
            <div className="hero-content">
              <span className="eyebrow">Estrategia con propósito</span>
              <h1>
                Construimos
                <br />
                negocios con
                <br />
                <span>visión de futuro.</span>
              </h1>
              <p className="hero-description">
                Ayudamos a empresas a crecer con inteligencia, innovación y
                estrategias sostenibles que convierten grandes ideas en
                resultados reales.
              </p>
              <div className="hero-actions">
                <a href="#servicios" className="button">
                  Descubre nuestros servicios
                  <span className="arrow">↗</span>
                </a>
                <a href="#nosotros" className="text-link">
                  Conócenos
                </a>
              </div>
              <div className="hero-note">
                <div className="avatar-stack">
                  <img
                    src="https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=100&q=80"
                    alt="Profesional de negocios"
                  />
                  <img
                    src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=100&q=80"
                    alt="Profesional de estrategia"
                  />
                  <img
                    src="https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=100&q=80"
                    alt="Consultor empresarial"
                  />
                </div>
                <p>
                  <strong>Ideas que generan valor</strong>
                  <br />
                  Estrategia, confianza y crecimiento.
                </p>
              </div>
            </div>
            <div className="hero-visual">
              <div className="hero-image">
                <img
                  src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1200&q=85"
                  alt="Oficina moderna rodeada de naturaleza"
                />
              </div>
              <div className="hero-badge">
                <strong>360°</strong>
                <span>Visión integral</span>
              </div>
              <div className="image-caption">
                <span>Nuestra filosofía</span>{" "}
                <strong>Crecer con sentido.</strong>
              </div>
            </div>
          </div>
        </section>
        {/* TRUST */}
        <section className="trust" aria-label="Nuestros principios">
          <div className="container trust-inner">
            <div className="trust-item">
              <span className="trust-icon">✳</span>
              <div>
                <strong>Estrategia</strong> <span>Decisiones inteligentes</span>
              </div>
            </div>
            <div className="trust-item">
              <span className="trust-icon">↗</span>
              <div>
                <strong>Crecimiento</strong> <span>Visión a largo plazo</span>
              </div>
            </div>
            <div className="trust-item">
              <span className="trust-icon">◇</span>
              <div>
                <strong>Innovación</strong> <span>Nuevas oportunidades</span>
              </div>
            </div>
            <div className="trust-item">
              <span className="trust-icon">∞</span>
              <div>
                <strong>Sostenibilidad</strong> <span>Valor que perdura</span>
              </div>
            </div>
          </div>
        </section>
        {/* ABOUT */}
        <section className="about" id="nosotros">
          <div className="container about-grid">
            <div className="about-left reveal">
              <span className="eyebrow">Quiénes somos</span>
              <h2 className="section-title">
                El futuro se
                <br />
                construye
                <br />
                <em>con intención.</em>
              </h2>
              <p>
                Creemos en empresas que hacen las cosas de manera diferente.
                Organizaciones capaces de evolucionar sin perder aquello que las
                hace únicas.
              </p>
              <a
                href="#contacto"
                className="text-link"
                style={{ display: "inline-block", marginTop: "25px" }}
              >
                Conoce nuestra visión ↗
              </a>
            </div>
            <div className="about-right reveal">
              <p className="about-intro">
                No se trata solamente de crecer. Se trata de construir un
                negocio{" "}
                <span>
                  más sólido, más humano y preparado para lo que viene.
                </span>
              </p>
              <div className="about-details">
                <div>
                  <span className="detail-number">01</span>{" "}
                  <span className="detail-title">Pensamiento estratégico</span>{" "}
                  <span className="detail-text">
                    Transformamos desafíos empresariales en oportunidades de
                    desarrollo.
                  </span>
                </div>
                <div>
                  <span className="detail-number">02</span>{" "}
                  <span className="detail-title">Visión sostenible</span>{" "}
                  <span className="detail-text">
                    Diseñamos soluciones con una mirada integral y de largo
                    plazo.
                  </span>
                </div>
                <div>
                  <span className="detail-number">03</span>{" "}
                  <span className="detail-title">Enfoque personalizado</span>{" "}
                  <span className="detail-text">
                    Cada empresa tiene una historia, una identidad y un camino
                    propio.
                  </span>
                </div>
                <div>
                  <span className="detail-number">04</span>{" "}
                  <span className="detail-title">Resultados con sentido</span>{" "}
                  <span className="detail-text">
                    Alineamos objetivos, recursos y acciones para avanzar con
                    claridad.
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>
        {/* SERVICES */}
        <section className="services" id="servicios">
          <div className="container">
            <div className="section-heading reveal">
              <div>
                <span className="eyebrow">Lo que hacemos</span>
                <h2 className="section-title">
                  Soluciones para
                  <br />
                  <em>ir más allá.</em>
                </h2>
              </div>
              <p>
                Acompañamos a empresas y emprendedores en las decisiones que
                definen su futuro, desde la idea inicial hasta su expansión.
              </p>
            </div>
            <div className="services-grid">
              <article className="service-card">
                <span className="service-number">01 / ESTRATEGIA</span>{" "}
                <span className="service-arrow">↗</span>
                <div className="service-symbol">⌘</div>
                <h3>Consultoría empresarial</h3>
                <p>
                  Identificamos oportunidades, optimizamos procesos y
                  desarrollamos planes de acción alineados con tus objetivos.
                </p>
              </article>
              <article className="service-card">
                <span className="service-number">02 / IDENTIDAD</span>{" "}
                <span className="service-arrow">↗</span>
                <div className="service-symbol">◈</div>
                <h3>Marca y posicionamiento</h3>
                <p>
                  Construimos identidades diferenciadas que comunican el valor
                  de tu empresa y conectan con las personas.
                </p>
              </article>
              <article className="service-card">
                <span className="service-number">03 / DIGITAL</span>{" "}
                <span className="service-arrow">↗</span>
                <div className="service-symbol">⌁</div>
                <h3>Transformación digital</h3>
                <p>
                  Incorporamos herramientas digitales y nuevas tecnologías para
                  impulsar la eficiencia de tu negocio.
                </p>
              </article>
              <article className="service-card">
                <span className="service-number">04 / DESARROLLO</span>{" "}
                <span className="service-arrow">↗</span>
                <div className="service-symbol">↗</div>
                <h3>Expansión de negocios</h3>
                <p>
                  Exploramos mercados, oportunidades comerciales y estrategias
                  para llevar tu empresa al siguiente nivel.
                </p>
              </article>
              <article className="service-card">
                <span className="service-number">05 / MARKETING</span>{" "}
                <span className="service-arrow">↗</span>
                <div className="service-symbol">◎</div>
                <h3>Marketing estratégico</h3>
                <p>
                  Creamos estrategias de comunicación orientadas a fortalecer
                  relaciones y generar nuevas oportunidades.
                </p>
              </article>
              <article className="service-card">
                <span className="service-number">06 / PLANIFICACIÓN</span>{" "}
                <span className="service-arrow">↗</span>
                <div className="service-symbol">⌖</div>
                <h3>Planificación de negocios</h3>
                <p>
                  Convertimos tus objetivos en una hoja de ruta clara, con
                  prioridades y acciones definidas.
                </p>
              </article>
            </div>
          </div>
        </section>
        {/* PROCESS */}
        <section className="process">
          <div className="container process-layout">
            <div className="process-visual reveal">
              <img
                src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1000&q=85"
                alt="Equipo empresarial colaborando en un proyecto"
                loading="lazy"
              />
              <div className="process-stamp">
                <span>NUESTRO ENFOQUE</span>{" "}
                <strong>
                  Personas.
                  <br />
                  Ideas. Impacto.
                </strong>
              </div>
            </div>
            <div className="process-content reveal">
              <span className="eyebrow">Cómo trabajamos</span>
              <h2 className="section-title">
                Del propósito
                <br />
                <em>a la acción.</em>
              </h2>
              <p>
                Cada proyecto comienza escuchando, entendiendo y definiendo qué
                significa el éxito para tu empresa. Después, construimos el
                camino para alcanzarlo.
              </p>
              <div className="process-list">
                <div className="process-step">
                  <span className="step-number">01</span>
                  <div>
                    <h3>Escuchar y comprender</h3>
                    <p>
                      Analizamos tu negocio, tus necesidades y las oportunidades
                      que te rodean.
                    </p>
                  </div>
                </div>
                <div className="process-step">
                  <span className="step-number">02</span>
                  <div>
                    <h3>Diseñar la estrategia</h3>
                    <p>
                      Definimos prioridades y una dirección clara para avanzar
                      con confianza.
                    </p>
                  </div>
                </div>
                <div className="process-step">
                  <span className="step-number">03</span>
                  <div>
                    <h3>Implementar y evolucionar</h3>
                    <p>
                      Convertimos las ideas en acciones y adaptamos el plan
                      según los resultados.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        {/* PROJECTS */}
        <section className="projects" id="proyectos">
          <div className="container">
            <div className="section-heading reveal">
              <div>
                <span className="eyebrow">Ideas en movimiento</span>
                <h2 className="section-title">
                  Visión que se
                  <br />
                  convierte en <em>acción.</em>
                </h2>
              </div>
              <p>
                Cada proyecto es una oportunidad para repensar lo establecido,
                descubrir posibilidades y construir algo mejor.
              </p>
            </div>
            <div className="projects-grid">
              <article className="project-card">
                <img
                  src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1200&q=85"
                  alt="Espacio comercial y diseño de marca"
                  loading="lazy"
                />
                <div className="project-info">
                  <span>Marca · Estrategia comercial</span>
                  <h3>Identidad con propósito</h3>
                  <p>Construir una experiencia coherente para una marca.</p>
                </div>
              </article>
              <article className="project-card">
                <img
                  src="https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1000&q=85"
                  alt="Espacio de trabajo empresarial"
                  loading="lazy"
                />
                <div className="project-info">
                  <span>Negocios · Innovación</span>
                  <h3>Nuevas perspectivas</h3>
                  <p>Repensar procesos para trabajar mejor.</p>
                </div>
              </article>
            </div>
          </div>
        </section>
        {/* CONTACT */}
        <section className="contact" id="contacto">
          <div className="container contact-inner">
            <div className="contact-copy reveal">
              <span className="eyebrow">El siguiente paso comienza aquí</span>
              <h2 className="section-title">
                Tu próxima gran
                <br />
                idea merece <em>crecer.</em>
              </h2>
              <p>
                Hablemos de tus objetivos, tus desafíos y las posibilidades que
                podemos construir juntos para tu negocio.
              </p>
            </div>
            <div className="contact-action reveal">
              <a
                className="button"
                href="mailto:hola@tudominio.com?subject=Consulta%20empresarial"
              >
                Conversemos sobre tu proyecto
                <span className="arrow">↗</span>
              </a>
            </div>
          </div>
        </section>
      </main>
      {/* FOOTER */}
      <footer className="footer">
        <div className="container footer-inner">
          <a href="#inicio" className="logo">
            <span className="logo-mark">V</span>
            <span>
              VERDANT <small>BUSINESS &amp; STRATEGY</small>
            </span>
          </a>
          <p className="footer-copy">
            ©{" "}
            <span id="year" suppressHydrationWarning>
              {new Date().getFullYear()}
            </span>{" "}
            VERDANT. Todos los derechos reservados.
          </p>
          <div className="footer-links">
            <a href="#nosotros">Nosotros</a>
            <a href="#servicios">Servicios</a>
            <a href="#contacto">Contacto</a>
          </div>
        </div>
      </footer>
      {/* GSAP */}
    </div>
  );
}
