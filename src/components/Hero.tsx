import { ArrowDown, ArrowDownToLine, ArrowRight, BookOpenCheck, Braces, CheckCircle2, Database, GitMerge, MapPin, Workflow } from 'lucide-react'
import { profile } from '../data/profile'

export function Hero() {
  return <section className="hero page-shell" id="home" aria-labelledby="hero-title">
    <div className="hero-grid">
      <div className="hero-copy">
        <p className="eyebrow hero-eyebrow"><span /> Senior Software Engineer · Applied AI</p>
        <h1 id="hero-title">{profile.headline.before} <em>{profile.headline.emphasis}</em><br className="desktop-break" /> {profile.headline.after}<span className="accent">.</span></h1>
        <p className="hero-description">{profile.intro}</p>
        <div className="hero-actions flex flex-wrap gap-3">
          <a href="#work" className="button primary">Explore my work <ArrowRight size={19} /></a>
          <a href="#resume" className="button secondary"><ArrowDownToLine size={18} /> View résumé</a>
        </div>
        <div className="hero-location"><MapPin size={17} /> {profile.location}</div>
      </div>
      <Architecture />
    </div>
    <div className="hero-bottom">
      <div className="hero-stat"><strong>{profile.experienceYears}<span> years</span></strong><span>Software engineering</span></div>
      <div className="hero-stat"><strong>AI / ML</strong><span>Applied specialization</span></div>
      <div className="hero-stat"><strong>End-to-end</strong><span>Data, models &amp; production</span></div>
      <a href="#work" className="scroll-link" aria-label="Scroll to selected work"><ArrowDown size={21} /></a>
    </div>
  </section>
}

function Architecture() {
  return <figure className="architecture" aria-label="Illustrative AI architecture: authorized data is retrieved and passed to a model and tool router, validated, and delivered as a grounded response.">
    <div className="arch-top"><span><span className="status-dot" /> Applied AI · reference architecture</span><span className="arch-version">Conceptual</span></div>
    <div className="arch-canvas">
      <div className="arch-source-row">
        <div className="arch-node source"><Database size={19} /><span>Enterprise data</span><small>Authorized sources</small></div>
        <div className="arch-node source"><Braces size={19} /><span>Context &amp; tools</span><small>Structured inputs</small></div>
      </div>
      <div className="arch-join" aria-hidden="true"><i /><i /><i /></div>
      <div className="arch-node arch-main"><span className="arch-node-icon"><GitMerge size={22}/></span><div><strong>Retrieval &amp; orchestration</strong><small>Search · rerank · model routing</small></div><span className="arch-signal" aria-hidden="true">↗</span></div>
      <div className="arch-vertical" aria-hidden="true"><i /></div>
      <div className="arch-node arch-check"><span className="arch-node-icon"><Workflow size={22}/></span><div><strong>Evaluation &amp; validation</strong><small>Grounding · tests · safety checks</small></div><CheckCircle2 className="check-color" size={18}/></div>
      <div className="arch-vertical" aria-hidden="true"><i /></div>
      <div className="arch-output"><BookOpenCheck size={20} /><div><strong>Grounded response</strong><small>Traceable &amp; structured</small></div><span className="arch-output-check"><CheckCircle2 size={18} /></span></div>
    </div>
    <figcaption className="arch-footer"><span><span className="legend-dot" />Data flow</span><span>Illustrative system design</span></figcaption>
  </figure>
}
