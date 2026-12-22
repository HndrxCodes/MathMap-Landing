import { Reveal } from "./Reveal"; import { Phone, Donut } from "./Shot"; import { Logo } from "./Logo";
import { AppLink, DemoButton } from "./Actions"; import PrereqGraph from "./PrereqGraph";
import { Trace, Journey, Topics, HScroll, Faq } from "./Interactive"; import { GITHUB, SHOTS } from "@/lib/config";

const H = ({ e, t, p, c = false }: { e: string; t: React.ReactNode; p?: string; c?: boolean }) => (<Reveal className={c ? "hd c" : "hd"}><div className="eyebrow">{e}</div><h2>{t}</h2>{p && <p className="lead">{p}</p>}</Reveal>);

export function Hero() {
  return (<section className="hero" id="top"><div className="wrap hero-g">
    <div className="hero-t">
      <Reveal><div className="eyebrow">Math diagnostic · SAT · SNBT · School</div></Reveal>
      <Reveal delay={80} as="h1">You’re not bad at math.<br /><span className="grad">Something earlier never clicked.</span></Reveal>
      <Reveal delay={160} as="p" className="sub">MathMap runs a short adaptive diagnostic, traces every mistake back to the foundation skill behind it, and builds a learning path that starts exactly there.</Reveal>
      <Reveal delay={240} className="cta"><AppLink>Find my root cause →</AppLink><DemoButton /></Reveal>
      <Reveal delay={300} as="p" className="hint">Free to try · No account needed · Works best on your phone</Reveal>
    </div>
    <Reveal delay={200} className="hero-v"><PrereqGraph /></Reveal>
  </div></section>);
}

export function Strip() {
  const S = [["Adaptive", "Gets easier if you struggle, harder if you do well."], ["Root cause", "Every mistake is traced to a prerequisite skill."], ["A route, not a score", "Your path starts at the weakest foundation."]];
  return (<div className="wrap"><div className="strip3">{S.map(([a, b], i) => <Reveal key={a} delay={i * 90} className="s3"><small>{a}</small><p>{b}</p></Reveal>)}</div></div>);
}

export function Problem() {
  const P = [["I follow the lesson, then freeze on the exercise.", "The lesson quietly assumes skills you were supposed to have by now."],
    ["I memorize formulas, and they’re gone a week later.", "A formula only sticks when you understand the steps under it. Without them it’s pure recall."],
    ["I get it wrong again and can’t tell why.", "A wrong answer rarely points at its own cause. The cause is usually a few chapters back."]];
  return (<section id="problem"><div className="wrap">
    <div className="two">
      <div className="two-l"><H e="Sound familiar?" t="You study. It still doesn’t stick." p="Most students don’t fail at the chapter they’re on. They fail because something underneath it is shaky, and nobody has shown them which thing." /></div>
      <div className="sym">{P.map(([a, b], i) => <Reveal key={a} delay={i * 110} className="sy"><span>0{i + 1}</span><div><h3>{a}</h3><p>{b}</p></div></Reveal>)}</div>
    </div>
    <Reveal className="punch"><p>Another chapter won’t fix a weak foundation.<br /><b>Finding the one skill that never clicked will.</b></p></Reveal>
  </div></section>);
}

export function Chain() {
  const steps = [
    { tag: "What you got wrong", t: "Quadratic Equations", d: "You can’t solve x² − 5x + 6 = 0, even though you’ve seen the method." },
    { tag: "Why it breaks", t: "Factoring", d: "The method needs two numbers that multiply and add correctly. The signs keep coming out wrong." },
    { tag: "Why that breaks", t: "Basic Algebra", d: "Expressions fall apart when terms move across the equals sign." },
    { tag: "The root cause", t: "Integer Operations", d: "A shaky sign rule, like a negative times a negative. A tiny gap, but everything above it wobbles." },
  ];
  return (<section id="trace"><div className="wrap two">
    <div className="two-l"><H e="The idea" t="A wrong answer is only a symptom." p="MathMap follows each mistake down the prerequisite chain until it finds the skill where understanding actually broke." />
      <p className="note">Simplified example of how one mistake is traced.</p></div>
    <Trace steps={steps} />
  </div></section>);
}

