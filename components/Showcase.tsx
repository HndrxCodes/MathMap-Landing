"use client";
import { useState } from "react";
import { Phone, gs } from "./Shot"; import { SHOTS } from "@/lib/config";
const I = [
  <><circle cx="12" cy="12" r="9" /><circle cx="12" cy="12" r="4" /></>,
  <><path d="M9 9a3 3 0 115 2c-1 1-2 1.5-2 3" /><circle cx="12" cy="18" r=".8" fill="currentColor" /></>,
  <><circle cx="6" cy="18" r="2" /><circle cx="18" cy="6" r="2" /><path d="M8 18h4a4 4 0 004-4V8" /></>,
  <><circle cx="12" cy="12" r="9" /><path d="M9 9l6 6M15 9l-6 6" /></>,
  <><path d="M5 20V11M12 20V4M19 20v-6" /></>,
  <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>,
];
const T = [
  ["Choose your goal", "menu", "Start from what you need, no topic names required.", ["Prepare for a test: SAT, SNBT or your own exam", "Master a topic with a focused test", "Find my root cause: each mistake traced to its source skill"], "You don’t need to know topic names to begin."],
  ["Diagnostic", "question", "Answer short multiple-choice questions, one at a time.", ["Questions adapt: easier if you struggle, harder if you do well", "Five options, plus “I don’t know” when you’re unsure", "A clear progress bar through the test"], "Your answers, including “I don’t know”, show where understanding may be breaking."],
  ["Learning path", "result", "See where you stand and where to start.", ["Correct, not quite and unsure at a glance", "Each topic marked Strong, Developing or Needs work", "A suggested starting topic and daily time"], "You know where to start, not just how you scored."],
  ["AI tutor", "tutor", "Ask why an answer was wrong and get an explanation of your own mistake.", ["Open any wrong answer and tap “Ask the tutor about this”", "The explanation targets your specific slip, step by step", "Ask follow-up questions in the same chat"], "You see why you were wrong, not only what the answer was."],
  ["Your results", "insights", "See how you did by difficulty, by area and by mistake.", ["Results split into easy, medium and hard", "A graph of your strength by area", "Mistake patterns, each with the root cause to revisit"], "You see the shape of your strengths, not just one total score."],
  ["History", "history", "Review your earlier tests at any time.", ["Every test and practice session is saved", "Unfinished tests can be resumed with a tap", "A result bar for every attempt, with your latest marked"], "You can compare attempts and see how you are moving."],
] as const;
export default function Showcase() {
  const [i, set] = useState(0); const [t, k, d, l, b] = T[i];
  return (<div><div className="tabs" role="tablist">{T.map(([n], j) => <button key={n} role="tab" aria-selected={i === j} className="tab" onClick={() => set(j)}>
    <span className="ti" style={gs(Math.round((j * 3) / (T.length - 1)))}><svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">{I[j]}</svg></span>{n}</button>)}</div>
    <div className="panel" key={i}><div className="fade"><h3>{t}</h3><p className="mut">{d}</p><ul className="ul">{l.map((x) => <li key={x}>{x}</li>)}</ul><p className="ben"><b>Why it matters</b>{b}</p></div>
      <div className="fade pc"><Phone src={(SHOTS as any)[k]} alt={`MathMap: ${t}`} /></div></div></div>);
}
