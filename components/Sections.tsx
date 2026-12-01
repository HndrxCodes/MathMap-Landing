import { Reveal } from "./Reveal"; import { Phone, gs, Donut } from "./Shot"; import NavigatorDemo from "./NavigatorDemo"; import { Logo } from "./Logo";
import { AppLink, DemoButton } from "./Actions"; import Showcase from "./Showcase"; import { GITHUB, SHOTS } from "@/lib/config";
export function Hero() {
  return (<section className="hero" id="top"><div className="grid-bg" /><div className="wrap c">
    <Reveal><span className="badge">✦ Intelligent mathematics learning</span></Reveal>
    <Reveal delay={80} as="h1">Understand where you struggle.<br /><span className="grad">Discover where to begin.</span></Reveal>
    <Reveal delay={160} as="p" className="sub">Go beyond right and wrong answers. Discover the misconceptions behind your mistakes and build a learning path that starts with what you actually need.</Reveal>
    <Reveal delay={240} className="cta"><AppLink>Start Diagnosing →</AppLink><DemoButton /></Reveal>
    <Reveal delay={280} as="p" className="hint">Works best on your phone · First load may take a few seconds</Reveal>
    <Reveal delay={360} className="hp"><Phone className="side l" src={SHOTS.menu} alt="MathMap goal selection" /><Phone className="mid" src={SHOTS.result} alt="MathMap diagnostic result and learning path" /><Phone className="side r" src={SHOTS.question} alt="MathMap diagnostic question" /></Reveal>
  </div></section>);
}
const H = ({ e, t, p }: { e: string; t: string; p?: string }) => (<Reveal><div className="eyebrow">{e}</div><h2>{t}</h2>{p && <p className="lead">{p}</p>}</Reveal>);
export function Problem() {
  const C = [["Quadratic equations", "Where the mistake shows up"], ["Factoring", "Depends on…"], ["Algebraic manipulation", "Depends on…"], ["Fractions", "A possible root cause"]];
  return (<section id="problem"><div className="wrap two"><div>
    <H e="The problem" t="A wrong answer is only the beginning." p="A wrong answer does not always reveal the real problem. A student struggling with advanced algebra may actually have difficulties with earlier foundations. MathMap helps you find those connections." /></div>
    <div className="chain">{C.map(([a, b], i) => <Reveal key={a} delay={i * 220} className={`cn ${i === 0 ? "top" : ""}`}><span className="dot" /><div><b>{a}</b><small>{b}</small></div></Reveal>)}
      <p className="note">Illustrative example, not real student data.</p></div></div></section>);
}
export function Diagnosis() {
  const T = [["Integer Operations", "Developing", 0], ["Basic Algebra", "Needs work", 1], ["Factoring", "Needs work", 1], ["Functions", "Needs work", 1]] as const;
  const P = [[2, 7, 1, "2/10", "Start with Basic Algebra", "Basic Algebra, Factoring and Functions need work. 20 min a day."], [9, 1, 0, "9/10", "Start with Quadratic Equations", "Basic Algebra and Functions are strong. Quadratic Equations is still developing."], [10, 0, 0, "10/10", "What we checked looks solid", "Still to check: Quadratic Equations and Limits."]] as const;
  return (<section id="diagnosis"><div className="wrap"><H e="The diagnosis" t="A score says what. A diagnosis says why." p="MathMap doesn’t stop at right or wrong. Every mistake is traced back to the skill it comes from, so you can see exactly where to start." />
    <div className="cmp"><Reveal className="cp a"><small>A SCORE SAYS</small>
      <div className="dwrap"><Donut c={2} w={7} u={1} size={150} label="2/10" /><ul className="lg"><li><i className="c1" />2 correct</li><li><i className="c2" />7 not quite</li><li><i className="c3" />1 unsure</li></ul></div>
      <p>Just a number. Nothing about what went wrong or what to do next.</p></Reveal>
      <Reveal delay={150} className="cp b"><small>MATHMAP SHOWS</small><ul>{T.map(([n, s, k], i) => (<li key={n}><i className={k ? "d1" : "d0"} /><div><b>{n}</b><span>{s}</span></div>{i === 1 && <em>Start here</em>}</li>))}</ul></Reveal></div>
    <p className="note">From a real MathMap diagnostic.</p>
    <Reveal><h3 className="sub3">Different results, different paths</h3></Reveal>
    <div className="paths">{P.map(([c, w, u, sc, t, d], i) => <Reveal key={sc} delay={i * 120} className="pt"><Donut c={c} w={w} u={u} size={92} label={sc} /><div><h3>{t}</h3><p>{d}</p></div></Reveal>)}</div>
    <p className="note">Three real MathMap runs. The path follows each student’s own results.</p></div></section>);
}
export function How() {
  const S = [["Diagnose", "Answer a short set of questions that reveal how you think.", "Quick scan", "Questions → answers"], ["Analyze", "Each mistake is traced back to the skill it comes from.", "Diagnostic map", "Answers → skill gaps"], ["Navigate", "See where to start and what to study, in order.", "Learning path · Navigator", "Skill gaps → plan"], ["Improve", "Practice what needs work and review your history.", "Practice · History", "Practice → progress"]];
  return (<section id="how" className="alt"><div className="wrap"><H e="How it works" t="From a wrong answer to a clear path." />
    <div className="steps s4"><Reveal className="rail"><i /></Reveal>{S.map(([a, b, c, d], i) => <Reveal key={a} delay={i * 160} className="st"><div className="n" style={gs(i)}>0{i + 1}</div><h3>{a}</h3><p>{b}</p><span className="chip" style={gs(i)}>{c}</span><div className="io">{d}</div></Reveal>)}</div><Reveal><p className="loop">↺ Your results feed the next evaluation: after practice, Navigator can re-check your readiness.</p></Reveal></div></section>);
}
export function Features() {
  return (<section id="features"><div className="wrap cen"><H e="Explore the experience" t="See what MathMap does." p="Real screens from the MathMap app." /><Showcase /></div></section>);
}
export function Navigator() {
  return (<section id="navigator" className="alt"><div className="wrap cen">
    <H e="Meet Navigator" t="An agent that plans from your own data." p="Navigator reads your prerequisite results, assesses whether you’re ready for the next level, and suggests what to do first. Switch between two students to see the same question answered differently." />
    <Reveal><NavigatorDemo /></Reveal>
    <Reveal><h3 className="sub3">Real replies from the app</h3>
      <div className="strip"><figure><Phone src={SHOTS.navigator} alt="Navigator: not ready for Limits" /><figcaption>NOT READY YET</figcaption></figure><figure><Phone src={SHOTS.navready} alt="Navigator: ready for Limits" /><figcaption>READY TO ADVANCE</figcaption></figure></div>
      <p className="note c">Navigator suggests. The final choice is yours.</p></Reveal>
  </div></section>);
}
export function Tech() {
  // VERIFIKASI semua poin ini dengan implementasi di repo MathMap-AI sebelum publish
  const F = [["Student Response", "Answers from the diagnostic, including “I don’t know”."], ["Error Analysis", "Rule-based checks match each mistake to a known error pattern, such as a sign error or a wrong factor pair."], ["Knowledge Gaps", "Every topic gets a level, such as Developing or Needs work."], ["Learning Path", "A starting topic and daily pace, with Navigator for next steps."]];
  return (<section id="tech"><div className="wrap"><H e="Under the hood" t="How a response becomes a path." />
    <div className="flow">{F.map(([a, b], i) => <Reveal key={a} delay={i * 120} className="fn"><div className="k" style={gs(i)}>0{i + 1}</div><h3>{a}</h3><p>{b}</p></Reveal>)}</div>
    <Reveal className="scope"><h3>What MathMap covers today</h3><div className="chips">{["Integer Operations", "Basic Algebra", "Factoring", "Functions", "Quadratic Equations", "Limits"].map((x) => <span key={x}>{x}</span>)}</div><ul className="ul"><li><b>Find my root cause:</b> a short scan across the prerequisite topics.</li><li><b>Master a topic:</b> dedicated question banks for Basic Algebra and Limits.</li><li><b>Prepare for a test (SAT, CSCA):</b> timed practice with topic choice and per-question pace, built on the same baseline questions.</li></ul></Reveal>
    <Reveal><p className="src"><a href={GITHUB} target="_blank" rel="noopener">Explore the source code on GitHub ↗</a></p></Reveal></div></section>);
}
export function Final() {
  return (<section id="about" className="final"><div className="wrap c"><Reveal as="h2">Your next step in mathematics starts here.</Reveal>
    <Reveal delay={100} as="p" className="lead">Begin by understanding what you already know. The path forward follows from there.</Reveal>
    <Reveal delay={200}><AppLink className="btn w">Start Your Diagnostic →</AppLink></Reveal></div></section>);
}
export function Footer() {
  return (<footer><div className="wrap"><div className="fg"><div><Logo sub /><p className="mut" style={{ maxWidth: 300 }}>Understand the gap. Discover the path. Master mathematics.</p></div>
    <div className="fl"><a href="#features">Features</a><a href="#how">How It Works</a><a href="#tech">Technology</a><AppLink className="">Launch App</AppLink></div>
    <div className="fl"><a href={GITHUB} target="_blank" rel="noopener">GitHub</a><a href="https://youtu.be/s2OKHyAU2FI" target="_blank" rel="noopener">YouTube demo</a></div></div>
    <div className="copy">© {new Date().getFullYear()} MathMap. All rights reserved.</div></div></footer>);
}
