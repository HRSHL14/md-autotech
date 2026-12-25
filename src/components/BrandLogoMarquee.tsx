/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, {
  Fragment,
  useEffect,
  useId,
  useRef,
  useState,
  type CSSProperties,
  type PointerEvent,
} from 'react';
import {
  animate,
  useMotionValueEvent,
  useReducedMotion,
  useSpring,
  type AnimationPlaybackControls,
} from 'motion/react';
import ScrollReveal from './ScrollReveal';

interface BrandItem {
  name: string;
  logo: string;
  type: string;
  isMD?: boolean;
}

const brandRows: BrandItem[][] = [
  [
    { name: 'Hero MotoCorp', logo: '/logos/hero.svg', type: 'font-bold tracking-tight' },
    { name: 'Honda Motorcycles', logo: '/logos/honda.svg', type: 'font-semibold tracking-tight' },
    { name: 'Bajaj Auto', logo: '/logos/bajaj.svg', type: 'font-bold tracking-tight' },
    { name: 'TVS Motor', logo: '/logos/tvs.svg', type: 'font-bold tracking-tight' },
  ],
  [
    { name: 'Yamaha India', logo: '/logos/yamaha.svg', type: 'font-semibold tracking-tight' },
    { name: 'MD AutoTech', logo: '/logo-md-autotech.png', type: 'font-black tracking-tight', isMD: true },
    { name: 'Hero MotoCorp', logo: '/logos/hero.svg', type: 'font-bold tracking-tight' },
    { name: 'Honda Motorcycles', logo: '/logos/honda.svg', type: 'font-semibold tracking-tight' },
  ],
  [
    { name: 'Bajaj Auto', logo: '/logos/bajaj.svg', type: 'font-bold tracking-tight' },
    { name: 'TVS Motor', logo: '/logos/tvs.svg', type: 'font-bold tracking-tight' },
    { name: 'Yamaha India', logo: '/logos/yamaha.svg', type: 'font-semibold tracking-tight' },
    { name: 'MD AutoTech', logo: '/logo-md-autotech.png', type: 'font-black tracking-tight', isMD: true },
  ],
];

/** Red bends most and blue least, leaving a subtle prism rim on the lens. */
const channels = [
  { spread: 1, matrix: '1 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 1 0' },
  { spread: 0.94, matrix: '0 0 0 0 0 0 1 0 0 0 0 0 0 0 0 0 0 0 1 0' },
  { spread: 0.88, matrix: '0 0 0 0 0 0 0 0 0 0 0 0 1 0 0 0 0 0 1 0' },
];

const LENS = 212;
const ZOOM = 1.6;
const FIELD = Math.round(LENS * ZOOM);
const SPRING = { stiffness: 260, damping: 28, mass: 0.7 };

const clamp = (value: number) => Math.min(1, Math.max(0, value));

/** Generates a radial refraction displacement map so the lens bends seamlessly at the rim. */
function drawRefraction() {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = FIELD;
  const context = canvas.getContext('2d');
  if (!context) return '';
  const map = context.createImageData(FIELD, FIELD);
  for (let i = 0; i < FIELD * FIELD; i++) {
    const x = (i % FIELD) + 0.5 - FIELD / 2;
    const y = Math.floor(i / FIELD) + 0.5 - FIELD / 2;
    const r = Math.hypot(x, y) || 1;
    const bend = Math.min(1, r / (LENS / 2)) ** 5 * 127;
    map.data.set([128 + (x / r) * bend, 128 + (y / r) * bend, 0, 255], i * 4);
  }
  context.putImageData(map, 0, 0);
  return canvas.toDataURL();
}

