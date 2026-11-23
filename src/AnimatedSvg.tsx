"use client";

import {
  useEffect,
  useRef,
  type ReactNode,
} from "react";

import gsap from "gsap";

interface AnimatedSvgProps {
  children: ReactNode;
  animation?:
    | "one"
    | "two"
    | "three"
    | "four"
    | "five"
    | "six"
    | "seven"
    | "eight"
    | "nine"
    | "ten"
    | "eleven"
    | "twelve"
    | "thirteen"
    | "fourteen"
    | "fifteen"
    | "sixteen"
    | "seventeen"
    | "eighteen"
    | "nineteen"
    | "twenty"
    | "twentyOne"
    | "twentyTwo"
    | "twentyThree"
    | "twentyFour"
    | "none";
}

export default function AnimatedSvg({
  children,
  animation = "one",
}: AnimatedSvgProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const svg = containerRef.current.querySelector("svg");

    if (!svg) return;

    const ctx = gsap.context(() => {
      gsap.killTweensOf(svg);

      // Piezas internas del SVG (sirve para cualquier dibujo).
      // Solo se animan las piezas "seguras": se dejan quietas las que
      // ya traen su propio transform (esas son las que se movían de
      // lugar) y las que viven dentro de defs, clipPath, mask, etc.
      const UNSAFE_PARENTS =
        "defs, clipPath, mask, pattern, symbol, marker, linearGradient, radialGradient, filter";

      const parts = (
        Array.from(
          svg.querySelectorAll(
            "path, circle, rect, ellipse, polygon, line, polyline"
          )
        ) as SVGElement[]
      ).filter(
        (el) =>
          !el.closest(UNSAFE_PARENTS) &&
          !el.hasAttribute("transform") &&
          !el.style.transform
      );

      // Guardamos la opacidad original de cada pieza para devolverla
      // exactamente como estaba (sombras, brillos, capas semitransparentes)
      const originalOpacity = new Map<Element, number>();

      parts.forEach((el) => {
        const value = parseFloat(getComputedStyle(el).opacity);
        originalOpacity.set(el, Number.isNaN(value) ? 1 : value);
      });

      const keepOpacity = (_index: number, el: Element) =>
        originalOpacity.get(el) ?? 1;

      // Para que cada pieza gire/escale desde su propio centro
      if (parts.length) {
        gsap.set(parts, {
          transformBox: "fill-box",
          transformOrigin: "center center",
        });
      }

      // ---------------------------------------
      // NONE
      // ---------------------------------------

      if (animation === "none") {
        gsap.set(svg, {
          opacity: 1,
          x: 0,
          y: 0,
          scale: 1,
          rotate: 0,
          rotateX: 0,
          rotateY: 0,
          skewX: 0,
          skewY: 0,
          filter: "blur(0px)",
        });

        return;
      }

      // ---------------------------------------
      // ONE
      // Pop: el dibujo aparece y sus piezas
      // "brotan" desde el centro una por una
      // ---------------------------------------

      if (animation === "one") {
        const tl = gsap.timeline();

        tl.fromTo(
          svg,
          { opacity: 0, scale: 0.85 },
          { opacity: 1, scale: 1, duration: 0.7, ease: "power3.out" }
        );

        if (parts.length) {
          tl.fromTo(
            parts,
            { scale: 0, opacity: 0 },
            {
              scale: 1,
              opacity: keepOpacity,
              duration: 0.7,
              ease: "back.out(2.2)",
              stagger: { each: 0.04, from: "center" },
            },
            0.05
          );
        }
      }

      // ---------------------------------------
      // TWO
      // Deslizamiento suave desde la izquierda
      // con desenfoque y piezas en estela
      // ---------------------------------------

      if (animation === "two") {
        const tl = gsap.timeline();

        tl.fromTo(
          svg,
          { opacity: 0, x: -90, skewX: 10, filter: "blur(10px)" },
          {
            opacity: 1,
            x: 0,
            skewX: 0,
            filter: "blur(0px)",
            duration: 1.1,
            ease: "expo.out",
            clearProps: "filter",
          }
        );

        if (parts.length) {
          tl.fromTo(
            parts,
            { x: -30, opacity: 0 },
            {
              x: 0,
              opacity: keepOpacity,
              duration: 0.8,
              ease: "power3.out",
              stagger: 0.035,
            },
            0.1
          );
        }
      }

      // ---------------------------------------
      // THREE
      // Giro con rebote elástico, como una
      // moneda que se asienta
      // ---------------------------------------

      if (animation === "three") {
        const tl = gsap.timeline();

        tl.fromTo(
          svg,
          { opacity: 0, rotate: -120, scale: 0.3 },
          {
            opacity: 1,
            rotate: 0,
            scale: 1,
            duration: 1.5,
            ease: "elastic.out(1, 0.55)",
          }
        );

        if (parts.length) {
          tl.fromTo(
            parts,
            { opacity: 0, rotate: -25 },
            {
              opacity: keepOpacity,
              rotate: 0,
              duration: 0.9,
              ease: "back.out(1.8)",
              stagger: { each: 0.03, from: "start" },
            },
            0.1
          );
        }
      }

      // ---------------------------------------
      // FOUR
      // Cascada desde abajo: cada pieza sube
      // con rebote y el conjunto se acomoda
      // ---------------------------------------

      if (animation === "four") {
        const tl = gsap.timeline();

        tl.fromTo(
          svg,
          { opacity: 0, y: 40 },
          { opacity: 1, y: 0, duration: 0.8, ease: "power4.out" }
        );

        if (parts.length) {
          tl.fromTo(
            parts,
            { y: 50, opacity: 0, scale: 0.8 },
            {
              y: 0,
              opacity: keepOpacity,
              scale: 1,
              duration: 0.9,
              ease: "back.out(1.6)",
              stagger: { each: 0.05, from: "end" },
            },
            0
          );
        }
      }

      // ---------------------------------------
      // FIVE
      // Zoom cinematográfico
      // ---------------------------------------

      if (animation === "five") {
        gsap.fromTo(
          svg,
          {
            opacity: 0,
            scale: 1.6,
            filter: "blur(12px)",
          },
          {
            opacity: 1,
            scale: 1,
            filter: "blur(0px)",
            duration: 1.2,
            ease: "power3.out",
          }
        );
      }

      // ---------------------------------------
      // SIX
      // Flotación viva: entra suave y luego
      // flota y se mece como en el aire
      // ---------------------------------------

      if (animation === "six") {
        const tl = gsap.timeline();

        tl.fromTo(
          svg,
          { opacity: 0, y: 40, scale: 0.92 },
          { opacity: 1, y: 0, scale: 1, duration: 1, ease: "power3.out" }
        );

        if (parts.length) {
          tl.fromTo(
            parts,
            { opacity: 0, y: 15 },
            {
              opacity: keepOpacity,
              y: 0,
              duration: 0.7,
              ease: "power2.out",
              stagger: 0.04,
            },
            0.05
          );
        }

      }

      // ---------------------------------------
      // SEVEN
      // Deslizamiento con inercia: llega rápido
      // por la derecha, se pasa un poco y frena
      // ---------------------------------------

      if (animation === "seven") {
        const tl = gsap.timeline();

        tl.fromTo(
          svg,
          {
            opacity: 0,
            x: 160,
            skewX: -18,
            rotate: 6,
            scale: 0.85,
            filter: "blur(8px)",
          },
          {
            opacity: 1,
            x: -14,
            skewX: 4,
            rotate: -1.5,
            scale: 1.03,
            filter: "blur(0px)",
            duration: 0.6,
            ease: "power4.out",
          }
        )
          .to(svg, {
            x: 0,
            skewX: 0,
            rotate: 0,
            scale: 1,
            duration: 0.7,
            ease: "elastic.out(1, 0.5)",
            clearProps: "filter",
          });
      }

      // ---------------------------------------
      // EIGHT
      // Revelado horizontal
      // ---------------------------------------

      if (animation === "eight") {
        gsap.set(svg, {
          opacity: 1,
          clipPath: "inset(0 100% 0 0)",
        });

        gsap.to(svg, {
          clipPath: "inset(0 0% 0 0)",
          duration: 1.1,
          ease: "power4.out",
        });
      }

      // ---------------------------------------
      // NINE
      // Revelado vertical
      // ---------------------------------------

      if (animation === "nine") {
        gsap.set(svg, {
          opacity: 1,
          clipPath: "inset(100% 0 0 0)",
        });

        gsap.to(svg, {
          clipPath: "inset(0% 0 0 0)",
          duration: 1,
          ease: "power3.out",
        });
      }

      // ---------------------------------------
      // TEN
      // Destello de luz: aparece con un brillo
      // intenso y deja un resplandor que se apaga
      // ---------------------------------------

      if (animation === "ten") {
        const tl = gsap.timeline();

        tl.fromTo(
          svg,
          {
            opacity: 0,
            scale: 0.8,
            filter: "brightness(3) blur(14px)",
          },
          {
            opacity: 1,
            scale: 1.04,
            filter:
              "brightness(1.4) blur(0px) drop-shadow(0 0 18px rgba(255,255,255,0.9))",
            duration: 0.7,
            ease: "power3.out",
          }
        )
          .to(svg, {
            scale: 1,
            filter:
              "brightness(1) blur(0px) drop-shadow(0 0 0px rgba(255,255,255,0))",
            duration: 1,
            ease: "power2.inOut",
            clearProps: "filter",
          });

        if (parts.length) {
          tl.fromTo(
            parts,
            { opacity: 0 },
            {
              opacity: keepOpacity,
              duration: 0.5,
              ease: "power1.out",
              stagger: { each: 0.03, from: "random" },
            },
            0
          );
        }
      }

      // ---------------------------------------
      // ELEVEN
      // Giro 3D real, como una tarjeta que se
      // voltea y se acomoda con un leve rebote
      // ---------------------------------------

      if (animation === "eleven") {
        const tl = gsap.timeline();

        tl.fromTo(
          svg,
          {
            opacity: 0,
            transformPerspective: 900,
            transformOrigin: "50% 50%",
            rotateY: -100,
            rotateX: 18,
            scale: 0.8,
          },
          {
            opacity: 1,
            rotateY: 0,
            rotateX: 0,
            scale: 1,
            duration: 1.3,
            ease: "back.out(1.3)",
          }
        );

        if (parts.length) {
          tl.fromTo(
            parts,
            { opacity: 0, scale: 0.6 },
            {
              opacity: keepOpacity,
              scale: 1,
              duration: 0.6,
              ease: "back.out(2)",
              stagger: { each: 0.03, from: "edges" },
            },
            0.4
          );
        }
      }

      // ---------------------------------------
      // TWELVE
      // Entrada premium: aparece con desenfoque,
      // las piezas se arman en cascada, el
      // conjunto se asienta y luego respira
      // ---------------------------------------

      if (animation === "twelve") {
        const tl = gsap.timeline();

        gsap.set(svg, {
          opacity: 0,
          y: 40,
          scale: 0.8,
          rotate: -5,
          filter: "blur(12px)",
        });

        tl.to(svg, {
          opacity: 1,
          y: -8,
          scale: 1.03,
          rotate: 1,
          filter: "blur(0px)",
          duration: 0.9,
          ease: "power3.out",
          clearProps: "filter",
        });

        if (parts.length) {
          tl.fromTo(
            parts,
            { opacity: 0, y: 24, scale: 0.7 },
            {
              opacity: keepOpacity,
              y: 0,
              scale: 1,
              duration: 0.8,
              ease: "back.out(2)",
              stagger: { each: 0.045, from: "center" },
            },
            0.1
          );
        }

        tl.to(svg, {
          y: 0,
          scale: 1,
          rotate: 0,
          duration: 0.7,
          ease: "elastic.out(1, 0.6)",
        }).to(svg, {
          y: -5,
          scale: 1.015,
          duration: 2,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });
      }
      // =======================================
      // NUEVAS ANIMACIONES (13 - 24)
      // =======================================

      // ---------------------------------------
      // THIRTEEN
      // Telón que se abre desde el centro
      // ---------------------------------------

      if (animation === "thirteen") {
        const tl = gsap.timeline();

        gsap.set(svg, { opacity: 1, clipPath: "inset(0 50% 0 50%)" });

        tl.to(svg, {
          clipPath: "inset(0 0% 0 0%)",
          duration: 1.2,
          ease: "expo.inOut",
          clearProps: "clipPath",
        });

        if (parts.length) {
          tl.fromTo(
            parts,
            { opacity: 0, scale: 0.85 },
            {
              opacity: keepOpacity,
              scale: 1,
              duration: 0.7,
              ease: "power3.out",
              stagger: { each: 0.03, from: "center" },
            },
            0.3
          );
        }
      }

      // ---------------------------------------
      // FOURTEEN
      // Círculo de luz que se expande y revela
      // ---------------------------------------

      if (animation === "fourteen") {
        gsap.set(svg, {
          opacity: 1,
          clipPath: "circle(0% at 50% 50%)",
          scale: 0.9,
        });

        gsap
          .timeline()
          .to(svg, {
            clipPath: "circle(75% at 50% 50%)",
            scale: 1,
            duration: 1.3,
            ease: "power3.inOut",
            clearProps: "clipPath",
          });
      }

    

            // ---------------------------------------
      // FIFTEEN
      // Aparición suave: el dibujo se aclara
      // y sus piezas se encienden una a una.
      // No se mueve ni cambia de tamaño.
      // ---------------------------------------

      if (animation === "fifteen") {
        const tl = gsap.timeline();

        tl.fromTo(
          svg,
          { opacity: 0, filter: "blur(6px)" },
          {
            opacity: 1,
            filter: "blur(0px)",
            duration: 0.9,
            ease: "power2.out",
            clearProps: "filter",
          }
        );

        if (parts.length) {
          tl.fromTo(
            parts,
            { opacity: 0 },
            {
              opacity: keepOpacity,
              duration: 0.8,
              ease: "power2.out",
              stagger: { each: 0.05, from: "start" },
            },
            0
          );
        }
      }

      // ---------------------------------------
      // SIXTEEN
      // Torbellino: entra girando y se frena
      // con elegancia
      // ---------------------------------------

      if (animation === "sixteen") {
        const tl = gsap.timeline();

        tl.fromTo(
          svg,
          { opacity: 0, scale: 0, rotate: 360 },
          {
            opacity: 1,
            scale: 1,
            rotate: 0,
            duration: 1.4,
            ease: "expo.out",
          }
        );

        if (parts.length) {
          tl.fromTo(
            parts,
            { rotate: 120, opacity: 0 },
            {
              rotate: 0,
              opacity: keepOpacity,
              duration: 1,
              ease: "power4.out",
              stagger: { each: 0.025, from: "end" },
            },
            0
          );
        }
      }

      // ---------------------------------------
      // SEVENTEEN
      // Cortina diagonal con brillo
      // ---------------------------------------

      if (animation === "seventeen") {
        gsap.set(svg, {
          opacity: 1,
          clipPath: "polygon(0 0, 0 0, 0 0, 0 0)",
          filter: "brightness(1.6)",
        });

        gsap.to(svg, {
          clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 100%)",
          filter: "brightness(1)",
          duration: 1.3,
          ease: "power3.inOut",
          clearProps: "clipPath,filter",
        });
      }

      // ---------------------------------------
      // EIGHTEEN
      // Lluvia: las piezas caen y rebotan
      // en su lugar
      // ---------------------------------------

      if (animation === "eighteen") {
        const tl = gsap.timeline();

        gsap.set(svg, { opacity: 1 });

        if (parts.length) {
          tl.fromTo(
            parts,
            { y: -140, opacity: 0 },
            {
              y: 0,
              opacity: keepOpacity,
              duration: 1.1,
              ease: "bounce.out",
              stagger: { each: 0.06, from: "random" },
            }
          );
        } else {
          tl.fromTo(
            svg,
            { y: -140, opacity: 0 },
            { y: 0, opacity: 1, duration: 1.1, ease: "bounce.out" }
          );
        }
      }

      // ---------------------------------------
      // NINETEEN
      // Ensamble: las piezas vuelan desde todos
      // lados y se unen formando el dibujo
      // ---------------------------------------

      if (animation === "nineteen") {
        const tl = gsap.timeline();

        gsap.set(svg, { opacity: 1 });

        if (parts.length) {
          tl.fromTo(
            parts,
            {
              x: () => gsap.utils.random(-220, 220),
              y: () => gsap.utils.random(-220, 220),
              rotate: () => gsap.utils.random(-180, 180),
              scale: () => gsap.utils.random(0.2, 1.6),
              opacity: 0,
            },
            {
              x: 0,
              y: 0,
              rotate: 0,
              scale: 1,
              opacity: keepOpacity,
              duration: 1.4,
              ease: "expo.out",
              stagger: { each: 0.02, from: "random" },
            }
          );
        } else {
          tl.fromTo(
            svg,
            { opacity: 0, scale: 0.5 },
            { opacity: 1, scale: 1, duration: 1, ease: "expo.out" }
          );
        }
      }

      // ---------------------------------------
      // TWENTY
      // Ola: las piezas aparecen una tras otra
      // como una onda que recorre el dibujo
      // ---------------------------------------

      if (animation === "twenty") {
        const tl = gsap.timeline();

        gsap.set(svg, { opacity: 1 });

        if (parts.length) {
          tl.fromTo(
            parts,
            { y: 45, opacity: 0, scale: 0.6 },
            {
              y: 0,
              opacity: keepOpacity,
              scale: 1,
              duration: 1.1,
              ease: "elastic.out(1, 0.45)",
              stagger: { each: 0.07, from: "start" },
            }
          );
        } else {
          tl.fromTo(
            svg,
            { y: 45, opacity: 0 },
            { y: 0, opacity: 1, duration: 1, ease: "elastic.out(1, 0.45)" }
          );
        }
      }

      // ---------------------------------------
      // TWENTY ONE
      // Aurora: los colores cambian de tono
      // hasta llegar a los reales
      // ---------------------------------------

      if (animation === "twentyOne") {
        gsap.fromTo(
          svg,
          {
            opacity: 0,
            scale: 0.9,
            filter: "hue-rotate(180deg) saturate(3) blur(6px)",
          },
          {
            opacity: 1,
            scale: 1,
            filter: "hue-rotate(0deg) saturate(1) blur(0px)",
            duration: 1.6,
            ease: "power3.out",
            clearProps: "filter",
          }
        );
      }

      // ---------------------------------------
      // TWENTY TWO
      // Péndulo: cuelga desde arriba y se
      // balancea hasta quedar quieto
      // ---------------------------------------

      if (animation === "twentyTwo") {
        gsap.fromTo(
          svg,
          {
            opacity: 0,
            transformOrigin: "50% 0%",
            rotate: 35,
          },
          {
            opacity: 1,
            rotate: 0,
            duration: 2,
            ease: "elastic.out(1, 0.35)",
          }
        );
      }

      // ---------------------------------------
      // TWENTY THREE
      // Elástico: se estira y se aplasta
      // como una gelatina al aparecer
      // ---------------------------------------

      if (animation === "twentyThree") {
        gsap.fromTo(
          svg,
          {
            opacity: 0,
            scaleX: 0.2,
            scaleY: 1.6,
            transformOrigin: "50% 50%",
          },
          {
            opacity: 1,
            scaleX: 1,
            scaleY: 1,
            duration: 1.4,
            ease: "elastic.out(1, 0.4)",
          }
        );
      }

      // ---------------------------------------
      // TWENTY FOUR
      // Latido: aparece con pulsos suaves,
      // como un corazón que despierta
      // ---------------------------------------

      if (animation === "twentyFour") {
        const tl = gsap.timeline();

        tl.fromTo(
          svg,
          { opacity: 0, scale: 0.5 },
          { opacity: 1, scale: 1.15, duration: 0.5, ease: "power2.out" }
        )
          .to(svg, { scale: 0.96, duration: 0.2, ease: "power1.inOut" })
          .to(svg, { scale: 1.08, duration: 0.25, ease: "power1.out" })
          .to(svg, { scale: 1, duration: 0.5, ease: "elastic.out(1, 0.5)" });
      }
    }, containerRef);

    return () => ctx.revert();
  }, [animation]);

  return (
    <div ref={containerRef}>
      {children}
    </div>
  );
}