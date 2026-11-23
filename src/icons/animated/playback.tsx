"use client";

import {
  forwardRef,
  useCallback,
  useEffect,
  useImperativeHandle,
  useRef,
  type ForwardRefExoticComponent,
  type MouseEvent,
  type PropsWithoutRef,
  type Ref,
  type RefAttributes,
} from "react";

export interface IconHandle {
  startAnimation: () => void;
  stopAnimation: () => void;
}

/** Parámetros de animación disponibles en todos los íconos animados. */
export interface PlaybackProps {
  /** Activa o desactiva por completo la animación (hover incluido). Por defecto `true`. */
  animate?: boolean;
  /** Multiplicador de velocidad: 0.5 = mitad, 2 = el doble. Por defecto `1`. */
  speed?: number;
  /** Repite la animación sin parar. Tiene prioridad sobre `once`. Por defecto `false`. */
  loop?: boolean;
  /** Ejecuta la animación una sola vez al montarse. Por defecto `true`. */
  once?: boolean;
}

interface BaseProps {
  duration?: number;
  onMouseEnter?: (event: MouseEvent<HTMLDivElement>) => void;
  onMouseLeave?: (event: MouseEvent<HTMLDivElement>) => void;
}

const MIN_SPEED = 0.05;

const isThenable = (value: unknown): value is PromiseLike<unknown> =>
  !!value && typeof (value as PromiseLike<unknown>).then === "function";

/**
 * Envuelve un ícono animado y le añade `animate`, `speed`, `loop` y `once`.
 * Usa solo el handle público (startAnimation / stopAnimation), así funciona
 * igual con todos los íconos aunque internamente usen varios controles.
 *
 * @param seconds Duración aproximada de la animación a velocidad 1 (se usa
 *                solo cuando el ícono no devuelve una promesa al terminar).
 */
export function withPlayback<P extends BaseProps, H extends IconHandle>(
  Base: ForwardRefExoticComponent<PropsWithoutRef<P> & RefAttributes<H>>,
  name: string,
  seconds: number,
) {
  const Wrapped = forwardRef<H, PropsWithoutRef<P> & PlaybackProps>(
    function Wrapped(allProps, ref) {
      const {
        animate = true,
        speed = 1,
        loop = false,
        once = true,
        duration: durationProp = 1,
        onMouseEnter,
        onMouseLeave,
        ...rest
      } = allProps as PlaybackProps & BaseProps & Record<string, unknown>;

      const inner = useRef<IconHandle | null>(null);
      const duration = durationProp / Math.max(speed, MIN_SPEED);

      useImperativeHandle(
        ref,
        () =>
          ({
            startAnimation: () => inner.current?.startAnimation(),
            stopAnimation: () => inner.current?.stopAnimation(),
          }) as H,
        [],
      );

      const handleEnter = useCallback(
        (event: MouseEvent<HTMLDivElement>) => {
          onMouseEnter?.(event);
          if (animate && !loop) inner.current?.startAnimation();
        },
        [animate, loop, onMouseEnter],
      );

      const handleLeave = useCallback(
        (event: MouseEvent<HTMLDivElement>) => {
          onMouseLeave?.(event);
          if (!loop) inner.current?.stopAnimation();
        },
        [loop, onMouseLeave],
      );

      // Reproducción automática: una vez o en bucle.
      useEffect(() => {
        const handle = inner.current;
        if (!handle || !animate || (!loop && !once)) return;
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

        let cancelled = false;
        let timer: ReturnType<typeof setTimeout> | undefined;
        const sleep = (ms: number) =>
          new Promise<void>((resolve) => {
            timer = setTimeout(resolve, ms);
          });

        const run = async () => {
          await sleep(120);

          while (!cancelled) {
            const result: unknown = handle.startAnimation();

            if (isThenable(result)) await result;
            else await sleep(seconds * duration * 1000);

            if (!loop || cancelled) break;

            handle.stopAnimation();
            await sleep(240 * duration);
          }
        };

        run().catch(() => undefined);

        return () => {
          cancelled = true;
          if (timer) clearTimeout(timer);
          try {
            handle.stopAnimation();
          } catch {
            /* el ícono ya se desmontó */
          }
        };
      }, [animate, loop, once, duration]);

      const props = rest as unknown as PropsWithoutRef<P>;

      return (
        <Base
          {...props}
          ref={inner as unknown as Ref<H>}
          duration={duration}
          onMouseEnter={handleEnter}
          onMouseLeave={handleLeave}
        />
      );
    },
  );

  Wrapped.displayName = name;
  return Wrapped;
}