function LogoWall({ lit = false }: { lit?: boolean }) {
  return (
    <div className="flex h-full flex-col justify-between py-10 sm:py-12">
      {brandRows.map((row, rowIdx) => {
        const track = [...row, ...row, ...row];
        const dirClass = rowIdx === 1 ? 'animate-marquee-right' : 'animate-marquee-left';
        const durations = ['30s', '36s', '33s'];

        return (
          <div
            key={`${rowIdx}-${lit ? 'lit' : 'dim'}`}
            className="w-full overflow-hidden flex select-none"
          >
            <div
              className={`${dirClass} flex items-center gap-12 sm:gap-16 shrink-0`}
              style={{ animationDuration: durations[rowIdx] }}
            >
              {track.map((brand, idx) => (
                <div
                  key={`${rowIdx}-${brand.name}-${idx}`}
                  className={`flex h-14 items-center gap-3 whitespace-nowrap shrink-0 ${
                    lit ? 'text-slate-900' : 'text-slate-900 sm:text-slate-400'
                  }`}
                >
                  <div
                    className={`flex items-center justify-center shrink-0 ${
                      brand.isMD ? 'h-9 w-12' : 'h-7 w-11'
                    }`}
                  >
                    <img
                      src={brand.logo}
                      alt={lit ? '' : `${brand.name} logo`}
                      aria-hidden={lit || undefined}
                      className={`max-h-full max-w-full w-auto object-contain ${
                        lit ? 'opacity-100' : 'opacity-100 sm:grayscale sm:opacity-45'
                      }`}
                    />
                  </div>
                  <span className={`font-heading text-[22px] sm:text-[24px] ${brand.type}`}>
                    {brand.name}
                  </span>
                </div>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default function BrandLogoMarquee() {
  const stageRef = useRef<HTMLDivElement>(null);
  const glassRef = useRef<HTMLDivElement>(null);
  const pacingRef = useRef<AnimationPlaybackControls | null>(null);
  const reducedMotion = useReducedMotion() ?? false;
  const filterId = useId();
  const [refraction, setRefraction] = useState('');
  const x = useSpring(0.5, SPRING);
  const y = useSpring(0.5, SPRING);

  useMotionValueEvent(x, 'change', (value) =>
    glassRef.current?.style.setProperty('--x', `${value}`)
  );
  useMotionValueEvent(y, 'change', (value) =>
    glassRef.current?.style.setProperty('--y', `${value}`)
  );

  useEffect(() => {
    const frame = requestAnimationFrame(() => setRefraction(drawRefraction()));
    return () => cancelAnimationFrame(frame);
  }, []);

  function move(nextX: number, nextY: number) {
    const how = reducedMotion ? 'jump' : 'set';
    x[how](clamp(nextX));
    y[how](clamp(nextY));
  }

  // Slow down or restore all marquee tracks together so both walls stay perfectly aligned
  function pace(rate: number) {
    const tracks = stageRef.current?.getAnimations({ subtree: true }) ?? [];
    pacingRef.current?.stop();
    pacingRef.current = animate(tracks[0]?.playbackRate ?? 1, rate, {
      duration: 0.6,
      onUpdate: (value) => {
        for (const track of tracks) track.playbackRate = value;
      },
    });
  }

  function follow(event: PointerEvent<HTMLDivElement>) {
    const box = event.currentTarget.getBoundingClientRect();
    move(
      (event.clientX - box.left) / box.width,
      (event.clientY - box.top) / box.height
    );
  }

  function rest() {
    move(0.5, 0.5);
    pace(1);
  }

  return (
    <section
      className="w-full bg-white text-slate-900 py-14 sm:py-16 lg:py-20 min-h-[100svh] flex flex-col justify-center border-y border-slate-200 relative overflow-hidden"
      id="brand-sliding-marquee"
    >
      {/* Header */}
      <ScrollReveal direction="up" delay={0}>
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 mb-10 sm:mb-14 text-center relative z-10 space-y-2">
          <span className="text-xs font-semibold text-red-600 block">
            Built around every platform
          </span>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-slate-900 uppercase tracking-tight font-heading">
            Supported <span className="text-red-600">Two-Wheeler Brands</span> &amp; Standards
          </h2>
          <p className="text-slate-600 text-xs sm:text-sm max-w-2xl mx-auto leading-relaxed font-sans">
            MD AutoTech manufactures replacement shock absorbers and front fork assemblies for major Indian two-wheeler platforms.
          </p>
        </div>
      </ScrollReveal>

      {/* Refracting Chromatic Glass Lens Stage */}
      <ScrollReveal direction="up" delay={120}>
        <div
          ref={stageRef}
          onPointerEnter={() => pace(0.35)}
          onPointerDown={follow}
          onPointerMove={follow}
          onPointerLeave={rest}
          className="relative w-full h-[340px] sm:h-[380px] touch-pan-y select-none"
          style={{ containerType: 'size' } as CSSProperties}
        >
          {/* Base Grayscale Wall with Soft Edge Fade */}
          <div
            className="h-full"
            style={{
              WebkitMaskImage:
                'linear-gradient(to right, transparent, black 12%, black 88%, transparent)',
              maskImage:
                'linear-gradient(to right, transparent, black 12%, black 88%, transparent)',
            }}
          >
            <LogoWall />
          </div>

          {/* Refracting Glass Lens */}
          <div
            ref={glassRef}
            style={
              {
                '--x': 0.5,
                '--y': 0.5,
                width: LENS,
                height: LENS,
                transform: `translate(calc(var(--x) * 100cqw - 50%), calc(var(--y) * 100cqh - 50%))`,
              } as CSSProperties
            }
            className="hidden sm:block pointer-events-none absolute top-0 left-0 rounded-full shadow-[0_2px_4px_#0000001f,0_18px_32px_-10px_#0000004d,0_40px_60px_-20px_#00000040] will-change-transform z-20"
          >
            <div
              aria-hidden="true"
              className="bg-white absolute inset-0 overflow-hidden rounded-full"
            >
              <div
                className="bg-white absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 overflow-hidden"
                style={{
                  width: FIELD,
                  height: FIELD,
                  filter: refraction ? `url(#${filterId})` : undefined,
                }}
              >
                <div
                  className="h-[100cqh] w-[100cqw] origin-top-left"
                  style={{
                    transform: `translate(calc(${FIELD / 2}px - var(--x) * ${ZOOM * 100}cqw), calc(${FIELD / 2}px - var(--y) * ${ZOOM * 100}cqh)) scale(${ZOOM})`,
                  }}
                >
                  <LogoWall lit />
                </div>
              </div>
            </div>

            {/* Specular Lens Dome & Rim Highlights */}
            <div
              aria-hidden="true"
              className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_50%_50%,transparent_62%,#ffffff40_67%,#0000001f_71%),radial-gradient(60%_34%_at_38%_10%,#ffffffb3,transparent)] shadow-[inset_0_0_0_1px_#ffffffb3,inset_0_1px_3px_1px_#fff,inset_0_-10px_22px_-6px_#0000002e,inset_0_0_14px_#00000026]"
            />

            {/* SVG Chromatic Aberration Refraction Filter */}
            <svg aria-hidden="true" className="absolute w-0 h-0">
              <filter
                id={filterId}
                x="0"
                y="0"
                width="100%"
                height="100%"
                colorInterpolationFilters="sRGB"
              >
                <feImage href={refraction || undefined} result="map" />
                {channels.map(({ matrix, spread }) => (
                  <Fragment key={matrix}>
                    <feDisplacementMap
                      in="SourceGraphic"
                      in2="map"
                      scale={LENS * (ZOOM - 1) * spread}
                      xChannelSelector="R"
                      yChannelSelector="G"
                    />
                    <feColorMatrix values={matrix} result={`c${spread}`} />
                  </Fragment>
                ))}
                <feBlend in="c1" in2="c0.94" mode="screen" />
                <feBlend in2="c0.88" mode="screen" />
              </filter>
            </svg>
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
}