export function Compare() {
  const T = [["Integer Operations", "Needs work", "n"], ["Fractions & Decimals", "Needs work", "n"], ["Basic Algebra", "Needs work", "n"], ["Exponents & Radicals", "Not tested yet", "u"]] as const;
  const P = [[2, 6, 0, "2/8", "Start with Integer Operations", "Integer Operations, Fractions & Decimals and Basic Algebra need work."], [19, 3, 2, "19/24", "Start with Quadratic Equations", "Integer Operations, Basic Algebra and Exponents & Radicals are strong. Fractions & Decimals and Logarithms are still developing."], [13, 2, 0, "13/15", "A focused test, a focused path", "A topic test on Integer Operations: 13 of 15 correct, with the two slips traced back through the topic’s prerequisites."]] as const;
  return (<section id="map"><div className="wrap">
    <H e="The difference" t="A score says what. A diagnosis says why." p="Two students can both get 2 out of 8. Only one of them needs to start with fractions." c />
    <div className="cmp">
      <Reveal className="cp a"><small>A SCORE SAYS</small><div className="dwrap"><Donut c={2} w={6} u={0} size={150} label="2/8" /><ul className="lg"><li><i className="c1" />2 correct</li><li><i className="c2" />6 not quite</li><li><i className="c3" />0 unsure</li></ul></div>
        <p>Just a number. Nothing about what went wrong or where to go next.</p></Reveal>
      <Reveal delay={140} className="cp b"><small>MATHMAP SHOWS</small>
        <ul className="lv">{T.map(([n, s, k], i) => (<li key={n}><i className={`k-${k}`} /><div><b>{n}</b><span>{s}</span></div>{i === 0 && <em>Start here</em>}</li>))}</ul>
        <p>The same 2 out of 8, turned into a place to begin.</p></Reveal>
    </div>
    <Reveal><h3 className="sub3">Different results, different paths</h3></Reveal>
    <div className="paths">{P.map(([c, w, u, sc, t, d], i) => <Reveal key={sc} delay={i * 110} className="pt"><Donut c={c} w={w} u={u} size={92} label={sc} /><div><h3>{t}</h3><p>{d}</p></div></Reveal>)}</div>
    <p className="note c">Real MathMap results. Each path follows the student’s own answers.</p>
  </div></section>);
}

export function How() {
  const steps = [
    { t: "Say what you need", d: "Prepare for a test, master one topic, or find your root cause. You don’t need to know any topic names to begin.", shot: SHOTS.menu, alt: "MathMap home: choose Prepare for a test, Master a topic or Find my root cause" },
    { t: "Take an adaptive scan", d: "Questions get easier if you struggle and harder if you do well. Every question has five options, plus “I don’t know”, which tells MathMap just as much.", shot: SHOTS.question, alt: "An adaptive diagnostic question with five options and an I don't know option" },
    { t: "Read your map", d: "See what’s strong, what’s developing and what needs work, with each mistake traced back to the skill it came from.", shot: SHOTS.result, alt: "Diagnostic result with a donut chart, next step and learning path" },
    { t: "Learn it, then practice it", d: "Open a short lesson on the weakest skill, practice it, and watch its level move. Your map updates as your foundation does.", shot: SHOTS.lesson, alt: "A short lesson with the core idea and a worked example" },
  ];
  return (<section id="how"><div className="wrap">
    <H e="How it works" t="From a wrong answer to a clear path." p="Four steps. No setup, no topic names, no guessing where to start." />
    <Journey steps={steps} />
  </div></section>);
}

