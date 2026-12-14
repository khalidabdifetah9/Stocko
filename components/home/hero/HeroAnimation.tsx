"use client";

import React, { useEffect, useRef } from "react";

const DOT_GAP = 8;
const DOT_COLOR = "254, 244, 236";

const waves = [
  { cycles: 1.5, amplitude: 0.25, speed: 0.0004, phase: 0, rows: 5 },
  { cycles: 1.5, amplitude: 0.25, speed: 0.0004, phase: Math.PI, rows: 5 },
  { cycles: 2.5, amplitude: 0.1, speed: -0.0003, phase: 1, rows: 2 },
];

const labels = [
  { text: "SYS_OK // ALERTS ACTIVE", position: "top-4 left-4 md:left-[10%]" },
  {
    text: "STOCKO // BATCH MATRIX",
    position: "top-4 left-[35%] hidden md:block",
  },
  {
    text: "BRANCH_01 // BRANCH_02 // BRANCH_03",
    position: "top-12 left-[55%] hidden lg:block",
  },
  {
    text: "EXPIRY_WARNING: 30D / 60D",
    position: "bottom-4 left-4 md:left-[30%]",
  },
];

const badges = [
  { text: "30d", position: "bottom-12 left-[25%]" },
  { text: "60d", position: "top-16 left-[48%] hidden md:block" },
  { text: "90d", position: "top-10 right-[10%]" },
];

const draw = (
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  time: number,
) => {
  ctx.clearRect(0, 0, width, height);

  for (let x = 0; x < width; x += DOT_GAP) {
    for (const wave of waves) {
      const angle =
        (x / width) * Math.PI * 2 * wave.cycles +
        time * wave.speed +
        wave.phase;
      const centerY = height / 2 + Math.sin(angle) * height * wave.amplitude;
      const snappedY = Math.round(centerY / DOT_GAP) * DOT_GAP;

      for (let row = -wave.rows; row <= wave.rows; row++) {
        const fade = 1 - Math.abs(row) / (wave.rows + 1);
        ctx.fillStyle = `rgba(${DOT_COLOR}, ${fade * 0.8})`;
        ctx.fillRect(x, snappedY + row * DOT_GAP, 2, 2);
      }
    }
  }
};

const HeroAnimation = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    let frame = 0;

    const resize = () => {
      const ratio = window.devicePixelRatio || 1;
      canvas.width = canvas.clientWidth * ratio;
      canvas.height = canvas.clientHeight * ratio;
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      draw(ctx, canvas.clientWidth, canvas.clientHeight, 0);
    };

    const animate = (time: number) => {
      draw(ctx, canvas.clientWidth, canvas.clientHeight, time);
      if (!reduceMotion) frame = requestAnimationFrame(animate);
    };

    resize();
    window.addEventListener("resize", resize);
    frame = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div
      className="relative h-48 sm:h-60 lg:h-80 overflow-hidden border-b border-line"
      style={{
        backgroundImage:
          "linear-gradient(to right, rgba(140,200,140,0.12) 1px, transparent 1px), linear-gradient(to bottom, rgba(140,200,140,0.12) 1px, transparent 1px)",
        backgroundSize: "24px 24px",
      }}
    >
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />

      {labels.map((label) => (
        <span
          key={label.text}
          className={`absolute font-mono text-[10px] md:text-xs opacity-70 tracking-wider ${label.position}`}
        >
          {label.text}
        </span>
      ))}

      {badges.map((badge) => (
        <span
          key={badge.text}
          className={`absolute animate-pulse border border-accent/50 rounded-md px-2 py-0.5 font-mono text-xs ${badge.position}`}
        >
          {badge.text}
        </span>
      ))}
    </div>
  );
};

export default HeroAnimation;
