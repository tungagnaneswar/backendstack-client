"use client";

import { useEffect, useRef } from "react";
import type { OrbShape } from "../types";

type Particle = {
  x: number;
  y: number;
  z: number;
  tx: number;
  ty: number;
  tz: number;
  ox: number;
  oy: number;
  r: number;
  g: number;
  b: number;
  tr: number;
  tg: number;
  tb: number;
  size: number;
  tsize: number;
  seed: number;
};

const PARTICLE_COUNT = 1850;

function seededRand(i: number, salt: number): number {
  const s = Math.sin(i * 12.9898 + salt * 78.233) * 43758.5453;
  return s - Math.floor(s);
}

// Deterministic continent-like mask so the globe looks like dotted landmasses + grid
function isContinentLike(lat: number, lon: number): boolean {
  const v =
    Math.sin(lat * 3.1 + 0.4) * Math.cos(lon * 2.2 - 0.5) +
    0.55 * Math.sin(lat * 5.7 - lon * 3.1) +
    0.35 * Math.cos(lon * 4.4 + lat * 2.3);
  return v > 0.12;
}

function generateTargets(shape: OrbShape, particles: Particle[]) {
  for (let i = 0; i < particles.length; i++) {
    const p = particles[i];
    const u = seededRand(i, 1);
    const v = seededRand(i, 2);
    const w = seededRand(i, 3);

    if (shape === "stack" || shape === "database") {
      // Three tiers of the BackendStack mark, or circular database platters.
      const layer = i % 3;
      const side = Math.floor(i / 3) % 4;
      const lid = w < .24;
      const edge = w > .58;
      const light = !lid && !edge && side === 0 && u > .68 && u < .88;
      const radius = shape === "stack" ? .78 : .87;
      const along = (u * 2 - 1) * radius;
      const theta = 2 * Math.PI * u;
      const distance = lid ? Math.sqrt(v) : 1;
      p.tx = shape === "database" ? distance * radius * Math.cos(theta)
        : lid ? along : [along, radius, -along, -radius][side];
      p.tz = shape === "database" ? distance * radius * Math.sin(theta)
        : lid ? (v * 2 - 1) * radius : [radius, -along, -radius, along][side];
      p.ty = (layer - 1) * .54 + (lid ? -.115 : edge ? (v > .5 ? .115 : -.115) : (v - .5) * .23);
      const gold = light || (layer === 0 && edge && v <= .5);
      p.tr = gold ? 255 : edge ? 172 : 74;
      p.tg = gold ? 205 : edge ? 255 : 215;
      p.tb = gold ? 100 : edge ? 215 : 171;
      p.tsize = edge ? 1.55 : light ? 2.5 : 1.1;
    } else if (shape === "nebula") {
      // Screenshot #2: dense glowing core surrounded by soft swirling 3D spherical energy cloud
      const radius = 0.25 + Math.pow(u, 0.55) * 1.12;
      const theta = v * Math.PI * 2;
      const phi = Math.acos(2 * w - 1);
      p.tx = radius * Math.sin(phi) * Math.cos(theta);
      p.ty = radius * Math.sin(phi) * Math.sin(theta);
      p.tz = radius * Math.cos(phi);
      const isCore = radius < 0.55;
      p.tr = isCore ? 120 : 195 + Math.floor(u * 60);
      p.tg = isCore ? 155 : 210 + Math.floor(v * 45);
      p.tb = 255;
      p.tsize = isCore ? 1.8 : 0.9 + w * 1.25;
    } else if (shape === "globe") {
      // Screenshot #1: dotted 3D globe + tilted golden equatorial orbital ring
      if (i < PARTICLE_COUNT * 0.78) {
        const idx = i;
        const total = Math.floor(PARTICLE_COUNT * 0.78);
        // Fibonacci sphere lattice for crisp dotted globe look
        const ga = Math.PI * (3 - Math.sqrt(5));
        const y = 1 - (idx / (total - 1)) * 2;
        const rSlice = Math.sqrt(Math.max(0, 1 - y * y));
        const theta = ga * idx;
        const x = Math.cos(theta) * rSlice;
        const z = Math.sin(theta) * rSlice;
        const lat = Math.asin(y);
        const lon = Math.atan2(z, x);
        const land = isContinentLike(lat, lon);
        const rad = 0.88;
        p.tx = x * rad;
        p.ty = y * rad;
        p.tz = z * rad;
        if (land) {
          p.tr = 235;
          p.tg = 240;
          p.tb = 255;
          p.tsize = 1.65;
        } else {
          p.tr = 92;
          p.tg = 108;
          p.tb = 235;
          p.tsize = 0.95;
        }
      } else {
        // Tilted warm gold ring around globe
        const ringIdx = i - Math.floor(PARTICLE_COUNT * 0.78);
        const ringTotal = PARTICLE_COUNT - Math.floor(PARTICLE_COUNT * 0.78);
        const angle = (ringIdx / ringTotal) * Math.PI * 2 + (u - 0.5) * 0.04;
        const rad = 1.14 + (v - 0.5) * 0.04;
        const rx = Math.cos(angle) * rad;
        const rz = Math.sin(angle) * rad;
        const ry = (w - 0.5) * 0.03;
        // Tilt ring by ~16 deg
        const tilt = 0.28;
        p.tx = rx;
        p.ty = ry * Math.cos(tilt) - rz * Math.sin(tilt);
        p.tz = ry * Math.sin(tilt) + rz * Math.cos(tilt);
        p.tr = 245;
        p.tg = 196;
        p.tb = 95;
        p.tsize = 1.35;
      }
    } else if (shape === "orbit") {
      // Screenshot #3: dotted planet + glowing moon + blue-to-gold orbital trail
      if (i < PARTICLE_COUNT * 0.56) {
        const idx = i;
        const total = Math.floor(PARTICLE_COUNT * 0.56);
        const ga = Math.PI * (3 - Math.sqrt(5));
        const y = 1 - (idx / (total - 1)) * 2;
        const rSlice = Math.sqrt(Math.max(0, 1 - y * y));
        const theta = ga * idx;
        const x = Math.cos(theta) * rSlice;
        const z = Math.sin(theta) * rSlice;
        const land = isContinentLike(Math.asin(y), Math.atan2(z, x));
        const rad = 0.56;
        p.tx = x * rad - 0.08;
        p.ty = y * rad;
        p.tz = z * rad;
        p.tr = land ? 225 : 92;
        p.tg = land ? 232 : 112;
        p.tb = 255;
        p.tsize = land ? 1.45 : 0.85;
      } else if (i < PARTICLE_COUNT * 0.78) {
        // Orbiting bright moon sphere
        const theta = v * Math.PI * 2;
        const phi = Math.acos(2 * w - 1);
        const mRad = Math.pow(u, 0.35) * 0.22;
        p.tx = 0.88 + mRad * Math.sin(phi) * Math.cos(theta);
        p.ty = -0.22 + mRad * Math.sin(phi) * Math.sin(theta);
        p.tz = 0.12 + mRad * Math.cos(phi);
        p.tr = 238;
        p.tg = 242;
        p.tb = 255;
        p.tsize = 1.4;
      } else {
        // Elliptical particle orbit path transitioning indigo -> gold near moon
        const t = ((i - PARTICLE_COUNT * 0.78) / (PARTICLE_COUNT * 0.22)) * Math.PI * 2;
        const rx = Math.cos(t) * 1.16 + (u - 0.5) * 0.04;
        const rz = Math.sin(t) * 0.92 + (v - 0.5) * 0.04;
        const ry = Math.sin(t) * -0.24 + (w - 0.5) * 0.03;
        p.tx = rx;
        p.ty = ry;
        p.tz = rz;
        const nearMoon = Math.cos(t) > 0.2;
        p.tr = nearMoon ? 245 : 108;
        p.tg = nearMoon ? 196 : 122;
        p.tb = nearMoon ? 98 : 255;
        p.tsize = 1.3;
      }
    } else if (shape === "javaCup") {
      // Iconic 3D Java Coffee Cup, Handle, Saucer & Rising Steam Wisps
      const frac = i / PARTICLE_COUNT;
      if (frac < 0.44) {
        // Tapered cup wall + glowing top coffee rim (-y is UP, +y is DOWN)
        const hNorm = u; // 0 = top rim (-0.06), 1 = cup base (+0.52)
        const theta = v * Math.PI * 2;
        const radius = 0.50 - hNorm * 0.16;
        const isTopRim = hNorm < 0.08;
        const isCoffeeFill = w < 0.14 && hNorm < 0.15;
        if (isCoffeeFill) {
          const fillR = Math.sqrt(u / 0.15) * 0.45;
          p.tx = Math.cos(theta) * fillR;
          p.tz = Math.sin(theta) * fillR;
          p.ty = -0.02 + (w - 0.07) * 0.06;
          p.tr = 245;
          p.tg = 175;
          p.tb = 88;
          p.tsize = 1.25;
        } else {
          p.tx = Math.cos(theta) * radius;
          p.tz = Math.sin(theta) * radius;
          p.ty = -0.06 + hNorm * 0.58;
          p.tr = isTopRim ? 235 : 190;
          p.tg = isTopRim ? 242 : 210;
          p.tb = 255;
          p.tsize = isTopRim ? 1.6 : 1.3;
        }
      } else if (frac < 0.57) {
        // Curved D-shaped handle on +x side
        const t = u * Math.PI - Math.PI / 2; // -pi/2 .. +pi/2
        const tubeAngle = v * Math.PI * 2;
        const tubeR = 0.048 * Math.sqrt(w);
        const arcCenterX = 0.45;
        const arcCenterY = 0.21;
        const arcRx = 0.30;
        const arcRy = 0.21;
        const hx = arcCenterX + Math.cos(t) * arcRx;
        const hy = arcCenterY + Math.sin(t) * arcRy;
        p.tx = hx + Math.cos(tubeAngle) * tubeR * 0.6;
        p.ty = hy + Math.sin(tubeAngle) * tubeR * 0.6;
        p.tz = Math.sin(tubeAngle) * tubeR;
        p.tr = 215;
        p.tg = 228;
        p.tb = 255;
        p.tsize = 1.35;
      } else if (frac < 0.74) {
        // Wide saucer underneath cup
        const angle = u * Math.PI * 2;
        const rDisc = 0.22 + Math.pow(v, 0.7) * 0.60; // 0.22 .. 0.82
        const isRim = rDisc > 0.74;
        p.tx = Math.cos(angle) * rDisc;
        p.tz = Math.sin(angle) * rDisc;
        p.ty = 0.62 - Math.pow(Math.max(0, rDisc - 0.36), 1.4) * 0.28 + (w - 0.5) * 0.025;
        p.tr = isRim ? 115 : 175;
        p.tg = isRim ? 155 : 196;
        p.tb = 255;
        p.tsize = isRim ? 1.5 : 1.15;
      } else {
        // 3 rising animated S-curve steam plumes above the cup
        const plume = i % 3;
        const plumeX = (plume - 1) * 0.22;
        const plumeZ = (plume === 1 ? -0.08 : 0.07);
        const h = u; // 0 = just above cup (-0.16), 1 = top (-1.02)
        const wave = Math.sin(h * Math.PI * 2.4 + plume * 2.1) * (0.09 + h * 0.05);
        const spread = (1 - h * 0.35) * 0.05;
        p.tx = plumeX + wave + (v - 0.5) * spread;
        p.ty = -0.18 - h * 0.84;
        p.tz = plumeZ + Math.cos(h * Math.PI * 2.0 + plume) * 0.05 + (w - 0.5) * spread;
        // Warm Java amber-orange steam fading into electric sky blue
        p.tr = Math.round(255 - h * 110);
        p.tg = Math.round(158 + h * 45);
        p.tb = Math.round(82 + h * 170);
        p.tsize = 1.65 - h * 0.45;
      }
    } else if (shape === "springHex") {
      // Iconic 3D Spring Boot Green Extruded Hexagon Shield + Power Emblem + Orbiting Halo
      const frac = i / PARTICLE_COUNT;
      if (frac < 0.54) {
        // Pointy-top 3D extruded hexagon shell (front, back & side walls)
        const edge = i % 6;
        const a0 = (edge * Math.PI) / 3 + Math.PI / 6;
        const a1 = ((edge + 1) * Math.PI) / 3 + Math.PI / 6;
        const px = Math.cos(a0) + (Math.cos(a1) - Math.cos(a0)) * u;
        const py = Math.sin(a0) + (Math.sin(a1) - Math.sin(a0)) * u;
        const band = 0.78 + v * 0.17; // crisp hex bezel ring
        const depth = (w - 0.5) * 0.34;
        p.tx = px * band;
        p.ty = py * band;
        p.tz = depth;
        const isEdgeHighlight = v > 0.8 || Math.abs(depth) > 0.13;
        p.tr = isEdgeHighlight ? 140 : 74;
        p.tg = isEdgeHighlight ? 252 : 212;
        p.tb = isEdgeHighlight ? 175 : 108;
        p.tsize = isEdgeHighlight ? 1.55 : 1.25;
      } else if (frac < 0.72) {
        // Inner power C-ring (gap at top: -PI/2)
        const gap = 0.52;
        const span = Math.PI * 2 - gap * 2;
        const angle = -Math.PI / 2 + gap + u * span;
        const rad = 0.38 + (v - 0.5) * 0.085;
        p.tx = Math.cos(angle) * rad;
        p.ty = Math.sin(angle) * rad + 0.04;
        p.tz = (w - 0.5) * 0.36;
        p.tr = 230;
        p.tg = 255;
        p.tb = 238;
        p.tsize = 1.55;
      } else if (frac < 0.82) {
        // Vertical power stem piercing the top gap
        p.tx = (v - 0.5) * 0.11;
        p.ty = -0.50 + u * 0.48; // -0.50 up top down to -0.02 center
        p.tz = (w - 0.5) * 0.36;
        p.tr = 240;
        p.tg = 255;
        p.tb = 245;
        p.tsize = 1.65;
      } else {
        // Orbiting emerald-gold microservice ring around the hexagon
        const angle = u * Math.PI * 2;
        const rad = 1.12 + (v - 0.5) * 0.045;
        const rx = Math.cos(angle) * rad;
        const rz = Math.sin(angle) * rad;
        const ry = (w - 0.5) * 0.03;
        const tilt = 0.34;
        p.tx = rx;
        p.ty = ry * Math.cos(tilt) - rz * Math.sin(tilt);
        p.tz = ry * Math.sin(tilt) + rz * Math.cos(tilt);
        const isGoldAccent = Math.sin(angle * 2) > 0.35;
        p.tr = isGoldAccent ? 245 : 85;
        p.tg = isGoldAccent ? 210 : 235;
        p.tb = isGoldAccent ? 105 : 155;
        p.tsize = 1.3;
      }
    } else if (shape === "rings") {
      // Stacked 3D SQL storage platters + outer index halo
      const layer = i % 4;
      if (layer < 3) {
        const yOff = (layer - 1) * 0.42;
        const angle = u * Math.PI * 2;
        const rad = v > 0.35 ? 0.72 + (w - 0.5) * 0.06 : Math.sqrt(w) * 0.68;
        p.tx = Math.cos(angle) * rad;
        p.tz = Math.sin(angle) * rad;
        p.ty = yOff + (seededRand(i, 4) - 0.5) * 0.08;
        p.tr = v > 0.35 ? 128 : 205;
        p.tg = v > 0.35 ? 145 : 220;
        p.tb = 255;
        p.tsize = v > 0.35 ? 1.5 : 1.0;
      } else {
        const angle = u * Math.PI * 2;
        const rad = 1.02 + (v - 0.5) * 0.05;
        p.tx = Math.cos(angle) * rad;
        p.tz = Math.sin(angle) * rad;
        p.ty = Math.sin(angle * 2) * 0.14;
        p.tr = 245;
        p.tg = 196;
        p.tb = 95;
        p.tsize = 1.3;
      }
    } else if (shape === "lattice") {
      // Microservice polyhedron / Spring cluster nodes + connecting filaments
      const anchors = [
        [0, 0.78, 0],
        [0.72, 0.25, 0.35],
        [-0.72, 0.25, 0.35],
        [0.45, -0.58, -0.45],
        [-0.45, -0.58, -0.45],
        [0, 0.08, -0.78],
      ];
      const edges: Array<[number, number]> = [
        [0, 1], [0, 2], [0, 5], [1, 2], [1, 3], [2, 4], [3, 4], [3, 5], [4, 5], [1, 5], [2, 5],
      ];
      if (i < PARTICLE_COUNT * 0.42) {
        const a = anchors[i % anchors.length];
        const r = Math.pow(u, 0.5) * 0.22;
        const theta = v * Math.PI * 2;
        const phi = Math.acos(2 * w - 1);
        p.tx = a[0] + r * Math.sin(phi) * Math.cos(theta);
        p.ty = a[1] + r * Math.sin(phi) * Math.sin(theta);
        p.tz = a[2] + r * Math.cos(phi);
        p.tr = 115;
        p.tg = 232;
        p.tb = 205;
        p.tsize = 1.5;
      } else {
        const [fromIdx, toIdx] = edges[i % edges.length];
        const a = anchors[fromIdx];
        const b = anchors[toIdx];
        const t = u;
        p.tx = a[0] + (b[0] - a[0]) * t + (v - 0.5) * 0.04;
        p.ty = a[1] + (b[1] - a[1]) * t + (w - 0.5) * 0.04;
        p.tz = a[2] + (b[2] - a[2]) * t + (seededRand(i, 5) - 0.5) * 0.04;
        p.tr = 175;
        p.tg = 190;
        p.tb = 255;
        p.tsize = 1.1;
      }
    } else if (shape === "helix") {
      // Double helix / JVM bytecode vortex
      const t = u * Math.PI * 4.2 - Math.PI * 2.1;
      const strand = i % 2 === 0 ? 0 : Math.PI;
      const isRung = i % 7 === 0;
      if (isRung) {
        const frac = (v - 0.5) * 2;
        p.tx = Math.cos(t) * 0.62 * frac;
        p.tz = Math.sin(t) * 0.62 * frac;
        p.ty = (t / (Math.PI * 2.1)) * 0.85;
        p.tr = 245;
        p.tg = 196;
        p.tb = 95;
        p.tsize = 1.25;
      } else {
        const rad = 0.62 + (v - 0.5) * 0.09;
        p.tx = Math.cos(t + strand) * rad;
        p.tz = Math.sin(t + strand) * rad;
        p.ty = (t / (Math.PI * 2.1)) * 0.85 + (w - 0.5) * 0.06;
        p.tr = strand === 0 ? 120 : 215;
        p.tg = strand === 0 ? 145 : 225;
        p.tb = 255;
        p.tsize = 1.45;
      }
    } else {
      // Harmonic wave sphere for Voice AI
      const idx = i;
      const ga = Math.PI * (3 - Math.sqrt(5));
      const y = 1 - (idx / (PARTICLE_COUNT - 1)) * 2;
      const rSlice = Math.sqrt(Math.max(0, 1 - y * y));
      const theta = ga * idx;
      const ripple = 0.78 + 0.18 * Math.sin(y * 7) * Math.cos(theta * 3);
      p.tx = Math.cos(theta) * rSlice * ripple;
      p.ty = y * ripple;
      p.tz = Math.sin(theta) * rSlice * ripple;
      p.tr = 115;
      p.tg = 175;
      p.tb = 255;
      p.tsize = 1.35;
    }
  }
}

