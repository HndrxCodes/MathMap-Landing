import type { CSSProperties } from "react";
export const G = [["#D66BEF", "#B44DFF"], ["#B44DFF", "#7B5CFF"], ["#7B5CFF", "#3B6BFF"], ["#3B6BFF", "#00DDEB"]];
export const gs = (i: number) => ({ "--a": G[i][0], "--b": G[i][1] }) as CSSProperties;
export function Donut({ c, w, u, size = 140, label }: { c: number; w: number; u: number; size?: number; label: string }) {
  const R = 52, L = 2 * Math.PI * R, t = c + w + u; let off = 0;
  const segs: [number, string][] = [[c, "#00DDEB"], [w, "#D66BEF"], [u, "#5a5f86"]];
  const gap = segs.filter((s) => s[0]).length > 1 ? 4 : 0;
  return (<svg viewBox="0 0 140 140" width={size} height={size} className="dn" role="img" aria-label={`${label}: ${c} correct, ${w} not quite, ${u} unsure`}>
    <circle cx="70" cy="70" r={R} fill="none" stroke="rgba(255,255,255,.07)" strokeWidth="14" />
    <g transform="rotate(-90 70 70)">{segs.map(([n, col], i) => { const len = (n / t) * L; const el = n ? <circle key={i} cx="70" cy="70" r={R} fill="none" stroke={col} strokeWidth="14" strokeLinecap={gap ? "round" : "butt"} strokeDasharray={`${Math.max(len - gap, 1)} ${L}`} strokeDashoffset={-off} /> : null; off += len; return el; })}</g>
    <text x="70" y="77" textAnchor="middle" className="dl">{label}</text></svg>);
}
export function Phone({ src, alt, className = "", eager = false }: { src: string; alt: string; className?: string; eager?: boolean }) {
  return (<div className={`phone ${className}`}><img src={src} alt={alt} width={540} height={1060} loading={eager ? "eager" : "lazy"} decoding="async" /></div>);
}
