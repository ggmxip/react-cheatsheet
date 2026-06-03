import { useState, useEffect } from 'react'
import SearchBar from './SearchBar'

export default function Sidebar({ sections, isOpen, onClose, onNavigate }) {
  const [activeId, setActiveId] = useState('')

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id)
          }
        })
      },
      { rootMargin: '-80px 0px -60% 0px', threshold: 0.1 }
    )

    sections.forEach(s => {
      const el = document.getElementById(s.id)
      if (el) observer.observe(el)
    })

    return () => observer.disconnect()
  }, [sections])

  const handleClick = (id) => {
    onNavigate?.(id)
    onClose?.()
  }

  return (
    <aside className={`sidebar ${isOpen ? 'open' : ''}`}>
      <div className="sidebar-inner">
        <div className="sidebar-header">
          <h2 className="sidebar-title">React Cheat Sheet</h2>
          <SearchBar sections={sections} onNavigate={onNavigate} />
        </div>
        <nav className="sidebar-nav">
          {sections.map(s => (
            <button
              key={s.id}
              className={`sidebar-link ${activeId === s.id ? 'active' : ''}`}
              onClick={() => handleClick(s.id)}
            >
              {s.title}
            </button>
          ))}
        </nav>
      </div>
      {isOpen && <div className="sidebar-overlay" onClick={onClose} />}
    </aside>
  )
}
