"use client";
import { useState } from "react";
import { gs } from "./Shot";
const TOP = ["Integer Operations", "Basic Algebra", "Factoring", "Functions"];
const L = { weak: "Needs work", dev: "Developing", strong: "Strong" } as const;
const SC = [
  { tab: "Not ready yet", st: ["weak", "weak", "weak", "dev"], risk: "HIGH risk", ok: false,
    an: "Integer Operations, Basic Algebra and Factoring are still weak, and Functions is only developing. Limits is flagged as HIGH risk.",
    rec: "Rebuild the foundations first: Integer Operations, then Basic Algebra, then Factoring.",
    act: "Open the lesson, review order of operations and sign rules, then do a quick 5-question practice set." },
  { tab: "Ready to advance", st: ["strong", "strong", "strong", "strong"], risk: "Low risk", ok: true,
    an: "No weak or developing prerequisites for Limits, so the risk is low.",
    rec: "You’re ready to start working on Limits.",
    act: "Open a Limits lesson or begin practice whenever you like." },
] as const;
export default function NavigatorDemo() {
  const [i, set] = useState(0); const s = SC[i];
  const out = [["Analysis", s.an], ["Recommendation", s.rec], ["Action", s.act]];
  return (<div className="nd">
    <div className="nd-tabs" role="tablist">{SC.map((x, j) => <button key={x.tab} role="tab" aria-selected={i === j} className="tab" onClick={() => set(j)}>{x.tab}</button>)}</div>
    <div className="nd-grid fade" key={i}>
      <div><p className="cap2">DATA · PREREQUISITES FOR LIMITS</p>
        <div className="rd">{TOP.map((n, k) => <div key={n} className={`rn ${s.st[k]}`}><i /><b>{n}</b><span>{L[s.st[k]]}</span></div>)}
          <div className={`rn tgt ${s.ok ? "ok" : "risk"}`}><i /><b>Limits</b><span>{s.risk}</span></div></div></div>
      <div><p className="cap2">NAVIGATOR’S REASONING</p>
        <ol className="st2">{out.map(([k, t], j) => <li key={k} style={gs(j + 1)}><div><small>{k.toUpperCase()}</small><p>{t}</p></div></li>)}</ol></div>
    </div>
    <p className="tools">Tools Navigator can call: <code>get_progress</code> <code>check_readiness</code> <code>propose_practice</code></p>
  </div>);
}