export function OrbParticleCanvas({
  shape,
  compact = false,
  appearance = "cosmic",
  paused = false,
  label = "Interactive 3D model",
}: {
  shape: OrbShape;
  compact?: boolean;
  appearance?: "cosmic" | "adaptive";
  paused?: boolean;
  label?: string;
}) {
  const pausedRef = useRef(paused);
  useEffect(() => { pausedRef.current = paused; }, [paused]);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const shapeRef = useRef<OrbShape>(shape);
  const appearanceRef = useRef(appearance);
  const particlesRef = useRef<Particle[] | null>(null);

  useEffect(() => {
    shapeRef.current = shape;
    appearanceRef.current = appearance;
    if (particlesRef.current) {
      generateTargets(shape, particlesRef.current);
    }
  }, [shape, appearance]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    if (!particlesRef.current) {
      particlesRef.current = Array.from({ length: PARTICLE_COUNT }, (_, i) => ({
        x: (seededRand(i, 10) - 0.5) * 2,
        y: (seededRand(i, 11) - 0.5) * 2,
        z: (seededRand(i, 12) - 0.5) * 2,
        tx: 0,
        ty: 0,
        tz: 0,
        ox: 0,
        oy: 0,
        r: 120,
        g: 145,
        b: 255,
        tr: 120,
        tg: 145,
        tb: 255,
        size: 1.2,
        tsize: 1.2,
        seed: seededRand(i, 13) * Math.PI * 2,
      }));
      generateTargets(shapeRef.current, particlesRef.current);
    }

    let rafId = 0;
    let width = 480;
    let height = 480;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const stack = shapeRef.current === "stack" || shapeRef.current === "database";
    const tilt = stack ? .43 : .18;
    let rotY = stack ? .68 : .18;
    let rotX = tilt;
    let visible = false;
    let dirty = true;
    let clock = 0;
    let velY = 0;
    let isDragging = false;
    let lastDragX = 0;
    let lastDragY = 0;
    let hoverTargetX = 0;
    let hoverTargetY = 0;
    let hoverX = 0;
    let hoverY = 0;
    let pointerTargetX = width / 2;
    let pointerTargetY = height / 2;
    let pointerX = width / 2;
    let pointerY = height / 2;
    let pointerTargetAlpha = 0;
    let pointerAlpha = 0;

    const resize = () => {
      dirty = true;
      const parent = canvas.parentElement;
      if (!parent) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = parent.clientWidth || 480;
      height = parent.clientHeight || 480;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    const ro = new ResizeObserver(resize);
    if (canvas.parentElement) ro.observe(canvas.parentElement);

    const onPointerDown = (e: PointerEvent) => {
      isDragging = true;
      lastDragX = e.clientX;
      lastDragY = e.clientY;
      canvas.setPointerCapture(e.pointerId);
    };
    const onPointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / Math.max(1, rect.width) - 0.5;
      const ny = (e.clientY - rect.top) / Math.max(1, rect.height) - 0.5;
      dirty = true;
      hoverTargetY = nx * 0.08;
      hoverTargetX = ny * 0.06;
      pointerTargetX = e.clientX - rect.left;
      pointerTargetY = e.clientY - rect.top;
      pointerTargetAlpha = 1;
      if (isDragging) {
        const dx = e.clientX - lastDragX;
        const dy = e.clientY - lastDragY;
        velY = dx * 0.0055;
        rotY += velY;
        rotX = Math.max(-0.35, Math.min(0.55, rotX + dy * 0.0045));
        lastDragX = e.clientX;
        lastDragY = e.clientY;
      }
    };
    const onPointerUp = (e: PointerEvent) => {
      isDragging = false;
      if (canvas.hasPointerCapture(e.pointerId)) {
        canvas.releasePointerCapture(e.pointerId);
      }
    };
    const onPointerLeave = () => {
      dirty = true;
      hoverTargetX = 0;
      hoverTargetY = 0;
      pointerTargetAlpha = 0;
    };

    canvas.addEventListener("pointerdown", onPointerDown);
    canvas.addEventListener("pointermove", onPointerMove);
    canvas.addEventListener("pointerup", onPointerUp);
    canvas.addEventListener("pointercancel", onPointerUp);
    canvas.addEventListener("pointerleave", onPointerLeave);

    let lastTime = performance.now();
    const render = (now: number) => {
      const dt = Math.min(35, now - lastTime);
      lastTime = now;
      const still = reduced.matches || pausedRef.current;
      if (still && !dirty) {
        rafId = requestAnimationFrame(render);
        return;
      }
      dirty = false;
      if (!still) clock += dt;
      const tSec = clock / 1000;

      // Calm rotation when idle, smooth inertia glide after holding & dragging
      if (!isDragging && !still) {
        // Keep recognizable silhouettes facing the reader while idling.
        rotY += dt * .00012 * Math.cos(tSec * .48) + velY;
        velY *= Math.exp(-dt * 0.0045);
        const baseTiltX = tilt + 0.03 * Math.sin(tSec * 0.45);
        rotX += (baseTiltX - rotX) * (1 - Math.exp(-dt * 0.002));
      }

      const damp = 1 - Math.exp(-dt * 0.0045);
      hoverX += (hoverTargetX - hoverX) * damp;
      hoverY += (hoverTargetY - hoverY) * damp;

      const pointerDamp = 1 - Math.exp(-dt * 0.0085);
      pointerX += (pointerTargetX - pointerX) * pointerDamp;
      pointerY += (pointerTargetY - pointerY) * pointerDamp;
      pointerAlpha += (pointerTargetAlpha - pointerAlpha) * (1 - Math.exp(-dt * 0.006));

      const activeShape = shapeRef.current;
      const particles = particlesRef.current!;
      const scale = Math.min(width, height) * (stack ? .305 : compact ? .405 : .34);
      const cx = width / 2;
      const cy = height / 2;

      ctx.clearRect(0, 0, width, height);

      const isLightSurface =
        appearanceRef.current === "adaptive" &&
        !document.documentElement.classList.contains("dark");

      // Center radial glow bloom tuned per active object and surface theme
      const baseGlowAlpha =
        activeShape === "nebula" || activeShape === "wave"
          ? 0.65 + 0.12 * Math.sin(tSec * 2.2)
          : activeShape === "springHex" || activeShape === "javaCup"
            ? 0.30 + 0.05 * Math.sin(tSec * 2.0)
            : 0.22;
      const coreAlpha = isLightSurface ? baseGlowAlpha * 0.45 : baseGlowAlpha;
      const glow = ctx.createRadialGradient(cx, cy, 0, cx, cy, scale * 0.85);
      if (activeShape === "springHex") {
        glow.addColorStop(0, `rgba(${isLightSurface ? "16, 185, 129" : "74, 222, 128"}, ${coreAlpha.toFixed(2)})`);
        glow.addColorStop(0.45, `rgba(${isLightSurface ? "20, 184, 166" : "34, 197, 94"}, ${(coreAlpha * 0.38).toFixed(2)})`);
      } else if (activeShape === "javaCup") {
        glow.addColorStop(0, `rgba(${isLightSurface ? "234, 88, 12" : "251, 146, 60"}, ${(coreAlpha * 0.85).toFixed(2)})`);
        glow.addColorStop(0.45, `rgba(${isLightSurface ? "37, 99, 235" : "96, 130, 255"}, ${(coreAlpha * 0.42).toFixed(2)})`);
      } else {
        glow.addColorStop(0, `rgba(${isLightSurface ? "20, 184, 166" : "68, 118, 255"}, ${coreAlpha.toFixed(2)})`);
        glow.addColorStop(0.45, `rgba(${isLightSurface ? "99, 102, 241" : "74, 88, 235"}, ${(coreAlpha * 0.38).toFixed(2)})`);
      }
      glow.addColorStop(1, isLightSurface ? "rgba(255, 255, 255, 0)" : "rgba(10, 12, 24, 0)");
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(cx, cy, scale * 0.85, 0, Math.PI * 2);
      ctx.fill();

      const cosY = Math.cos(rotY + hoverY);
      const sinY = Math.sin(rotY + hoverY);
      const cosX = Math.cos(rotX + hoverX);
      const sinX = Math.sin(rotX + hoverX);

      const lerpRate = still || clock === dt ? 1 : Math.min(1, dt * 0.0075);
      const springRate = 1 - Math.exp(-dt * 0.009);
      const sigma = compact ? 30 : 38;
      const twoSigmaSq = 2 * sigma * sigma;
      const maxPush = compact ? 15 : 22;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += (p.tx - p.x) * lerpRate;
        p.y += (p.ty - p.y) * lerpRate;
        p.z += (p.tz - p.z) * lerpRate;
        p.r += (p.tr - p.r) * lerpRate;
        p.g += (p.tg - p.g) * lerpRate;
        p.b += (p.tb - p.b) * lerpRate;
        p.size += (p.tsize - p.size) * lerpRate;

        // Subtle organic drift in nebula/wave modes
        let px = p.x;
        let py = p.y;
        let pz = p.z;
        if (activeShape === "nebula" || activeShape === "wave") {
          const pulse = 1 + 0.045 * Math.sin(tSec * 2.1 + p.seed);
          px *= pulse;
          py *= pulse;
          pz *= pulse;
        } else if (activeShape === "javaCup" && py < -0.15) {
          // Rising steam shimmer above the coffee cup
          px += 0.028 * Math.sin(tSec * 3.0 + p.seed + py * 5.0);
          pz += 0.02 * Math.cos(tSec * 2.6 + p.seed);
        } else if (activeShape === "springHex") {
          const breathe = 1 + 0.015 * Math.sin(tSec * 2.0 + p.seed);
          px *= breathe;
          py *= breathe;
        }

        // Rotate around Y then X
        const x1 = px * cosY - pz * sinY;
        const z1 = px * sinY + pz * cosY;
        const y2 = py * cosX - z1 * sinX;
        const z2 = py * sinX + z1 * cosX;

        const focal = stack ? 5.4 : 3.1;
        const perspective = focal / (focal - z2);
        const baseX = cx + x1 * scale * perspective;
        const baseY = cy + y2 * scale * perspective;

        // Gentle damped Gaussian hover parting that never distorts the overall 3D object
        let targetOx = 0;
        let targetOy = 0;
        if (pointerAlpha > 0.01) {
          const dx = baseX - pointerX;
          const dy = baseY - pointerY;
          const distSq = dx * dx + dy * dy;
          if (distSq < twoSigmaSq * 4.5) {
            const dist = Math.sqrt(distSq) || 0.001;
            const mag = Math.exp(-distSq / twoSigmaSq) * maxPush * pointerAlpha;
            targetOx = (dx / dist) * mag;
            targetOy = (dy / dist) * mag;
          }
        }
        p.ox += (targetOx - p.ox) * springRate;
        p.oy += (targetOy - p.oy) * springRate;

        const sx = baseX + p.ox;
        const sy = baseY + p.oy;

        const depthAlpha = Math.max(
          stack ? 0.38 : isLightSurface ? 0.28 : 0.14,
          Math.min(1, (z2 + 1.25) / 2.2)
        );
        const dotR = Math.max(0.55, p.size * perspective * (compact ? 0.85 : 1));

        let pr = p.r;
        let pg = p.g;
        let pb = p.b;
        if (appearanceRef.current === "cosmic" && pb > pr && pb > pg) {
          // Mint and warm white replace the blue cast on the forest-green surface.
          pr = Math.max(85, pr);
          pg = Math.min(255, pg + 46);
          pb = Math.min(217, pb);
        }
        if (isLightSurface) {
          // Adapt pale cosmic tones to crisp high-contrast teal/indigo/amber/emerald on light backgrounds
          if (p.g > p.r + 35 && p.g > p.b + 20) {
            pr = 5;
            pg = 150;
            pb = 105;
          } else if (p.r > 210 && p.b < 140) {
            pr = 217;
            pg = 119;
            pb = 6;
          } else if (p.r > 180 && p.g > 185 && p.b > 220) {
            pr = 15;
            pg = 118;
            pb = 110;
          } else {
            pr = 67;
            pg = 56;
            pb = 202;
          }
        }

        ctx.fillStyle = `rgba(${Math.round(pr)}, ${Math.round(pg)}, ${Math.round(
          pb
        )}, ${depthAlpha.toFixed(2)})`;
        ctx.beginPath();
        ctx.arc(sx, sy, dotR, 0, Math.PI * 2);
        ctx.fill();
      }

      rafId = requestAnimationFrame(render);
    };

    const observer = new IntersectionObserver(([entry]) => {
      if (visible === entry.isIntersecting) return;
      visible = entry.isIntersecting;
      if (visible) rafId = requestAnimationFrame(render);
      else cancelAnimationFrame(rafId);
    });
    observer.observe(canvas);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(rafId);
      ro.disconnect();
      canvas.removeEventListener("pointerdown", onPointerDown);
      canvas.removeEventListener("pointermove", onPointerMove);
      canvas.removeEventListener("pointerup", onPointerUp);
      canvas.removeEventListener("pointercancel", onPointerUp);
      canvas.removeEventListener("pointerleave", onPointerLeave);
    };
  }, [compact, shape]);

  return (
    <canvas
      ref={canvasRef}
      className="w-full h-full touch-pan-y cursor-grab active:cursor-grabbing"
      aria-label={label}
    />
  );
}
