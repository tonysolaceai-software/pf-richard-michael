import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, Check, Copy, Mail, Printer } from 'lucide-react'
import { experience, profile, skills } from '../data/profile'
import { SectionHeading } from './Layout'

export function Contact() {
  const [copyStatus, setCopyStatus] = useState('')
  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopyStatus('Email copied')
    } catch {
      setCopyStatus('Copy unavailable — select the address above.')
    }
  }
  return <section className="page-shell section" id="contact">
    <div className="contact-panel">
      <SectionHeading eyebrow="Contact" title="Let’s build something meaningful.">I welcome conversations about applied AI, model evaluation, distributed machine learning, and senior engineering opportunities.</SectionHeading>
      <div className="contact-actions">
        <p className="contact-email">{profile.email}</p>
        <div className="flex flex-wrap gap-3">
          <a className="button primary" href={'mailto:' + profile.email}><Mail size={18}/> Send an email <ArrowUpRight size={17}/></a>
          <button className="button secondary" onClick={copyEmail}>{copyStatus === 'Email copied' ? <Check size={18}/> : <Copy size={18}/>} Copy email</button>
        </div>
        <p className="copy-status" role="status">{copyStatus}</p>
        <div className="flex flex-wrap gap-4">{profile.links.github && <a className="text-link" href={profile.links.github} target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={15}/></a>}{profile.links.linkedin && <a className="text-link" href={profile.links.linkedin} target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight size={15}/></a>}</div>
      </div>
    </div>
  </section>
}

export function Resume() {
  const detailsRef = useRef<HTMLDetailsElement>(null)
  useEffect(() => {
    const openFromHash = () => {
      if (window.location.hash === '#resume' && detailsRef.current) detailsRef.current.open = true
    }
    const openOnLink = (event: MouseEvent) => {
      if (event.target instanceof Element && event.target.closest('a[href="#resume"]') && detailsRef.current) {
        detailsRef.current.open = true
      }
    }
    let priorOpen = false
    const beforePrint = () => {
      if (!detailsRef.current) return
      priorOpen = detailsRef.current.open
      detailsRef.current.open = true
    }
    const afterPrint = () => { if (detailsRef.current) detailsRef.current.open = priorOpen }
    openFromHash()
    window.addEventListener('hashchange', openFromHash)
    document.addEventListener('click', openOnLink)
    window.addEventListener('beforeprint', beforePrint)
    window.addEventListener('afterprint', afterPrint)
    return () => {
      window.removeEventListener('hashchange', openFromHash)
      document.removeEventListener('click', openOnLink)
      window.removeEventListener('beforeprint', beforePrint)
      window.removeEventListener('afterprint', afterPrint)
    }
  }, [])
  return <section id="resume" className="page-shell resume-section">
    <details className="resume-details" ref={detailsRef}>
      <summary>Résumé <span>Print-friendly career summary</span></summary>
      <div className="resume-controls">
        <button className="button secondary small" onClick={() => window.print()}><Printer size={17}/> Print / Save PDF</button>
        {profile.links.resume && <a className="button secondary small" href={profile.links.resume} download>Download résumé</a>}
      </div>
      <article id="print-resume" className="resume-document">
        <header><h2>{profile.name}</h2><p>{profile.title}</p><p>{profile.location} · {profile.email}</p></header>
        <h3>Professional summary</h3><p>{profile.about}</p>
        <h3>Experience</h3>
        {experience.map(role => <div className="resume-role" key={role.id}><h4>{role.company} — {role.role}</h4><p>{role.period} · {role.workType}</p><ul>{role.bullets.map(bullet => <li key={bullet}>{bullet}</li>)}</ul></div>)}
        <h3>Technical skills</h3>{skills.map(group => <p key={group.title}><strong>{group.title}:</strong> {group.items.join(', ')}</p>)}
        <h3>Education</h3><p><strong>{profile.education.institution}</strong> — {profile.education.degree} · {profile.education.period}</p>
      </article>
    </details>
  </section>
}
