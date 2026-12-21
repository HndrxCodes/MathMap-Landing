"use client";
import { useEffect, useRef, useState } from "react";

// A simplified map of the 15 topics as a globe: foundations near the bottom pole, advanced topics near the top.
type N = { id: string; label: string; h: number; a: number; from: string[] };
const NODES: N[] = [
  { id: "int", label: "Integer Operations", h: -0.8, a: 200, from: [] },
  { id: "frac", label: "Fractions & Decimals", h: -0.7, a: 320, from: [] },
  { id: "exp", label: "Exponents & Radicals", h: -0.45, a: 80, from: ["int"] },
  { id: "alg", label: "Basic Algebra", h: -0.35, a: 260, from: ["int", "frac"] },
  { id: "ratio", label: "Ratios, Percent & Word Problems", h: -0.3, a: 15, from: ["frac"] },
  { id: "stat", label: "Probability & Statistics Basics", h: -0.05, a: 50, from: ["ratio", "frac"] },
  { id: "log", label: "Logarithms", h: 0.0, a: 120, from: ["exp"] },
  { id: "fac", label: "Factoring", h: 0.1, a: 225, from: ["alg"] },
  { id: "sys", label: "Systems of Equations", h: 0.15, a: 310, from: ["alg"] },
  { id: "coord", label: "Coordinate Geometry & Graphs", h: 0.2, a: 355, from: ["alg"] },
  { id: "geo", label: "Basic Geometry & Right-Triangle Trig", h: 0.32, a: 72, from: ["ratio", "exp"] },
  { id: "fun", label: "Functions", h: 0.5, a: 330, from: ["alg", "coord"] },
  { id: "ineq", label: "Linear & Quadratic Inequalities", h: 0.55, a: 170, from: ["alg", "quad"] },
  { id: "quad", label: "Quadratic Equations", h: 0.7, a: 250, from: ["fac"] },
  { id: "lim", label: "Limits", h: 0.86, a: 300, from: ["fac", "fun"] },
];
type V3 = [number, number, number];
const BY = Object.fromEntries(NODES.map((n) => [n.id, n]));
const UNIT: Record<string, V3> = Object.fromEntries(NODES.map((n) => { const t = (n.a * Math.PI) / 180, r = Math.sqrt(1 - n.h * n.h); return [n.id, [r * Math.cos(t), n.h, r * Math.sin(t)] as V3]; }));
const EDGES = NODES.flatMap((n) => n.from.map((f) => [n.id, f] as const)); // [topic, prerequisite]
const arc = (a: V3, b: V3, n = 16): V3[] => Array.from({ length: n + 1 }, (_, i) => { const t = i / n;
  const v: V3 = [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t]; const k = (1 + 0.07 * Math.sin(Math.PI * t)) / Math.hypot(...v); return [v[0] * k, v[1] * k, v[2] * k]; });
const ARCS = EDGES.map(([c, p]) => arc(UNIT[c], UNIT[p]));
const ring = (f: (t: number) => V3, n = 72) => Array.from({ length: n + 1 }, (_, i) => f((i / n) * Math.PI * 2));
const WIRE: V3[][] = [
  ...[-0.6, -0.3, 0, 0.3, 0.6].map((h) => ring((t) => { const r = Math.sqrt(1 - h * h); return [r * Math.cos(t), h, r * Math.sin(t)]; })),
  ...[0, 30, 60, 90, 120, 150].map((d) => { const a = (d * Math.PI) / 180; return ring((t) => [Math.cos(t) * Math.cos(a), Math.sin(t), Math.cos(t) * Math.sin(a)]); }),
];
const DUST: V3[] = (() => { let s = 7; const r = () => { s = (s * 16807) % 2147483647; return s / 2147483647; };
  return Array.from({ length: 300 }, () => { const z = 2 * r() - 1, t = 2 * Math.PI * r(), q = Math.sqrt(1 - z * z); return [q * Math.cos(t), z, q * Math.sin(t)] as V3; }); })();

function ancestors(id: string) {
  const seen = new Set<string>(); const st = [id];
  while (st.length) { const c = st.pop()!; for (const f of BY[c].from) if (!seen.has(f)) { seen.add(f); st.push(f); } }
  return seen;
}
const lerp = (a: number[], b: number[], t: number) => a.map((x, i) => Math.round(x + (b[i] - x) * t));
const C1 = [34, 211, 238], C2 = [139, 92, 246], C3 = [217, 70, 239];
const grad = (t: number, a: number) => { const c = t < 0.55 ? lerp(C1, C2, t / 0.55) : lerp(C2, C3, (t - 0.55) / 0.45); return `rgba(${c[0]},${c[1]},${c[2]},${a})`; };

