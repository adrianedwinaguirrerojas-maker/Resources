"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./nova.css";

export interface NovaTemplateProps {
  /** Elemento que hace scroll. Si no lo pasas, se usa la ventana (página normal). */
  scrollRoot?: HTMLElement | null;
  className?: string;
}

export default function NovaTemplate({ scrollRoot, className }: NovaTemplateProps) {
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
      const $ = <T extends HTMLElement = HTMLElement>(selector: string, scope: ParentNode = root) =>
        scope.querySelector<T>(selector);
      const $$ = <T extends HTMLElement = HTMLElement>(selector: string, scope: ParentNode = root) =>
        Array.from(scope.querySelectorAll<T>(selector));

      const loader = $(".page-loader");
      const loaderProgress = $(".loader-progress");
      const menuToggle = $(".menu-toggle");
      const navigation = $(".navigation");
      const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      /* =====================================
         NAVEGACIÓN MÓVIL
         ===================================== */
      const closeMenu = () => {
        if (!menuToggle || !navigation) return;
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Abrir menú");
        navigation.classList.remove("is-open");
        root.classList.remove("menu-open");
      };
      const toggleMenu = () => {
        if (!menuToggle || !navigation) return;
        const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
        menuToggle.setAttribute("aria-expanded", String(!isOpen));
        menuToggle.setAttribute("aria-label", isOpen ? "Abrir menú" : "Cerrar menú");
        navigation.classList.toggle("is-open", !isOpen);
        root.classList.toggle("menu-open", !isOpen);
      };
      if (menuToggle) on(menuToggle, "click", toggleMenu);
      $$(".navigation a").forEach((link) => on(link, "click", closeMenu));
      on(window, "resize", () => {
        if (window.innerWidth > 760) closeMenu();
      });
      on<KeyboardEvent>(document, "keydown", (event) => {
        if (event.key === "Escape") closeMenu();
      });
      cleanups.push(closeMenu);

      /* =====================================
         LOADER
         ===================================== */
      const hideLoader = () => {
        if (loader) gsap.set(loader, { display: "none" });
      };

      /* =====================================
         ANIMACIONES PRINCIPALES
         ===================================== */
      if (reducedMotion) {
        hideLoader();
      } else {
        root.classList.add("gsap-ready");
        cleanups.push(() => root.classList.remove("gsap-ready"));

        // Estados iniciales
        gsap.set([".header", ".hero-eyebrow", ".hero-title", ".hero-description", ".hero-actions", ".hero-trust", ".hero-visual", ".hero-footer"], { autoAlpha: 0 });
        gsap.set(".hero-title", { y: 65 });
        gsap.set([".hero-eyebrow", ".hero-description", ".hero-actions", ".hero-trust", ".hero-footer"], { y: 20 });
        gsap.set(".hero-visual", { y: 35, scale: 0.96 });

        // Secuencia de entrada
        gsap
          .timeline({ defaults: { ease: "power3.out" }, onComplete: () => ScrollTrigger.refresh() })
          .to(loaderProgress, { scaleX: 1, duration: 0.5, ease: "power2.out" })
          .to(loader, { yPercent: -100, duration: 0.75, ease: "power4.inOut", onComplete: hideLoader })
          .to(".header", { autoAlpha: 1, duration: 0.5 }, "-=0.2")
          .to(".hero-eyebrow", { autoAlpha: 1, y: 0, duration: 0.6 }, "-=0.15")
          .to(".hero-title", { autoAlpha: 1, y: 0, duration: 1, ease: "power4.out" }, "-=0.25")
          .to(".hero-description", { autoAlpha: 1, y: 0, duration: 0.6 }, "-=0.5")
          .to(".hero-actions", { autoAlpha: 1, y: 0, duration: 0.6 }, "-=0.35")
          .to(".hero-trust", { autoAlpha: 1, y: 0, duration: 0.5 }, "-=0.35")
          .to(".hero-visual", { autoAlpha: 1, y: 0, scale: 1, duration: 1, ease: "power3.out" }, "-=1.1")
          .to(".hero-footer", { autoAlpha: 1, y: 0, duration: 0.5 }, "-=0.4");

        // Aparición al hacer scroll
        $$(".reveal").forEach((element) => {
          gsap.fromTo(
            element,
            { autoAlpha: 0, y: 40 },
            {
              autoAlpha: 1,
              y: 0,
              duration: 0.85,
              ease: "power3.out",
              clearProps: "transform",
              scrollTrigger: { trigger: element, start: "top 87%", once: true },
            },
          );
        });

        // Tarjetas bancarias
        gsap.from(".bank-card", { rotate: -15, scale: 0.9, duration: 1.3, ease: "power3.out", delay: 0.2 });
        gsap.to(".bank-card", { y: -9, duration: 2.8, ease: "sine.inOut", repeat: -1, yoyo: true });
        gsap.to(".label-top", { y: -7, duration: 2.5, ease: "sine.inOut", repeat: -1, yoyo: true });
        gsap.to(".label-bottom", { y: 7, duration: 3, ease: "sine.inOut", repeat: -1, yoyo: true });
        gsap.to(".orbit-one", { rotation: 360, duration: 55, ease: "none", repeat: -1 });
        gsap.to(".orbit-two", { rotation: -360, duration: 75, ease: "none", repeat: -1 });

        // Brillo de la tarjeta
        gsap.fromTo(
          ".card-shine",
          { xPercent: -250 },
          { xPercent: 550, duration: 2.2, ease: "power2.inOut", repeat: -1, repeatDelay: 4 },
        );

        // Tarjetas de soluciones
        $$(".solution-card").forEach((card) => {
          const icon = $(".solution-icon", card);
          if (!icon) return;
          on(card, "mouseenter", () => gsap.to(icon, { y: -3, duration: 0.25, ease: "power2.out" }));
          on(card, "mouseleave", () => gsap.to(icon, { y: 0, duration: 0.3, ease: "power2.out" }));
        });

        // Tarjeta premium y anillos de seguridad
        gsap.to(".card-back", { y: -8, rotation: 13, duration: 3.5, ease: "sine.inOut", repeat: -1, yoyo: true });
        gsap.to(".ring-two", { rotation: 360, duration: 70, ease: "none", repeat: -1, transformOrigin: "center center" });
        gsap.to(".security-shield", { y: -7, duration: 2.8, ease: "sine.inOut", repeat: -1, yoyo: true });

        // Enlaces redondos
        $$(".round-link").forEach((link) => {
          on(link, "mouseenter", () => gsap.to(link, { rotation: 45, duration: 0.3, ease: "power2.out" }));
          on(link, "mouseleave", () => gsap.to(link, { rotation: 0, duration: 0.3, ease: "power2.out" }));
        });

        ScrollTrigger.refresh();
      }

      /* =====================================
         MOVIMIENTO CON EL PUNTERO
         ===================================== */
      const visual = $(".hero-visual");
      const card = $(".bank-card");
      const canHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
      if (visual && card && !reducedMotion && canHover) {
        on<PointerEvent>(visual, "pointermove", (event) => {
          const rect = visual.getBoundingClientRect();
          const x = (event.clientX - rect.left) / rect.width - 0.5;
          const y = (event.clientY - rect.top) / rect.height - 0.5;
          gsap.to(card, { rotateY: x * 10, rotateX: -y * 8, duration: 0.5, ease: "power2.out", overwrite: "auto" });
        });
        on(visual, "pointerleave", () => gsap.to(card, { rotateY: 0, rotateX: 0, duration: 0.7, ease: "power3.out" }));
      }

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
    <div ref={rootRef} className={`tpl-nova${className ? ` ${className}` : ""}`}>
      <div className="page-loader" aria-hidden="true">
        <div className="loader-brand">
          NOVA
          <span>.</span>
        </div>
        <div className="loader-track">
          <div className="loader-progress"></div>
        </div>
        <span className="loader-label">PREPARANDO TU EXPERIENCIA</span>
      </div>
      <header className="header">
        <a href="#inicio" className="brand" aria-label="NOVA Bank, inicio">
          <span className="brand-icon">N</span>
          <span>
            NOVA
            <span className="brand-light">BANK</span>
          </span>
        </a>
        <button className="menu-toggle" aria-label="Abrir menú" aria-expanded="false">
          <span></span>
          <span></span>
        </button>
        <nav className="navigation" aria-label="Navegación principal">
          <a href="#soluciones">Soluciones</a>
          <a href="#tarjetas">Tarjetas</a>
          <a href="#nosotros">Nosotros</a>
          <a href="#seguridad">Seguridad</a>
        </nav>
        <div className="header-actions">
          <a href="#contacto" className="login-link">Acceso clientes</a>
          <a href="#contacto" className="button button-small">
            Hazte cliente
            <span>↗</span>
          </a>
        </div>
      </header>
      <main>
        {/* HERO */}
        <section className="hero" id="inicio">
          <div className="hero-grid"></div>
          <div className="hero-glow"></div>
          <div className="hero-content">
            <div className="eyebrow hero-eyebrow">
              <span className="live-dot"></span>
              UNA NUEVA ERA FINANCIERA
            </div>
            <h1 className="hero-title">
              Tu dinero.
              <br />
              <span className="title-muted">Tus reglas.</span>
              <br />
              <span className="title-blue">Tu futuro.</span>
            </h1>
            <p className="hero-description">
              Gestiona tus finanzas con libertad, seguridad y una experiencia bancaria diseñada para ti.
            </p>
            <div className="hero-actions">
              <a href="#soluciones" className="button">
                Descubre NOVA
                <span>↗</span>
              </a>
              <a href="#nosotros" className="text-link">
                Conoce nuestro banco
                <span>→</span>
              </a>
            </div>
            <div className="hero-trust">
              <div className="trust-icon">✓</div>
              <p>Transparencia, tecnología y confianza.</p>
            </div>
          </div>
          <div className="hero-visual">
            <div className="visual-orbit orbit-one"></div>
            <div className="visual-orbit orbit-two"></div>
            <div className="floating-label label-top">
              <span className="label-dot"></span>
              EXPERIENCIA DIGITAL
            </div>
            <div className="bank-card">
              <div className="bank-card-top">
                <div className="card-brand">
                  <span className="card-brand-icon">N</span>
                  NOVA
                </div>
                <span className="card-edition">INFINITE</span>
              </div>
              <div className="chip">
                <span></span>
                <span></span>
                <span></span>
                <span></span>
              </div>
              <div className="card-number">•••• &nbsp; •••• &nbsp; •••• &nbsp; 2048</div>
              <div className="bank-card-bottom">
                <div>
                  <span className="card-caption">TITULAR</span>
                  <p>YOUR NAME</p>
                </div>
                <div className="card-network">
                  <span></span>
                  <span></span>
                </div>
              </div>
              <div className="card-shine"></div>
            </div>
            <div className="floating-label label-bottom">
              <span className="label-check">✓</span>
              CONTROL EN TUS MANOS
            </div>
            <div className="visual-index">N° 001 — FINANCIAL DESIGN</div>
          </div>
          <div className="hero-footer">
            <span>DISEÑADO PARA TU FUTURO</span>
            <a href="#soluciones">
              DESCUBRE MÁS{" "}
              <span>↓</span>
            </a>
          </div>
        </section>
        {/* INDICADORES */}
        <section className="trust-strip" aria-label="Principios de NOVA">
          <div className="trust-item">
            <span className="trust-number">01</span>
            <span>Control financiero</span>
          </div>
          <div className="trust-item">
            <span className="trust-number">02</span>
            <span>Innovación digital</span>
          </div>
          <div className="trust-item">
            <span className="trust-number">03</span>
            <span>Seguridad prioritaria</span>
          </div>
          <div className="trust-item">
            <span className="trust-number">04</span>
            <span>Atención personalizada</span>
          </div>
        </section>
        {/* SOLUCIONES */}
        <section className="solutions section" id="soluciones">
          <div className="section-top reveal">
            <div>
              <span className="eyebrow">01 / SOLUCIONES FINANCIERAS</span>
              <h2>
                Todo lo que necesitas.
                <br />
                <span className="text-secondary">En un solo lugar.</span>
              </h2>
            </div>
            <p className="section-intro">
              Herramientas financieras pensadas para simplificar tus decisiones y acompañarte en cada etapa.
            </p>
          </div>
          <div className="solutions-grid">
            <article className="solution-card solution-featured reveal">
              <div className="solution-icon">
                <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <rect x="3" y="5" width="18" height="14" rx="3"></rect>
                  {" "}
                  <path d="M3 10h18M7 15h4"></path>
                </svg>
              </div>
              <span className="card-index">01 / CUENTAS</span>
              <h3>
                Tu dinero,
                <br />
                siempre disponible.
              </h3>
              <p>Organiza tus ingresos y administra tu dinero con claridad y flexibilidad.</p>
              <a href="#contacto" className="card-link">
                Explorar cuentas
                <span>↗</span>
              </a>
              <div className="solution-decoration decoration-account">N.</div>
            </article>
            <article className="solution-card reveal">
              <div className="solution-icon">
                <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path d="M4 17l5-5 4 3 7-8"></path>
                  {" "}
                  <path d="M14 7h6v6"></path>
                </svg>
              </div>
              <span className="card-index">02 / AHORRO</span>
              <h3>
                Construye
                <br />
                tu próximo paso.
              </h3>
              <p>Define tus objetivos y convierte tus planes en metas financieras concretas.</p>
              <a href="#contacto" className="card-link">
                Descubrir ahorro
                <span>↗</span>
              </a>
            </article>
            <article className="solution-card reveal">
              <div className="solution-icon">
                <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path d="M12 3v18M17 7.5c0-2-2-3-5-3s-5 1-5 3 2 3 5 4 5 2 5 4.5-2 3.5-5 3.5-5-1.5-5-3.5"></path>
                </svg>
              </div>
              <span className="card-index">03 / CRÉDITOS</span>
              <h3>
                Ideas que
                <br />
                pueden crecer.
              </h3>
              <p>Conoce alternativas de financiación adaptadas a diferentes necesidades.</p>
              <a href="#contacto" className="card-link">
                Ver financiación
                <span>↗</span>
              </a>
            </article>
            <article className="solution-card reveal">
              <div className="solution-icon">
                <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <rect x="4" y="4" width="16" height="16" rx="3"></rect>
                  {" "}
                  <path d="M8 9h8M8 12h8M8 15h4"></path>
                </svg>
              </div>
              <span className="card-index">04 / PAGOS</span>
              <h3>
                Pagos sencillos.
                <br />
                Vida más simple.
              </h3>
              <p>Consulta tus movimientos y mantén tus operaciones organizadas.</p>
              <a href="#contacto" className="card-link">
                Conocer pagos
                <span>↗</span>
              </a>
            </article>
          </div>
        </section>
        {/* TARJETAS */}
        <section className="cards-section section" id="tarjetas">
          <div className="cards-copy reveal">
            <span className="eyebrow">02 / TARJETAS NOVA</span>
            <h2>
              Minimalismo
              <br />
              por fuera.
              <br />
              <span className="text-secondary">Control por dentro.</span>
            </h2>
            <p>
              Una experiencia de pago con un diseño cuidado y herramientas para consultar y administrar tus operaciones.
            </p>
            <ul className="feature-list">
              <li>
                <span>✓</span>
                {" "}Consulta de movimientos
              </li>
              <li>
                <span>✓</span>
                {" "}Gestión digital de tu tarjeta
              </li>
              <li>
                <span>✓</span>
                {" "}Herramientas de seguridad
              </li>
            </ul>
            <a href="#contacto" className="button">
              Conoce las tarjetas
              <span>↗</span>
            </a>
          </div>
          <div className="cards-display reveal">
            <div className="card-back"></div>
            <div className="premium-card">
              <div className="premium-top">
                <span className="premium-logo">
                  NOVA
                  <span>.</span>
                </span>
                <span className="premium-type">PRIVATE</span>
              </div>
              <div className="premium-chip">
                <span></span>
                <span></span>
                <span></span>
                <span></span>
              </div>
              <div className="premium-contactless">)))</div>
              <div className="premium-bottom">
                <div>
                  <span>MEMBER</span>
                  <p>YOUR NAME</p>
                </div>
                <span className="premium-mark">N</span>
              </div>
            </div>
            <span className="card-note">NOVA PRIVATE / CONCEPT DESIGN</span>
          </div>
        </section>
        {/* NOSOTROS */}
        <section className="about-section section" id="nosotros">
          <div className="about-top reveal">
            <span className="eyebrow">03 / NUESTRA FILOSOFÍA</span>
            <span className="about-index">N° 2026 — NOVA</span>
          </div>
          <div className="about-content">
            <h2 className="about-title reveal">
              La banca no debería
              <br />
              complicar tu vida.
              <br />
              <span>Debería impulsarla.</span>
            </h2>
            <div className="about-bottom reveal">
              <p>
                Creemos en una experiencia financiera más clara, accesible y humana. Por eso imaginamos servicios que ponen tus decisiones en el centro.
              </p>
              <a href="#contacto" className="round-link" aria-label="Conocer más">↗</a>
            </div>
          </div>
        </section>
        {/* SEGURIDAD */}
        <section className="security-section section" id="seguridad">
          <div className="security-visual reveal">
            <div className="security-ring ring-one"></div>
            <div className="security-ring ring-two"></div>
            <div className="security-shield">
              <svg viewBox="0 0 100 100" fill="none" aria-hidden="true">
                <path d="M50 8L82 21V44C82 65 69 82 50 92C31 82 18 65 18 44V21L50 8Z"></path>
                {" "}
                <path d="M35 49L45 59L66 38"></path>
              </svg>
            </div>
            <span className="security-orbit-label">SECURITY / 001</span>
          </div>
          <div className="security-copy reveal">
            <span className="eyebrow">04 / SEGURIDAD DIGITAL</span>
            <h2>
              Tu tranquilidad
              <br />
              es nuestra prioridad.
            </h2>
            <p>
              La seguridad debe formar parte de cada paso. Diseñamos esta experiencia con la protección y la privacidad como principios fundamentales.
            </p>
            <div className="security-features">
              <div className="security-feature">
                <span className="feature-check">✓</span>
                <div>
                  <h3>Protección de acceso</h3>
                  <p>Herramientas para proteger el acceso a tu cuenta.</p>
                </div>
              </div>
              <div className="security-feature">
                <span className="feature-check">✓</span>
                <div>
                  <h3>Privacidad financiera</h3>
                  <p>Buenas prácticas para el tratamiento de tu información.</p>
                </div>
              </div>
              <div className="security-feature">
                <span className="feature-check">✓</span>
                <div>
                  <h3>Control de operaciones</h3>
                  <p>Consulta la actividad de tus productos financieros.</p>
                </div>
              </div>
            </div>
          </div>
        </section>
        {/* CTA */}
        <section className="contact-section" id="contacto">
          <div className="contact-grid"></div>
          <div className="contact-content reveal">
            <span className="eyebrow">05 / TU PRÓXIMO CAPÍTULO</span>
            <h2>
              El futuro financiero
              <br />
              <span>empieza contigo.</span>
            </h2>
            <p>Descubre una nueva manera de pensar tus finanzas.</p>
            <a href="mailto:contacto@novabank.example" className="button button-light">
              Solicitar información
              <span>↗</span>
            </a>
            {" "}
            <span className="contact-disclaimer">NOVA BANK ES UN CONCEPTO DEMOSTRATIVO DE DISEÑO.</span>
          </div>
        </section>
      </main>
      {/* FOOTER */}
      <footer className="footer">
        <div className="footer-main">
          <a href="#inicio" className="brand">
            <span className="brand-icon">N</span>
            <span>
              NOVA
              <span className="brand-light">BANK</span>
            </span>
          </a>
          <p>Una nueva perspectiva financiera.</p>
          <a href="#inicio" className="back-top">VOLVER ARRIBA ↑</a>
        </div>
        <div className="footer-bottom">
          <span>© 2026 NOVA BANK — CONCEPTO DEMOSTRATIVO</span>
          <span>DISEÑADO CON INTENCIÓN.</span>
        </div>
      </footer>
    </div>
  );
}