export function Path() {
  return (<section id="path"><div className="wrap two2">
    <div><H e="Your learning path" t="Not a score. A route." p="Every topic gets a level, and one is marked Start here. You always know what to study next, and why." />
      <ul className="ck">
        <Reveal as="li" delay={60}><b>Strong, Developing or Needs work.</b> Every topic gets an honest level, based on your own answers.</Reveal>
        <Reveal as="li" delay={120}><b>One clear starting point.</b> The path begins at the foundation that’s holding the rest back.</Reveal>
        <Reveal as="li" delay={180}><b>Tap any topic for a short lesson:</b> the core idea, a worked example and the common mistakes.</Reveal>
        <Reveal as="li" delay={240}><b>Practice, then re-check.</b> Watch a topic move from Needs work to Developing.</Reveal>
      </ul></div>
    <Reveal className="pc" delay={120}><Phone src={SHOTS.learning} alt="Learning path listing topics with Strong, Developing and Needs work levels and a Start here marker" /></Reveal>
    <Reveal className="deep">
      <h3>Some topics go further.</h3>
      <p>Full lessons you can play with: move a slider, watch the picture change, then try it yourself. Available now for Factoring, Quadratic Equations and Limits.</p>
      <picture>
        <source media="(max-width: 700px)" srcSet="/screenshots/lesson-widget.webp" width={940} height={482} />
        <img src="/screenshots/lesson-desktop.webp" width={1600} height={828} loading="lazy" decoding="async" alt="The Factoring lesson on a computer: the page list on the left and an area model of (x + 3)(x + 2) with two sliders" />
      </picture>
    </Reveal>
    <div className="cover"><Reveal><div className="eyebrow">What MathMap maps</div><p className="lead">From the basics of integers and fractions up through algebra, functions and limits.</p><Topics /></Reveal></div>
  </div></section>);
}

export function Help() {
  return (<section id="help"><div className="wrap two2 flip">
    <Reveal className="duo"><figure><Phone src={SHOTS.tutor} alt="AI tutor explaining why an answer was wrong" /><figcaption>AI TUTOR</figcaption></figure><figure><Phone src={SHOTS.navigator} alt="Navigator answering whether the student is ready for Limits" /><figcaption>NAVIGATOR</figcaption></figure></Reveal>
    <div><H e="When you’re stuck" t="Ask about your mistake, not just the topic." p="Generic explanations explain the textbook. MathMap explains what you actually did." />
      <ul className="ck">
        <Reveal as="li" delay={60}><b>AI tutor.</b> Open any wrong answer and tap “Ask the tutor about this”. It explains your specific slip, step by step.</Reveal>
        <Reveal as="li" delay={120}><b>Navigator.</b> Ask “Am I ready for Limits?” or “I only have 10 minutes today.” It reads your results and suggests the next step.</Reveal>
        <Reveal as="li" delay={180}><b>You decide.</b> Navigator proposes a lesson or a practice set. Nothing happens until you tap it.</Reveal>
      </ul></div>
  </div></section>);
}

export function Exams() {
  const caps = [["1", "Build your practice", "Pick the areas, the difficulty and how many questions. Mixed, or easy first."], ["2", "Practice against the clock", "A timer runs, and every question shows its difficulty and a pace to aim for."], ["3", "Read the pattern", "Results by difficulty and by area, plus the mistake patterns and the root cause behind each."]];
  return (<section id="exams"><div className="wrap">
    <H e="SAT & SNBT" t="Practice for the test, built around your weak spots." p="Don’t grind random questions. Choose what to train, then see exactly what held you back." c />
    <HScroll>{[SHOTS.areas, SHOTS.timed, SHOTS.insights].map((s, i) => <figure key={s} className="ph"><Phone src={s} alt={caps[i][1]} /><figcaption><span>{caps[i][0]}</span><b>{caps[i][1]}</b><p>{caps[i][2]}</p></figcaption></figure>)}</HScroll>
    <Reveal className="warn" delay={80}><i aria-hidden="true">!</i><div><b>Good to know: these are not official questions.</b><p>MathMap’s SAT and SNBT questions are original, written in the style of the real tests. They won’t match the real exams exactly, and difficulty levels are our estimates. Use MathMap to find and fix weak foundations, then confirm with official practice materials.</p></div></Reveal>
  </div></section>);
}