export default function PrereqGraph() {
  const cv = useRef<HTMLCanvasElement>(null), box = useRef<HTMLDivElement>(null);
  const [sel, setSel] = useState("lim");
  const selRef = useRef("lim"); selRef.current = sel;
  const st = useRef({ yaw: 0.6, pitch: 0.28, vy: 0, vp: 0, drag: false, idle: 0, vis: true, moved: 0, t0: 0, x0: 0, y0: 0 });

  useEffect(() => {
    const c = cv.current!, b = box.current!, ctx = c.getContext("2d"); if (!ctx) return;
    const S = st.current; let w = 0, h = 0, dpr = 1, raf = 0, last = performance.now(); let nodes: { id: string; x: number; y: number; s: number; z: number }[] = [];
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const resize = () => { const r = b.getBoundingClientRect(); w = r.width; h = r.height; dpr = Math.min(devicePixelRatio || 1, 2); c.width = w * dpr; c.height = h * dpr; };
    resize(); const ro = new ResizeObserver(resize); ro.observe(b);
    const io = new IntersectionObserver(([e]) => { S.vis = e.isIntersecting; }, { threshold: 0.02 }); io.observe(b);
    const R = 1.6, D = 5.6;

    const frame = (now: number) => {
      raf = requestAnimationFrame(frame); const dt = Math.min((now - last) / 1000, 0.05); last = now;
      if (!S.vis || document.hidden) return;
      if (!S.drag) {
        S.yaw += S.vy * dt; S.pitch = Math.max(-0.6, Math.min(0.8, S.pitch + S.vp * dt)); S.vy *= Math.pow(0.04, dt); S.vp *= Math.pow(0.04, dt);
        S.idle += dt; if (!reduce && S.idle > 1.2 && Math.abs(S.vy) < 0.05) S.yaw += 0.14 * dt;
        if (Math.abs(S.vp) < 0.05) S.pitch += (0.28 - S.pitch) * dt * 0.6;
      }
      const cy = Math.cos(S.yaw), sy = Math.sin(S.yaw), cp = Math.cos(S.pitch), sp = Math.sin(S.pitch), U = Math.min(w, h) * 0.22;
      const P = (v: V3): [number, number, number, number] => { const x = v[0] * R, y = v[1] * R, z = v[2] * R;
        const x1 = x * cy - z * sy, z1 = x * sy + z * cy, y2 = y * cp - z1 * sp, z2 = y * sp + z1 * cp, s = D / (D - z2);
        return [w / 2 + x1 * s * U, h / 2 - y2 * s * U, z2, s]; };
      const da = (z: number) => (z / R + 1) / 2; // 0 back .. 1 front
      const cur = selRef.current, anc = ancestors(cur), chain = new Set([cur, ...anc]);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, w, h);
      const pulse = reduce ? 0.5 : (Math.sin(now / 520) + 1) / 2;
      // atmosphere
      const g0 = ctx.createRadialGradient(w / 2, h / 2, U * R * 0.2, w / 2, h / 2, U * R * 1.55);
      g0.addColorStop(0, "rgba(91,91,255,.26)"); g0.addColorStop(0.6, "rgba(139,92,246,.14)"); g0.addColorStop(1, "rgba(139,92,246,0)");
      ctx.fillStyle = g0; ctx.fillRect(0, 0, w, h);
      // dust and wireframe: the body of the planet
      for (const v of DUST) { const p = P(v), d = da(p[2]); ctx.fillStyle = `rgba(200,210,255,${0.3 + 0.65 * d})`; ctx.fillRect(p[0], p[1], 1.1, 1.1); }
      ctx.lineWidth = 1;
      for (const ln of WIRE) { let a = P(ln[0]); for (let i = 1; i < ln.length; i++) { const bb = P(ln[i]); const d = da((a[2] + bb[2]) / 2);
        ctx.strokeStyle = `rgba(170,180,255,${0.08 + 0.2 * d})`; ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(bb[0], bb[1]); ctx.stroke(); a = bb; } }
      // edges
      EDGES.forEach(([ch, pr], k) => { const on = chain.has(ch) && chain.has(pr), A = ARCS[k]; let a = P(A[0]);
        for (let i = 1; i < A.length; i++) { const bb = P(A[i]), d = da((a[2] + bb[2]) / 2);
          ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(bb[0], bb[1]);
          if (on) { ctx.strokeStyle = grad(i / A.length, 0.35 + 0.65 * d); ctx.lineWidth = 1.2 + 1.8 * d; }
          else { ctx.strokeStyle = `rgba(200,210,255,${0.14 + 0.38 * d})`; ctx.lineWidth = 1; }
          ctx.stroke(); a = bb; } });
      // nodes
      nodes = NODES.map((n) => { const p = P(UNIT[n.id]); return { id: n.id, x: p[0], y: p[1], z: p[2], s: p[3] }; });
      for (const p of [...nodes].sort((a, b2) => a.z - b2.z)) { const isSel = p.id === cur, isAnc = anc.has(p.id), root = isAnc && BY[p.id].from.length === 0, inCh = chain.has(p.id), d = da(p.z);
        const al = (inCh ? 1 : 0.75) * (0.45 + 0.55 * d), r = (isSel ? 7.5 : isAnc ? 6 : 4) * p.s;
        if (isSel || root) { const col = isSel ? "#22d3ee" : "#d946ef", rr = r + 12 + pulse * 8; const g = ctx.createRadialGradient(p.x, p.y, r, p.x, p.y, rr);
          g.addColorStop(0, col + "66"); g.addColorStop(1, col + "00"); ctx.globalAlpha = al; ctx.fillStyle = g; ctx.beginPath(); ctx.arc(p.x, p.y, rr, 0, 7); ctx.fill(); }
        ctx.globalAlpha = al; ctx.beginPath(); ctx.arc(p.x, p.y, r, 0, 7); ctx.fillStyle = isSel ? "#22d3ee" : root ? "#d946ef" : "#0c0b13"; ctx.fill();
        ctx.lineWidth = 1.5; ctx.strokeStyle = isSel ? "#fff" : isAnc ? (root ? "#f5d0fe" : "#a78bfa") : "rgba(255,255,255,.45)"; ctx.stroke();
        if (inCh || d > 0.74) { const fs = Math.max(9.5, Math.min(12.5, 11 * p.s)); ctx.font = `600 ${fs}px var(--f-m), ui-monospace, monospace`; ctx.textAlign = "center";
          ctx.fillStyle = isSel ? "#fff" : isAnc ? "#e9d5ff" : "rgba(165,169,201,1)"; ctx.globalAlpha = al * (inCh ? 1 : 0.8); ctx.fillText(BY[p.id].label, p.x, p.y + r + fs + 3); }
        ctx.globalAlpha = 1; }
    };
    raf = requestAnimationFrame(frame);

    const pt = (e: PointerEvent) => { const r = c.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top] as const; };
    const near = (x: number, y: number, max: number) => { let best: string | null = null, bd = max; for (const p of nodes) { if (p.z < -0.5) continue; const d = Math.hypot(p.x - x, p.y - y); if (d < bd) { bd = d; best = p.id; } } return best; };
    const down = (e: PointerEvent) => { const [x, y] = pt(e); S.drag = true; S.moved = 0; S.x0 = x; S.y0 = y; S.t0 = performance.now(); S.vy = 0; S.vp = 0; S.idle = 0; c.setPointerCapture(e.pointerId); };
    const move = (e: PointerEvent) => { const [x, y] = pt(e);
      if (!S.drag) { c.style.cursor = near(x, y, 20) ? "pointer" : "grab"; return; }
      const dx = x - S.x0, dy = y - S.y0; S.x0 = x; S.y0 = y; S.moved += Math.abs(dx) + Math.abs(dy);
      S.yaw += dx * 0.009; S.pitch = Math.max(-0.6, Math.min(0.8, S.pitch + dy * 0.006)); S.vy = dx * 0.009 * 60; S.vp = dy * 0.006 * 60; c.style.cursor = "grabbing"; };
    const up = (e: PointerEvent) => { if (!S.drag) return; S.drag = false; S.idle = 0; c.style.cursor = "grab";
      if (S.moved < 8 && performance.now() - S.t0 < 450) { const [x, y] = pt(e); const best = near(x, y, 26); if (best) setSel(best); } };
    const cancel = () => { S.drag = false; };
    c.addEventListener("pointerdown", down); c.addEventListener("pointermove", move); c.addEventListener("pointerup", up); c.addEventListener("pointercancel", cancel);
    return () => { cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); c.removeEventListener("pointerdown", down); c.removeEventListener("pointermove", move); c.removeEventListener("pointerup", up); c.removeEventListener("pointercancel", cancel); };
  }, []);

  const roots = [...ancestors(sel)].filter((a) => BY[a].from.length === 0), par = BY[sel].from, direct = par.every((p) => BY[p].from.length === 0);
  const names = (ids: string[]) => ids.map((i) => BY[i].label).join(" + ");
  return (<div className="pg">
    <div className="pg-cv" ref={box}><canvas ref={cv} role="img" aria-label="Interactive 3D globe of 15 math topics and how they build on each other. Drag to rotate, tap a topic to trace its prerequisites." /></div>
    <div className="pg-read" aria-live="polite">
      <div className="pg-chips" role="group" aria-label="Stuck on a topic? Choose one">
        {["lim", "quad", "fun", "stat"].map((id) => <button key={id} type="button" className={id === sel ? "on" : ""} onClick={() => setSel(id)}>{BY[id].label}</button>)}
      </div>
      {roots.length ? (direct
        ? <p><b>{BY[sel].label}</b> builds directly on <strong>{names(roots)}</strong>.</p>
        : <p><b>{BY[sel].label}</b> builds on <em>{par.map((p) => BY[p].label).join(" and ")}</em>, and ultimately on <strong>{names(roots)}</strong>.</p>)
        : <p><b>{BY[sel].label}</b> is a foundation skill. Everything above it builds on it.</p>}
      <small>A simplified view of how topics build on each other.</small>
    </div>
  </div>);
}
