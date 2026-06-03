import { useState, useEffect, useMemo, useRef } from 'react'

export default function NavBar({ sections, filterQuery, onFilterChange, onNavigate }) {
  const [scrolled, setScrolled] = useState(false)
  const [activeId, setActiveId] = useState('')
  const [mobileOpen, setMobileOpen] = useState(false)
  const inputRef = useRef(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(e => { if (e.isIntersecting) setActiveId(e.target.id) })
      },
      { rootMargin: '-100px 0px -60% 0px' }
    )
    const ids = ['hero', ...sections.map(s => s.id)]
    ids.forEach(id => { const el = document.getElementById(id); if (el) observer.observe(el) })
    return () => observer.disconnect()
  }, [sections])

  const filteredSections = useMemo(() => {
    if (!filterQuery.trim()) return sections
    const q = filterQuery.toLowerCase()
    return sections.filter(s =>
      s.title.toLowerCase().includes(q) ||
      s.keywords?.some(k => k.toLowerCase().includes(q))
    )
  }, [filterQuery, sections])

  const handleKeyDown = (e) => {
    if (e.key === 'Escape') { onFilterChange(''); inputRef.current?.blur() }
    if (e.key === 'Enter' && filteredSections.length > 0) {
      onNavigate(filteredSections[0].id)
      onFilterChange('')
      inputRef.current?.blur()
    }
  }

  return (
    <>
      <nav className={`nav-bar ${scrolled ? 'scrolled' : ''}`}>
        <div className="nav-inner">
          <a href="#hero" className="nav-logo" onClick={() => { onFilterChange(''); window.scrollTo({ top: 0, behavior: 'smooth' }) }}>
            <span className="nav-logo-icon">⚡</span>
            <span className="nav-logo-text">React</span>
          </a>

          <div className="nav-search">
            <svg className="nav-search-icon" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" width="16" height="16">
              <circle cx="8.5" cy="8.5" r="5.5" /><path d="M12.5 12.5l4 4" />
            </svg>
            <input
              ref={inputRef}
              className="nav-search-input"
              placeholder="Search..."
              value={filterQuery}
              onChange={e => onFilterChange(e.target.value)}
              onKeyDown={handleKeyDown}
            />
            {filterQuery && (
              <button className="nav-search-clear" onClick={() => { onFilterChange(''); inputRef.current?.focus() }}>
                <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" width="14" height="14">
                  <path d="M5 5l10 10M15 5l-10 10" />
                </svg>
              </button>
            )}
          </div>

          <div className="nav-links">
            {sections.slice(0, 6).map(s => (
              <button
                key={s.id}
                className={`nav-link ${activeId === s.id ? 'active' : ''}`}
                onClick={() => { onNavigate(s.id); onFilterChange('') }}
              >
                {s.title}
              </button>
            ))}
            <button className="nav-link playground-link" onClick={() => { document.getElementById('playground')?.scrollIntoView({ behavior: 'smooth' }); onFilterChange('') }}>
              Playground
            </button>
          </div>

          <button className="nav-mobile-toggle" onClick={() => setMobileOpen(o => !o)}>
            <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" width="20" height="20">
              {mobileOpen ? <path d="M5 5l10 10M15 5l-10 10" /> : <path d="M3 5h14M3 10h14M3 15h14" />}
            </svg>
          </button>
        </div>
      </nav>

      {mobileOpen && (
        <div className="nav-mobile-menu">
          {sections.map(s => (
            <button key={s.id} className="nav-mobile-link" onClick={() => { onNavigate(s.id); onFilterChange(''); setMobileOpen(false) }}>
              {s.title}
            </button>
          ))}
          <button className="nav-mobile-link playground-link" onClick={() => { document.getElementById('playground')?.scrollIntoView({ behavior: 'smooth' }); setMobileOpen(false) }}>
            Playground
          </button>
        </div>
      )}
    </>
  )
}
