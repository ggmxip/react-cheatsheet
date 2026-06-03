import { useEffect, useRef, useState } from 'react'
import Prism from 'prismjs'

export default function CodeBlock({ code, language = 'jsx' }) {
  const codeRef = useRef(null)
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    if (codeRef.current) Prism.highlightElement(codeRef.current)
  }, [code])

  const handleCopy = () => {
    navigator.clipboard.writeText(code)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="code-block-wrapper">
      <pre className={`code-block language-${language}`}>
        <code ref={codeRef} className={`language-${language}`}>{code}</code>
      </pre>
      <button className="copy-btn" onClick={handleCopy}>
        {copied ? (
          <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" width="14" height="14"><path d="M4 10l4 4 8-8" /></svg>
        ) : (
          <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" width="14" height="14"><rect x="6" y="6" width="10" height="10" rx="1.5" /><path d="M3 10v-4a3 3 0 013-3h4" /></svg>
        )}
      </button>
    </div>
  )
}
