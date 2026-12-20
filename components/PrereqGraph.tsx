"use client";
import { useEffect, useRef, useState } from "react";

// A simplified prerequisite map. Positions are 3D (x, y up, z toward viewer).
type N = { id: string; label: string; p: [number, number, number]; from: string[] };
const NODES: N[] = [
  { id: "int", label: "Integer Operations", p: [-1.35, -1.5, 0.55], from: [] },
  { id: "frac", label: "Fractions & Decimals", p: [0.1, -1.5, -1.05], from: [] },
  { id: "exp", label: "Exponents & Radicals", p: [1.45, -1.4, 0.55], from: [] },
  { id: "alg", label: "Basic Algebra", p: [-0.45, -0.4, 0.1], from: ["int", "frac"] },
  { id: "fac", label: "Factoring", p: [-1.05, 0.62, -0.7], from: ["alg"] },
  { id: "fun", label: "Functions", p: [0.85, 0.5, 0.75], from: ["alg"] },
  { id: "log", label: "Logarithms", p: [1.65, 0.3, -0.5], from: ["exp"] },
  { id: "quad", label: "Quadratic Equations", p: [-1.2, 1.5, 0.4], from: ["fac"] },
  { id: "lim", label: "Limits", p: [0.55, 1.55, -0.45], from: ["fac", "fun"] },
];
const BY = Object.fromEntries(NODES.map((n) => [n.id, n]));
const EDGES = NODES.flatMap((n) => n.from.map((f) => [n.id, f] as const)); // [child, prerequisite]

function ancestors(id: string) {
  const seen = new Set<string>(); const st = [id];
  while (st.length) { const c = st.pop()!; for (const f of BY[c].from) if (!seen.has(f)) { seen.add(f); st.push(f); } }
  return seen;
}
const CYAN = "#22d3ee", VIOLET = "#8b5cf6", MAG = "#d946ef";

