import { useState } from 'react'
import { CheckCircle2, CircleAlert, FlaskConical, RotateCcw } from 'lucide-react'
import { evaluateBenchmark } from '../lib/evaluation'
import type { ModelId } from '../lib/evaluation'
import { SectionHeading } from './Layout'

export function EvaluationLab() {
  const [model, setModel] = useState<ModelId>('candidate-a')
  const [threshold, setThreshold] = useState(80)
  const results = evaluateBenchmark(model, threshold)
  return <section className="page-shell section" id="lab">
    <SectionHeading eyebrow="Interactive lab" title="Make AI quality measurable.">
      Try a small, transparent evaluation workflow. Compare two synthetic candidates and adjust the acceptance threshold to see how results change.
    </SectionHeading>
    <div className="lab-panel">
      <div className="lab-header flex flex-wrap justify-between items-center gap-3">
        <div className="flex items-center gap-3"><span className="lab-icon"><FlaskConical size={22}/></span><div><h3>Model evaluation sandbox</h3><p>Deterministic demo · synthetic ratings, no live model calls</p></div></div>
        <button className="text-link" onClick={() => { setModel('candidate-a'); setThreshold(80) }}><RotateCcw size={15}/> Reset</button>
      </div>
      <div className="lab-grid">
        <div className="lab-config">
          <label htmlFor="candidate">Model candidate</label>
          <select id="candidate" value={model} onChange={event => setModel(event.target.value as ModelId)}>
            <option value="candidate-a">Candidate A</option>
            <option value="candidate-b">Candidate B</option>
          </select>
          <div className="flex justify-between items-center gap-3"><label htmlFor="threshold">Acceptance threshold</label><span className="lab-number">{threshold}/100</span></div>
          <input id="threshold" type="range" min={0} max={100} step={1} value={threshold} onChange={event => setThreshold(Number(event.target.value))}/>
          <div className="lab-rule">
            <h4>Scoring rubric</h4>
            {[['Correctness', '50%'], ['Grounding', '30%'], ['Clarity', '20%']].map(([label, value]) => <div key={label}><span>{label}</span><strong>{value}</strong></div>)}
            <p>A case passes when its rounded weighted score meets the threshold.</p>
          </div>
        </div>
        <div className="lab-results">
          <div className="lab-metrics" aria-live="polite">
            <div><span>AVERAGE SCORE</span><strong>{results.average}<small>/100</small></strong><div className="meter"><i style={{ width: results.average + '%' }}/></div></div>
            <div><span>CASES PASSED</span><strong>{results.passed}<small>/{results.total}</small></strong><div className="meter"><i style={{ width: (results.total ? results.passed / results.total * 100 : 0) + '%' }}/></div></div>
          </div>
          <div className="table-scroll" tabIndex={0} role="region" aria-label="Evaluation results">
            <table className="lab-table">
              <thead><tr><th scope="col">Test case</th><th scope="col">Score</th><th scope="col">Result</th></tr></thead>
              <tbody>{results.rows.map(row => <tr key={row.id}><td><strong>{row.name}</strong><small>{row.task}</small></td><td>{row.score}</td><td><span className={'result ' + (row.passed ? 'pass' : 'review')}>{row.passed ? <CheckCircle2 size={15}/> : <CircleAlert size={15}/>} {row.passed ? 'Pass' : 'Review'}</span></td></tr>)}</tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  </section>
}