export function Trust() {
  const T = [["The answer key is fixed", "Questions, scoring and the prerequisite map are deterministic. A language model never decides what’s right or wrong."], ["AI explains, in your terms", "Lessons, the tutor and Navigator use NVIDIA Nemotron on Nebius Token Factory to explain your mistake. They don’t grade it."], ["You stay in control", "Navigator proposes. You choose. You can reset your data or delete your account any time from your profile."]];
  return (<section id="trust"><div className="wrap">
    <H e="Under the hood" t="AI explains. It never grades." p="The diagnosis comes from a fixed question bank and a prerequisite map, so the same answers always give the same result." />
    <div className="tr3">{T.map(([a, b], i) => <Reveal key={a} delay={i * 110} className="t3"><span>0{i + 1}</span><h3>{a}</h3><p>{b}</p></Reveal>)}</div>
    <Reveal><p className="src"><a href={GITHUB} target="_blank" rel="noopener">Read the source code on GitHub ↗</a></p></Reveal>
  </div></section>);
}

export function FaqSection() {
  const items = [
    { q: "Do I need an account?", a: "No. You can start as a guest straight away. Sign in with Google if you want your progress to follow you across devices. Guest progress stays on the device you used." },
    { q: "Is MathMap free?", a: "It’s free to try. The AI tutor and Navigator have fair-use limits so the app stays available for everyone." },
    { q: "Are the SAT and SNBT questions official?", a: "No. They’re original questions written in the style of the real tests, so they won’t match the real exams exactly. Difficulty levels are our estimates. MathMap is for finding weak foundations, not for replacing official practice tests." },
    { q: "Does AI decide whether my answer is right?", a: "No. The question bank and scoring decide that. AI only writes the lessons, explains your mistakes and suggests next steps." },
    { q: "What does it cover?", a: "From integer operations and fractions up through algebra, functions and limits, plus SAT-style topics like ratios, systems of equations and coordinate geometry." },
    { q: "What language is it in?", a: "The app is in English. SNBT practice questions are in Indonesian, like the real test." },
  ];
  return (<section id="faq"><div className="wrap">
    <H e="Questions" t="Before you start." c />
    <div className="faq-g">
      <Reveal className="pc small"><Phone src={SHOTS.login} alt="Login screen with Continue with Google and Try as a guest" /><p className="note c">Sign in with Google, or just try it as a guest.</p></Reveal>
      <Reveal delay={100}><Faq items={items} /></Reveal>
    </div>
  </div></section>);
}

export function Final() {
  return (<section id="about" className="final"><div className="wrap c"><Reveal as="h2">Find out what’s actually holding you back.</Reveal>
    <Reveal delay={100} as="p" className="lead">A short diagnostic. A clear starting point. No account needed.</Reveal>
    <Reveal delay={200}><AppLink className="btn w">Start your diagnostic →</AppLink></Reveal></div></section>);
}

export function Footer() {
  return (<footer><div className="wrap"><div className="fg"><div><Logo sub /><p className="mut" style={{ maxWidth: 300 }}>Understand the gap. Discover the path. Master mathematics.</p></div>
    <div className="fl"><a href="#how">How It Works</a><a href="#path">Learning Path</a><a href="#exams">SAT & SNBT</a><AppLink className="">Launch App</AppLink></div>
    <div className="fl"><a href={GITHUB} target="_blank" rel="noopener">GitHub</a><a href="https://youtu.be/s2OKHyAU2FI" target="_blank" rel="noopener">YouTube demo</a></div></div>
    <div className="copy">© {new Date().getFullYear()} MathMap. All rights reserved.</div></div></footer>);
}
