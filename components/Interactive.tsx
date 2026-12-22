"use client";
import { useEffect, useRef, useState } from "react";
import { Phone } from "./Shot";
import { TOPICS, TOPICS_SHOWN } from "@/lib/config";

/** Height animation shared by topics and FAQ: same ease-out as the app's dropdowns, children rise in 50 ms apart. */
export function Collapse({ open, children, id }: { open: boolean; children: React.ReactNode; id?: string }) {
  return (<div id={id} className={`col ${open ? "open" : ""}`}><div className="col-in">{children}</div></div>);
}

/** Scroll-lit chain: each step lights up as it reaches the middle of the screen. */
export function Trace({ steps }: { steps: { tag: string; t: string; d: string }[] }) {
  const refs = useRef<(HTMLLIElement | null)[]>([]); const [lit, setLit] = useState<boolean[]>(() => steps.map(() => false));
  useEffect(() => {
    const io = new IntersectionObserver((es) => setLit((p) => { const n = [...p]; es.forEach((e) => { const i = refs.current.indexOf(e.target as HTMLLIElement);
      if (i >= 0) n[i] = e.isIntersecting || e.boundingClientRect.top < 0; }); return n; }), { rootMargin: "0px 0px -38% 0px" });
    refs.current.forEach((el) => el && io.observe(el)); return () => io.disconnect(); }, []);
  const C = ["#22d3ee", "#5b8cff", "#8b5cf6", "#d946ef"];
  return (<ol className="trace">{steps.map((s, i) => (
    <li key={s.t} ref={(el) => { refs.current[i] = el; }} className={`${lit[i] ? "on" : ""} ${lit[i + 1] ? "next" : ""}`} style={{ "--c": C[i % 4], "--c2": C[(i + 1) % 4] } as React.CSSProperties}>
      <span className="tn" aria-hidden="true" /><div><small>{s.tag}</small><h3>{s.t}</h3><p>{s.d}</p></div></li>))}</ol>);
}

/** Desktop: one sticky phone; its screen morphs to the next as the matching step reaches the middle of the screen.
 *  Mobile: each step carries its own phone. All screens are eager, so nothing loads (and blinks) at the swap. */
export function Journey({ steps }: { steps: { t: string; d: string; shot: string; alt: string }[] }) {
  const [a, setA] = useState(0); const refs = useRef<(HTMLElement | null)[]>([]); const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let raf = 0;
    // A step takes over the screen when its text reaches the middle of the window, and never later than halfway
    // between the previous step and the top of the phone, so the morph is done when text and phone line up.
    const calc = () => { raf = 0; let k = 0; const stick = box.current, first = refs.current[0];
      if (!stick || !first) return;
      const at = Math.min(innerHeight * 0.5, (parseFloat(getComputedStyle(stick).top) || 0) + first.offsetHeight * 0.5);
      refs.current.forEach((el, i) => { if (el && el.getBoundingClientRect().top <= at) k = i; }); setA(k); };
    const on = () => { if (!raf) raf = requestAnimationFrame(calc); };
    calc(); addEventListener("scroll", on, { passive: true }); addEventListener("resize", on);
    return () => { cancelAnimationFrame(raf); removeEventListener("scroll", on); removeEventListener("resize", on); };
  }, []);
  return (<div className="jr">
    <div className="jr-steps">{steps.map((s, i) => (
      <article key={s.t} ref={(el) => { refs.current[i] = el; }} className={`jr-step ${a === i ? "on" : ""}`}>
        <span className="jr-n">0{i + 1}</span><h3>{s.t}</h3><p>{s.d}</p>
        <div className="jr-inline"><Phone src={s.shot} alt={s.alt} /></div></article>))}</div>
    <div className="jr-stick" ref={box}><div className="phone jr-phone" role="img" aria-label={steps[a].alt}>
      {steps.map((s, i) => <img key={s.t} src={s.shot} alt="" width={540} height={1060} loading="eager" decoding="async" aria-hidden="true" className={`jr-s ${a === i ? "on" : ""}`} />)}</div></div>
  </div>);
}

/** One flowing list: chips fill sideways first, then wrap down. The toggle is the last chip in the flow. */
export function Topics() {
  const [open, set] = useState(false); const head = TOPICS.slice(0, TOPICS_SHOWN), rest = TOPICS.slice(TOPICS_SHOWN);
  return (<ul className={`chips flow ${open ? "open" : ""}`}>
    {head.map((x) => <li key={x}>{x}</li>)}
    {rest.map((x, i) => <li key={x} className="x" aria-hidden={!open} style={{ transitionDelay: open ? `${i * 45}ms` : "0ms" }}>{x}</li>)}
    <li className="tg"><button type="button" className="btn s sm" aria-expanded={open} onClick={() => set(!open)}>{open ? "Show less" : `+ ${rest.length} more`}</button></li>
  </ul>);
}

/** Mobile: vertical scroll slides the phones sideways (no native overflow, so no vertical drag). Desktop: a plain grid. */
export function HScroll({ children }: { children: React.ReactNode }) {
  const outer = useRef<HTMLDivElement>(null), stick = useRef<HTMLDivElement>(null), track = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const o = outer.current!, s = stick.current!, t = track.current!; let raf = 0, range = 0, sh = 0;
    const mq = matchMedia("(max-width: 900px)");
    const measure = () => {
      if (!mq.matches) { o.style.height = ""; t.style.transform = ""; return; }
      sh = s.offsetHeight; range = Math.max(0, t.scrollWidth - s.clientWidth); o.style.height = `${sh + range * 1.15}px`; tick();
    };
    const tick = () => { raf = 0; if (!mq.matches) return;
      const top = o.getBoundingClientRect().top, stickTop = parseFloat(getComputedStyle(s).top) || 0, total = o.offsetHeight - sh;
      const p = total > 0 ? Math.min(1, Math.max(0, (stickTop - top) / total)) : 0; t.style.transform = `translate3d(${-p * range}px,0,0)`; };
    const on = () => { if (!raf) raf = requestAnimationFrame(tick); };
    measure(); const ro = new ResizeObserver(measure); ro.observe(t); ro.observe(s);
    addEventListener("scroll", on, { passive: true }); addEventListener("resize", measure); mq.addEventListener("change", measure);
    t.querySelectorAll("img").forEach((im) => im.addEventListener("load", measure));
    return () => { cancelAnimationFrame(raf); ro.disconnect(); removeEventListener("scroll", on); removeEventListener("resize", measure); mq.removeEventListener("change", measure); };
  }, []);
  return (<div className="hs" ref={outer}><div className="hs-stick" ref={stick}><div className="hs-track" ref={track}>{children}</div></div></div>);
}

export function Faq({ items }: { items: { q: string; a: string }[] }) {
  const [o, set] = useState<number | null>(null);
  return (<div className="faq">{items.map((it, i) => (<div key={it.q} className={`fq ${o === i ? "on" : ""}`}>
    <button type="button" aria-expanded={o === i} aria-controls={`fq${i}`} onClick={() => set(o === i ? null : i)}><span>{it.q}</span><i aria-hidden="true" /></button>
    <Collapse open={o === i} id={`fq${i}`}><p>{it.a}</p></Collapse></div>))}</div>);
}
