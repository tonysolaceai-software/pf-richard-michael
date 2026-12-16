import { ArrowDownToLine, ArrowUpRight, Menu, Moon, Sun, X } from 'lucide-react'
import { useState, useEffect } from 'react'
import type { ReactNode } from 'react'
import { profile } from '../data/profile'

const navigation = [
  { label: 'Work', href: '#work' },
  { label: 'Lab', href: '#lab' },
  { label: 'Experience', href: '#experience' },
  { label: 'Expertise', href: '#expertise' },
  { label: 'Contact', href: '#contact' },
]

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [theme, setTheme] = useState<'dark' | 'light'>(() => document.documentElement.dataset.theme === 'light' ? 'light' : 'dark')

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    try { localStorage.setItem('rmo-theme', theme) } catch { /* private browser */ }
  }, [theme])

  useEffect(() => {
    if (!menuOpen) return
    const dismiss = (event: KeyboardEvent) => { if (event.key === 'Escape') setMenuOpen(false) }
    document.addEventListener('keydown', dismiss)
    return () => document.removeEventListener('keydown', dismiss)
  }, [menuOpen])

  return (
    <header className="site-header">
      <div className="page-shell header-inner flex items-center justify-between gap-5">
        <a href="#home" className="brand flex items-center gap-3" onClick={() => setMenuOpen(false)}>
          <span className="brand-mark" aria-hidden="true">r<span>.</span></span>
          <span>{profile.name}<span className="brand-subtitle">AI &amp; software engineer</span></span>
        </a>
        <nav className="desktop-nav" aria-label="Main navigation">
          {navigation.map(link => <a key={link.href} href={link.href}>{link.label}</a>)}
        </nav>
        <div className="flex items-center gap-2">
          <button className="icon-button" aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'} onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}>
            {theme === 'dark' ? <Sun size={19} /> : <Moon size={19} />}
          </button>
          <a className="button small secondary resume-nav" href="#resume"><ArrowDownToLine size={16} /> Résumé</a>
          <button className="icon-button mobile-menu-button" aria-label={menuOpen ? 'Close navigation' : 'Open navigation'} aria-expanded={menuOpen} aria-controls="mobile-navigation" onClick={() => setMenuOpen(open => !open)}>
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>
      {menuOpen && <nav id="mobile-navigation" className="mobile-nav page-shell" aria-label="Mobile navigation">
        {navigation.map(link => <a key={link.href} href={link.href} onClick={() => setMenuOpen(false)}>{link.label}<ArrowUpRight size={15} /></a>)}
        <a href="#resume" onClick={() => setMenuOpen(false)}>Résumé <ArrowDownToLine size={15} /></a>
      </nav>}
    </header>
  )
}

export function SectionHeading({ eyebrow, title, children }: { eyebrow: string; title: string; children?: ReactNode }) {
  return <div className="section-heading">
    <p className="eyebrow"><span />{eyebrow}</p>
    <h2>{title}</h2>
    {children && <p className="section-description">{children}</p>}
  </div>
}

export function Tags({ items }: { items: string[] }) {
  return <div className="flex flex-wrap items-center gap-2">{items.map(item => <span className="tag" key={item}>{item}</span>)}</div>
}

export function Footer() {
  return <footer className="page-shell footer flex flex-wrap items-center justify-between gap-4">
    <span>© {new Date().getFullYear()} {profile.name}</span>
    <a href="#home" className="text-link">Back to top <ArrowUpRight size={15} /></a>
  </footer>
}
