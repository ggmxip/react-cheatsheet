import { useState } from 'react'
import CodeBlock from './CodeBlock'

export default function InteractiveDemo({ code, children, label = 'Live Demo' }) {
  const [tab, setTab] = useState('result')

  return (
    <div className="interactive-demo">
      <div className="demo-tabs">
        <button className={`demo-tab ${tab === 'result' ? 'active' : ''}`} onClick={() => setTab('result')}>
          <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" width="14" height="14"><rect x="3" y="3" width="14" height="14" rx="2" /><path d="M7 8l4 2-4 2" /></svg>
          {label}
        </button>
        <button className={`demo-tab ${tab === 'code' ? 'active' : ''}`} onClick={() => setTab('code')}>
          <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" width="14" height="14"><path d="M12 7l3 3-3 3M8 7l-3 3 3 3" /></svg>
          Code
        </button>
      </div>
      <div className={`demo-content ${tab === 'result' ? 'demo-result' : ''}`}>
        {tab === 'result' ? children : <CodeBlock code={code} />}
      </div>
    </div>
  )
}
