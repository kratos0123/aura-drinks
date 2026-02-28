'use client';
// components/SplineBottle.tsx
// Uses @splinetool/react-spline for the 3D bottle.
// Replace SPLINE_URL with your own Spline scene URL.
// To create a free scene: https://spline.design
// For a fallback, we render a CSS animated bottle placeholder.

import { Suspense, useState } from 'react';
import { motion } from 'framer-motion';

// Uncomment and use real Spline when you have a scene URL:
// import Spline from '@splinetool/react-spline';
// const SPLINE_URL = 'https://prod.spline.design/YOUR_SCENE_ID/scene.splinecode';

// ─── Animated CSS Bottle Placeholder ────────────────────────────────────────
function BottlePlaceholder() {
  return (
    <div className="relative w-full h-full flex items-center justify-center">
      {/* Glow orb behind bottle */}
      <div className="absolute w-72 h-72 rounded-full bg-gradient-radial from-[#8FAB8A]/30 to-transparent blur-2xl" />

      {/* Animated SVG bottle */}
      <motion.div
        animate={{ rotateY: [0, 360] }}
        transition={{ duration: 12, repeat: Infinity, ease: 'linear' }}
        style={{ transformStyle: 'preserve-3d', perspective: 800 }}
        className="relative z-10"
      >
        <svg width="220" height="440" viewBox="0 0 220 440" fill="none">
          {/* Bottle body */}
          <defs>
            <linearGradient id="bottleGrad" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#8FAB8A" stopOpacity="0.7" />
              <stop offset="40%" stopColor="#C8D8C4" stopOpacity="0.9" />
              <stop offset="70%" stopColor="#8FAB8A" stopOpacity="0.75" />
              <stop offset="100%" stopColor="#4A6741" stopOpacity="0.6" />
            </linearGradient>
            <linearGradient id="liquidGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#7EC8C8" stopOpacity="0.8" />
              <stop offset="100%" stopColor="#4A6741" stopOpacity="0.9" />
            </linearGradient>
            <filter id="glass">
              <feGaussianBlur stdDeviation="1" result="blur" />
              <feComposite in="SourceGraphic" in2="blur" operator="over" />
            </filter>
          </defs>

          {/* Neck */}
          <path
            d="M88 80 L88 40 Q88 20 110 20 Q132 20 132 40 L132 80"
            fill="url(#bottleGrad)"
            stroke="white"
            strokeOpacity="0.3"
            strokeWidth="1"
          />
          {/* Cap */}
          <rect x="94" y="10" width="32" height="30" rx="6"
            fill="#2C2416" opacity="0.9" />

          {/* Shoulder curve */}
          <path
            d="M88 80 Q60 90 52 120 L52 360 Q52 400 110 400 Q168 400 168 360 L168 120 Q160 90 132 80 Z"
            fill="url(#bottleGrad)"
            filter="url(#glass)"
            stroke="white"
            strokeOpacity="0.25"
            strokeWidth="1"
          />

          {/* Liquid inside */}
          <clipPath id="bottleClip">
            <path d="M88 80 Q60 90 52 120 L52 360 Q52 400 110 400 Q168 400 168 360 L168 120 Q160 90 132 80 Z" />
          </clipPath>
          <g clipPath="url(#bottleClip)">
            <rect x="52" y="170" width="116" height="230" fill="url(#liquidGrad)" opacity="0.6" />
            {/* Bubbles */}
            {[
              { cx: 80, cy: 280, r: 4 },
              { cx: 130, cy: 310, r: 3 },
              { cx: 100, cy: 250, r: 2.5 },
              { cx: 145, cy: 270, r: 2 },
            ].map((b, i) => (
              <motion.circle
                key={i}
                cx={b.cx}
                cy={b.cy}
                r={b.r}
                fill="white"
                opacity="0.5"
                animate={{ cy: [b.cy, b.cy - 80, b.cy] }}
                transition={{ duration: 3 + i * 0.5, repeat: Infinity, delay: i * 0.8 }}
              />
            ))}
          </g>

          {/* Specular highlight */}
          <path
            d="M85 130 Q82 200 84 320"
            stroke="white"
            strokeOpacity="0.5"
            strokeWidth="4"
            strokeLinecap="round"
          />
          <path
            d="M92 100 Q90 140 91 190"
            stroke="white"
            strokeOpacity="0.25"
            strokeWidth="2"
            strokeLinecap="round"
          />

          {/* Label */}
          <rect x="66" y="200" width="88" height="110" rx="8"
            fill="white" opacity="0.15" />
          <text x="110" y="248" textAnchor="middle"
            fontFamily="Georgia, serif" fontSize="13" fill="white" opacity="0.9">
            AURA
          </text>
          <text x="110" y="266" textAnchor="middle"
            fontFamily="sans-serif" fontSize="8" fill="white" opacity="0.7" letterSpacing="3">
            NATURE DISTILLED
          </text>
          <line x1="76" y1="275" x2="144" y2="275" stroke="white" strokeOpacity="0.3" strokeWidth="0.5" />
          <text x="110" y="292" textAnchor="middle"
            fontFamily="sans-serif" fontSize="8" fill="white" opacity="0.6">
            330ml
          </text>
        </svg>
      </motion.div>

      {/* Shadow */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 w-32 h-4 bg-[#2C2416]/15 blur-lg rounded-full" />
    </div>
  );
}

// ─── Export ─────────────────────────────────────────────────────────────────
export default function SplineBottle() {
  // To use real Spline 3D, uncomment below:
  // return (
  //   <div className="w-full h-full rounded-2xl overflow-hidden">
  //     <Suspense fallback={<BottlePlaceholder />}>
  //       <Spline scene={SPLINE_URL} />
  //     </Suspense>
  //   </div>
  // );

  // Fallback: animated SVG bottle
  return <BottlePlaceholder />;
}
