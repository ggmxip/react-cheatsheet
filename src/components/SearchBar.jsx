import { useState, useEffect, useRef, useMemo } from 'react'

export default function SearchBar({ sections, onNavigate }) {
  const [query, setQuery] = useState('')
  const [showResults, setShowResults] = useState(false)
  const wrapperRef = useRef(null)

  const results = useMemo(() => {
    if (!query.trim()) return []
    const q = query.toLowerCase()
    return sections.filter(s =>
      s.title.toLowerCase().includes(q) ||
      s.keywords?.some(k => k.toLowerCase().includes(q))
    )
  }, [query, sections])

  useEffect(() => {
    const handleClick = (e) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target)) {
        setShowResults(false)
      }
    }
    document.addEventListener('mousedown', handleClick)
    return () => document.removeEventListener('mousedown', handleClick)
  }, [])

  const handleSelect = (id) => {
    setShowResults(false)
    setQuery('')
    onNavigate?.(id)
  }

  return (
    <div className="search-wrapper" ref={wrapperRef}>
      <input
        type="text"
        className="search-bar"
        placeholder="Search sections..."
        value={query}
        onChange={e => setQuery(e.target.value)}
        onFocus={() => query.trim() && setShowResults(true)}
      />
      {showResults && results.length > 0 && (
        <ul className="search-results">
          {results.map(s => (
            <li key={s.id} onClick={() => handleSelect(s.id)}>
              {s.title}
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