export default function PrereqGraph() {
  const cv = useRef<HTMLCanvasElement>(null), box = useRef<HTMLDivElement>(null);
  const [sel, setSel] = useState("quad");
  const selRef = useRef("quad"); selRef.current = sel;
  const st = useRef({ yaw: 0.5, pitch: 0.32, vy: 0, vp: 0, drag: false, idle: 0, vis: true, moved: 0, t0: 0, x0: 0, y0: 0 });

  useEffect(() => {
    const c = cv.current!, b = box.current!, ctx = c.getContext("2d"); if (!ctx) return;
    const S = st.current; let w = 0, h = 0, dpr = 1, raf = 0, last = performance.now(), proj: { id: string; x: number; y: number; s: number; z: number }[] = [];
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const resize = () => { const r = b.getBoundingClientRect(); w = r.width; h = r.height; dpr = Math.min(devicePixelRatio || 1, 2); c.width = w * dpr; c.height = h * dpr; };
    resize(); const ro = new ResizeObserver(resize); ro.observe(b);
    const io = new IntersectionObserver(([e]) => { S.vis = e.isIntersecting; }, { threshold: 0.05 }); io.observe(b);

    const project = () => {
      const cy = Math.cos(S.yaw), sy = Math.sin(S.yaw), cp = Math.cos(S.pitch), sp = Math.sin(S.pitch);
      const U = Math.min(w / 4.5, h / 4.3), D = 5.6;
      proj = NODES.map((n) => { const [x, y, z] = n.p;
        const x1 = x * cy - z * sy, z1 = x * sy + z * cy;
        const y2 = y * cp - z1 * sp, z2 = y * sp + z1 * cp;
        const s = D / (D - z2); return { id: n.id, x: w / 2 + x1 * s * U, y: h / 2 - y2 * s * U + h * 0.02, s, z: z2 }; });
    };
    const frame = (now: number) => {
      raf = requestAnimationFrame(frame); const dt = Math.min((now - last) / 1000, 0.05); last = now;
      if (!S.vis || document.hidden) return;
      if (!S.drag) {
        S.yaw += S.vy * dt; S.pitch = Math.max(-0.5, Math.min(0.75, S.pitch + S.vp * dt));
        S.vy *= Math.pow(0.04, dt); S.vp *= Math.pow(0.04, dt);
        S.idle += dt; if (!reduce && S.idle > 1.2 && Math.abs(S.vy) < 0.05) S.yaw += 0.16 * dt;
        if (S.pitch > 0.34 && Math.abs(S.vp) < 0.05) S.pitch -= (S.pitch - 0.32) * dt * 0.8;
      }
      project();
      const cur = selRef.current, anc = ancestors(cur), chain = new Set([cur, ...anc]);
      const P = Object.fromEntries(proj.map((p) => [p.id, p]));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, w, h);
      const pulse = reduce ? 0.5 : (Math.sin(now / 520) + 1) / 2;
      // edges
      for (const [ch, pr] of EDGES) { const a = P[ch], q = P[pr], on = chain.has(ch) && chain.has(pr);
        const depth = (a.s + q.s) / 2; ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(q.x, q.y);
        if (on) { const g = ctx.createLinearGradient(a.x, a.y, q.x, q.y); g.addColorStop(0, CYAN); g.addColorStop(0.55, VIOLET); g.addColorStop(1, MAG);
          ctx.strokeStyle = g; ctx.lineWidth = 2.6 * depth; ctx.shadowColor = "rgba(139,92,246,.7)"; ctx.shadowBlur = 12; }
        else { ctx.strokeStyle = `rgba(255,255,255,${0.07 + 0.08 * depth})`; ctx.lineWidth = 1; ctx.shadowBlur = 0; }
        ctx.stroke(); ctx.shadowBlur = 0; }
      // nodes, back to front
      const order = [...proj].sort((a, b2) => a.z - b2.z);
      for (const p of order) { const isSel = p.id === cur, isAnc = anc.has(p.id), root = isAnc && BY[p.id].from.length === 0, inCh = chain.has(p.id);
        const al = inCh ? 1 : 0.38, r = (isSel ? 8 : isAnc ? 6.5 : 4.6) * p.s;
        if (isSel || root) { const col = isSel ? CYAN : MAG; ctx.beginPath(); ctx.arc(p.x, p.y, r + 7 + pulse * 7, 0, 7);
          const g = ctx.createRadialGradient(p.x, p.y, r, p.x, p.y, r + 14 + pulse * 7); g.addColorStop(0, col + "66"); g.addColorStop(1, col + "00"); ctx.fillStyle = g; ctx.fill(); }
        ctx.beginPath(); ctx.arc(p.x, p.y, r, 0, 7);
        ctx.fillStyle = isSel ? CYAN : root ? MAG : "#0c0b13"; ctx.globalAlpha = al; ctx.fill();
        ctx.lineWidth = 1.6; ctx.strokeStyle = isSel ? "#fff" : isAnc ? (root ? "#f5d0fe" : "#a78bfa") : "rgba(255,255,255,.35)"; ctx.stroke();
        const fs = Math.max(9.5, Math.min(13, 11.5 * p.s)); ctx.font = `600 ${fs}px var(--f-m), ui-monospace, monospace`; ctx.textAlign = "center";
        ctx.fillStyle = isSel ? "#fff" : isAnc ? "#e9d5ff" : "rgba(165,169,201,.95)"; ctx.globalAlpha = al * (0.55 + 0.45 * Math.min(1, p.s * 0.9));
        ctx.fillText(BY[p.id].label, p.x, p.y + r + fs + 3); ctx.globalAlpha = 1; }
    };
    raf = requestAnimationFrame(frame);

    const pt = (e: PointerEvent) => { const r = c.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top] as const; };
    const down = (e: PointerEvent) => { const [x, y] = pt(e); S.drag = true; S.moved = 0; S.x0 = x; S.y0 = y; S.t0 = performance.now(); S.vy = 0; S.vp = 0; S.idle = 0; c.setPointerCapture(e.pointerId); };
    const move = (e: PointerEvent) => { const [x, y] = pt(e);
      if (!S.drag) { let hit = false; for (const p of proj) if (Math.hypot(p.x - x, p.y - y) < 20) hit = true; c.style.cursor = hit ? "pointer" : "grab"; return; }
      const dx = x - S.x0, dy = y - S.y0; S.x0 = x; S.y0 = y; S.moved += Math.abs(dx) + Math.abs(dy);
      S.yaw += dx * 0.009; S.pitch = Math.max(-0.5, Math.min(0.75, S.pitch + dy * 0.006)); S.vy = dx * 0.009 * 60; S.vp = dy * 0.006 * 60; c.style.cursor = "grabbing"; };
    const up = (e: PointerEvent) => { if (!S.drag) return; S.drag = false; S.idle = 0; c.style.cursor = "grab";
      if (S.moved < 8 && performance.now() - S.t0 < 450) { const [x, y] = pt(e); let best: string | null = null, bd = 26;
        for (const p of proj) { const d = Math.hypot(p.x - x, p.y - y); if (d < bd) { bd = d; best = p.id; } }
        if (best) setSel(best); } };
    const cancel = () => { S.drag = false; };
    c.addEventListener("pointerdown", down); c.addEventListener("pointermove", move); c.addEventListener("pointerup", up); c.addEventListener("pointercancel", cancel);
    return () => { cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); c.removeEventListener("pointerdown", down); c.removeEventListener("pointermove", move); c.removeEventListener("pointerup", up); c.removeEventListener("pointercancel", cancel); };
  }, []);

  const anc = [...ancestors(sel)], roots = anc.filter((a) => BY[a].from.length === 0);
  const mid = anc.filter((a) => BY[a].from.length > 0).sort((a, b) => BY[b].p[1] - BY[a].p[1]);
  const pick = (id: string) => () => setSel(id);
  return (<div className="pg">
    <div className="pg-cv" ref={box}><canvas ref={cv} role="img" aria-label="Interactive 3D map of math topics and their prerequisites. Drag to rotate, tap a topic to trace its prerequisites." /></div>
    <p className="pg-hint"><span aria-hidden="true">↔</span> Drag to rotate · tap a topic</p>
    <div className="pg-read" aria-live="polite">
      <small>IF YOU’RE STUCK ON</small>
      <div className="pg-chips" role="group" aria-label="Choose a topic">
        {["quad", "lim", "fun", "log"].map((id) => <button key={id} type="button" className={id === sel ? "on" : ""} onClick={pick(id)}>{BY[id].label}</button>)}
      </div>
      {anc.length ? (<p><b>{BY[sel].label}</b> depends on {mid.length ? <>{mid.map((m, i) => <span key={m}>{i ? ", " : ""}<em>{BY[m].label}</em></span>)}, </> : null}and ultimately <strong>{roots.map((r) => BY[r].label).join(" + ")}</strong>.</p>)
        : (<p><b>{BY[sel].label}</b> is a foundation skill. Everything above it builds on it.</p>)}
    </div>
  </div>);
}
