import { useState } from 'react'
import { BrainCircuit, Code2, Database, GraduationCap, Layers, Network, ChevronDown, ShieldCheck } from 'lucide-react'
import { experience, profile, skills } from '../data/profile'
import { SectionHeading, Tags } from './Layout'

export function ExperienceSection() {
  const [expanded, setExpanded] = useState<Set<string>>(new Set(['contractor']))
  function toggle(id: string) {
    setExpanded(previous => {
      const next = new Set(previous)
      if (next.has(id)) next.delete(id); else next.add(id)
      return next
    })
  }
  return <section className="page-shell section" id="experience">
    <div className="experience-layout">
      <div><SectionHeading eyebrow="Career journey" title="From software to applied AI.">A progression through full-stack software, distributed data, machine learning, and generative AI.</SectionHeading>
        <div className="education-card"><GraduationCap size={25}/><div><p className="eyebrow">Education</p><h3>{profile.education.institution}</h3><p>{profile.education.degree}</p><span>{profile.education.period}</span></div></div>
      </div>
      <div className="timeline">
        {experience.map((role, index) => <article className="timeline-item" key={role.id}>
          <span className={'timeline-dot ' + (index === 0 ? 'current' : '')} aria-hidden="true"/>
          <button className="role-toggle" onClick={() => toggle(role.id)} aria-expanded={expanded.has(role.id)} aria-controls={'role-' + role.id}>
            <div><p className="role-period">{role.period}</p><h3>{role.company}</h3><p className="role-title">{role.role}</p></div>
            <ChevronDown size={20} className={expanded.has(role.id) ? 'rotate-180' : ''}/>
          </button>
          <p className="role-summary">{role.summary}</p>
          {expanded.has(role.id) && <div id={'role-' + role.id} className="role-details"><ul>{role.bullets.map(item => <li key={item}>{item}</li>)}</ul><Tags items={role.stack}/><p className="role-type">{role.workType}</p></div>}
        </article>)}
      </div>
    </div>
  </section>
}

const skillIcons = [BrainCircuit, ShieldCheck, Layers, Code2, Database, Network]
export function Expertise() {
  return <section className="page-shell section" id="expertise">
    <SectionHeading eyebrow="Technical toolkit" title="Built across the stack.">A practical foundation in machine learning, AI application development and scalable software infrastructure.</SectionHeading>
    <div className="skills-grid">{skills.map((group, index) => {
      const Icon = skillIcons[index % skillIcons.length]
      return <article className="skill-card" key={group.title}><Icon size={25}/><h3>{group.title}</h3><p>{group.detail}</p><Tags items={group.items}/></article>
    })}</div>
    <div className="about-note"><span className="eyebrow"><span />About my work</span><p>{profile.about}</p></div>
  </section>
}
