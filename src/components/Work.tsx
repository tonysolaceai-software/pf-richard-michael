import { useEffect, useRef, useState } from 'react'
import {
  ArrowRight, ArrowUpRight, Braces, CheckCircle2, Database, FileText, GitMerge,
  Layers3, ListFilter, Search, ShieldCheck, Sparkles, X, Waypoints, Workflow,
} from 'lucide-react'
import { caseStudies, categories } from '../data/caseStudies'
import type { CaseStudy, Category } from '../data/caseStudies'
import { SectionHeading, Tags } from './Layout'

export function Work() {
  const [category, setCategory] = useState<'All' | Category>('All')
  const [selected, setSelected] = useState<CaseStudy | null>(null)
  const filtered = caseStudies.filter(item => category === 'All' || item.category === category)
  return <section className="page-shell section" id="work">
    <div className="work-heading">
      <SectionHeading eyebrow="Selected work" title="Engineering in practice.">
        Technical case-study themes grounded in my résumé, with illustrative designs for the problems I work on.
      </SectionHeading>
      <div className="filter-list" aria-label="Filter case studies">
        {categories.map(item => <button className={'filter ' + (category === item ? 'active' : '')} aria-pressed={category === item} onClick={() => setCategory(item)} key={item}>{item}</button>)}
      </div>
    </div>
    <div className="case-grid" aria-live="polite">
      {filtered.map(study => <article className="case-card" key={study.id}>
        <CaseVisual visual={study.visual} />
        <div className="case-body">
          <p className="case-context">{study.context}</p>
          <h3>{study.title}</h3>
          <p className="case-description">{study.description}</p>
          <Tags items={study.stack} />
          <button className="case-button text-link" onClick={() => setSelected(study)}>View case study <ArrowUpRight size={18} /></button>
        </div>
      </article>)}
    </div>
    {selected && <CaseDialog study={selected} onClose={() => setSelected(null)} />}
  </section>
}

function CaseVisual({ visual }: { visual: CaseStudy['visual'] }) {
  if (visual === 'rag') return <div className="case-visual rag-visual" aria-hidden="true">
    <div className="visual-label"><span className="status-dot"/>Retrieval pipeline</div>
    <div className="visual-flow">
      <div className="visual-node"><FileText size={23} /><span>Documents</span></div><ArrowRight className="flow-arrow" size={19} />
      <div className="visual-node selected"><Search size={23} /><span>Vector search</span></div><ArrowRight className="flow-arrow" size={19} />
      <div className="visual-node"><Sparkles size={23} /><span>Model</span></div>
    </div>
    <div className="visual-foot"><span><ShieldCheck size={13} /> Evidence &amp; access checks</span><span>Cited response</span></div>
  </div>
  if (visual === 'eval') return <div className="case-visual eval-visual" aria-hidden="true">
    <div className="visual-label"><span className="status-dot"/>Benchmark runner</div>
    <div className="eval-mini">
      <div><Braces size={17}/><span>Correctness</span><span className="mini-track"><i style={{width: '86%'}}/></span><CheckCircle2 size={16}/></div>
      <div><Layers3 size={17}/><span>Grounding</span><span className="mini-track"><i style={{width: '73%'}}/></span><CheckCircle2 size={16}/></div>
      <div><ListFilter size={17}/><span>Instruction fit</span><span className="mini-track"><i style={{width: '94%'}}/></span><CheckCircle2 size={16}/></div>
    </div>
    <div className="visual-foot"><span>Rubrics · tests · reviewers</span><span>Illustrative scores</span></div>
  </div>
  if (visual === 'match') return <div className="case-visual match-visual" aria-hidden="true">
    <div className="visual-label"><span className="status-dot"/>Entity matching</div>
    <div className="cluster-flow">
      <div className="record-stack"><span>Record A</span><span>Record B</span><span>Record C</span></div><GitMerge size={28} className="flow-arrow"/><div className="match-center"><Waypoints size={32}/><span>Match scoring</span></div><ArrowRight size={19} className="flow-arrow"/><div className="record-stack output"><span>Match</span><span>Review</span></div>
    </div>
    <div className="visual-foot"><span><ShieldCheck size={13} /> Privacy-aware processing</span><span>Confidence-based</span></div>
  </div>
  return <div className="case-visual recommend-visual" aria-hidden="true">
    <div className="visual-label"><span className="status-dot"/>Model lifecycle</div>
    <div className="visual-flow">
      <div className="visual-node"><Database size={23}/><span>Events</span></div><ArrowRight className="flow-arrow" size={19}/>
      <div className="visual-node selected"><Workflow size={23}/><span>Features</span></div><ArrowRight className="flow-arrow" size={19}/>
      <div className="visual-node"><Layers3 size={23}/><span>Ranking</span></div>
    </div>
    <div className="visual-foot"><span>Train · validate · serve</span><span>Monitor drift</span></div>
  </div>
}

function CaseDialog({ study, onClose }: { study: CaseStudy; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)
  useEffect(() => {
    const dialog = ref.current
    const previousFocus = document.activeElement as HTMLElement | null
    dialog?.showModal()
    closeRef.current?.focus()
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      dialog?.close()
      document.body.style.overflow = previousOverflow
      previousFocus?.focus()
    }
  }, [])
  return <dialog ref={ref} className="case-dialog" onCancel={event => { event.preventDefault(); onClose() }} onClick={event => { if (event.target === event.currentTarget) onClose() }} aria-labelledby="case-dialog-title">
    <div className="dialog-content">
      <div className="dialog-top flex justify-between items-start gap-4">
        <p className="eyebrow"><span /> {study.category} · Reference design</p>
        <button className="icon-button" ref={closeRef} onClick={onClose} aria-label="Close case study"><X size={22}/></button>
      </div>
      <h2 id="case-dialog-title">{study.title}</h2>
      <p className="muted text-sm mt-3">Illustrative architecture derived from résumé experience; not an employer's proprietary system or reported project outcome.</p>
      <Tags items={study.stack} />
      <h3>Problem</h3><p>{study.challenge}</p>
      <h3>Reference architecture</h3>
      <div className="detail-flow">{study.steps.map((step, index) => <div className="detail-step" key={step}><span>{step}</span>{index < study.steps.length - 1 && <ArrowRight size={16} aria-hidden="true"/>}</div>)}</div>
      <h3>Implementation approach</h3><ul>{study.approach.map(item => <li key={item}>{item}</li>)}</ul>
      <h3>Engineering trade-offs</h3><ul>{study.tradeoffs.map(item => <li key={item}>{item}</li>)}</ul>
      <h3>Suggested validation metrics</h3><Tags items={study.measures}/>
      <h3>Further reading</h3><ul className="resource-links">{study.resources.map(resource => <li key={resource.url}><a href={resource.url} target="_blank" rel="noreferrer">{resource.label}<ArrowUpRight size={15}/></a></li>)}</ul>
    </div>
  </dialog>
}
