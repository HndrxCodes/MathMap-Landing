"use client";
import { useState } from "react";
import { Phone, gs } from "./Shot"; import { SHOTS } from "@/lib/config";
const I = [
  <><circle cx="12" cy="12" r="9" /><circle cx="12" cy="12" r="4" /></>,
  <><path d="M9 9a3 3 0 115 2c-1 1-2 1.5-2 3" /><circle cx="12" cy="18" r=".8" fill="currentColor" /></>,
  <><circle cx="6" cy="18" r="2" /><circle cx="18" cy="6" r="2" /><path d="M8 18h4a4 4 0 004-4V8" /></>,
  <><circle cx="12" cy="12" r="9" /><path d="M9 9l6 6M15 9l-6 6" /></>,
  <><circle cx="12" cy="13" r="8" /><path d="M12 9v4l2 2M9 3h6" /></>,
  <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>,
];
const T = [
  ["Choose your goal", "menu", "Start from what you need, no topic names required.", ["Prepare for a test: SAT, CSCA or your own exam", "Master a topic with a focused test", "Find my root cause: each mistake traced to its source skill"], "You don’t need to know topic names to begin."],
  ["Diagnostic", "question", "Answer short multiple-choice questions, one at a time.", ["Clear progress through the test", "Five options, plus “I don’t know” when you’re unsure", "Go back and change an answer before moving on"], "Your answers, including “I don’t know”, show where understanding may be breaking."],
  ["Learning path", "result", "See where you stand and where to start.", ["Correct, not quite and unsure at a glance", "Each topic marked Developing or Needs work", "A suggested starting topic and daily time"], "You know where to start, not just how you scored."],
  ["Mistake review", "review", "Every wrong answer comes with a reason.", ["Your answer next to the correct one", "A named reason, such as the right factor pair with opposite signs", "“Ask the tutor about this” on any question"], "You see why you were wrong, not only what the answer was."],
  ["Exam pace", "sat", "Prepare for SAT or CSCA with timed practice.", ["Total time and time per question", "Compared with the real SAT Math pace", "A path to your test, with goal topics marked"], "You can check whether your pace fits the real exam."],
  ["History", "history", "Review your earlier tests at any time.", ["Each test with its time and score", "A result bar for every attempt", "Your latest test is highlighted"], "You can compare attempts and see how you are moving."],
] as const;
export default function Showcase() {
  const [i, set] = useState(0); const [t, k, d, l, b] = T[i];
  return (<div><div className="tabs" role="tablist">{T.map(([n], j) => <button key={n} role="tab" aria-selected={i === j} className="tab" onClick={() => set(j)}>
    <span className="ti" style={gs(Math.round((j * 3) / (T.length - 1)))}><svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">{I[j]}</svg></span>{n}</button>)}</div>
    <div className="panel" key={i}><div className="fade"><h3>{t}</h3><p className="mut">{d}</p><ul className="ul">{l.map((x) => <li key={x}>{x}</li>)}</ul><p className="ben"><b>Why it matters</b>{b}</p></div>
      <div className="fade pc"><Phone src={(SHOTS as any)[k]} alt={`MathMap: ${t}`} /></div></div></div>);
}
