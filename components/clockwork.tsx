'use client';

import { useEffect, useRef } from 'react';
import styles from './clockwork.module.css';

const wheelTeeth = 32;
const pinionTeeth = 20;

function Gear({ teeth, id }: { teeth: number; id: string }) {
  // A shared tooth pitch keeps both wheels in mesh.
  const radius = teeth * 2.5;
  const spokes = teeth === wheelTeeth ? 8 : 5;
  return (
    <g id={id} fill="url(#brass)" stroke="#4d2409" strokeWidth="1">
      {Array.from({ length: teeth }, (_, i) => (
        <path
          key={i}
          transform={`rotate(${(i * 360) / teeth}) translate(0 ${-radius})`}
          d="M-5 8 -4 0 -2.6 -5 H2.6 L4 0 5 8"
        />
      ))}
      {Array.from({ length: spokes }, (_, i) => (
        <g key={i} transform={`rotate(${(i * 360) / spokes})`}>
          <path d={`M-8 -15 L-4 ${13 - radius} h8 L8 -15Z`} />
          <path d={`M-3 -18 L-1 ${16 - radius}`} stroke="#ffe2a1" />
        </g>
      ))}
      <circle r={radius - 11} fill="none" stroke="url(#brass)" strokeWidth="13" />
      <circle r={radius - 7} fill="none" stroke="#ffe2a1" />
      <circle r={radius - 14} fill="none" />
      <circle r={radius - 11} fill="none" strokeDasharray="1 5" strokeWidth="2" />
      <circle r="20" />
      <circle r="15" fill="#331805" stroke="#ffe2a1" />
      <circle r="11" />
      <path d="M-6 0H6" strokeWidth="3" />
    </g>
  );
}

export function Clockwork() {
  const frame = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const element = frame.current!;
    const motion = window.matchMedia(
      '(min-width: 1001px) and (prefers-reduced-motion: no-preference)',
    );
    let pending = 0;
    function rotate() {
      pending = 0;
      element.style.setProperty('--turn', `${window.scrollY * 0.1}deg`);
    }
    function onScroll() {
      if (!pending) pending = requestAnimationFrame(rotate);
    }
    function stop() {
      window.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(pending);
      pending = 0;
    }
    function sync() {
      stop();
      if (motion.matches) {
        rotate();
        window.addEventListener('scroll', onScroll, { passive: true });
      }
    }
    sync();
    motion.addEventListener('change', sync);
    return () => {
      stop();
      motion.removeEventListener('change', sync);
    };
  }, []);

  return (
    <div ref={frame} className={styles.frame} aria-hidden="true">
      <svg width="0" height="0">
        <defs>
          <linearGradient id="brass" x2="0.4" y2="1">
            <stop stopColor="#854312" />
            <stop offset=".23" stopColor="#ffd58a" />
            <stop offset=".5" stopColor="#a05c20" />
            <stop offset=".73" stopColor="#e9b55e" />
            <stop offset="1" stopColor="#613011" />
          </linearGradient>
          <Gear id="wheel" teeth={wheelTeeth} />
          <Gear id="pinion" teeth={pinionTeeth} />
        </defs>
      </svg>
      {['left', 'right'].map((side) => (
        <svg key={side} className={styles[side]} viewBox="0 0 108 350">
          <path
            d="M0 0Q35 45 30 120L28 250Q30 312 0 350Z"
            fill="#231308"
            stroke="#ae773a"
            strokeWidth="2"
          />
          <path d="M5 20V330M8 32V318" stroke="#d09c52" />
          <g transform="translate(18 120)">
            <use href="#wheel" style={{ transform: 'rotate(var(--turn, 0deg))' }} />
          </g>
          <g transform="translate(18 250)">
            <use
              href="#pinion"
              style={{
                transform: `rotate(calc(${180 / pinionTeeth}deg - var(--turn, 0deg) * ${wheelTeeth / pinionTeeth}))`,
              }}
            />
          </g>
        </svg>
      ))}
    </div>
  );
}
