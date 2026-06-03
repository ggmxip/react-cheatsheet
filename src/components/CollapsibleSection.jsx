import { useRef, useEffect } from 'react'

export default function CollapsibleSection({ id, title, isOpen, onToggle, children }) {
  const bodyRef = useRef(null)

  useEffect(() => {
    if (isOpen && id === 'playground') return
    if (isOpen) {
      const el = document.getElementById(id)
      if (el && !isElementVisible(el)) {
        el.scrollIntoView({ behavior: 'smooth', block: 'nearest' })
      }
    }
  }, [isOpen, id])

  return (
    <section id={id} className={`cheat-section ${isOpen ? 'open' : ''}`}>
      <button
        className="section-header"
        onClick={() => onToggle(id)}
        aria-expanded={isOpen}
      >
        <svg
          className={`chevron ${isOpen ? 'rotated' : ''}`}
          viewBox="0 0 20 20"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          width="20"
          height="20"
        >
          <path d="M7 7l5 5 5-5" />
        </svg>
        <h2>{title}</h2>
      </button>
      <div
        className={`collapse-body ${isOpen ? 'open' : ''}`}
        ref={bodyRef}
      >
        <div className="collapse-inner">
          {children}
        </div>
      </div>
    </section>
  )
}

function isElementVisible(el) {
  const rect = el.getBoundingClientRect()
  return rect.top < window.innerHeight - 100 && rect.bottom > 100
}
