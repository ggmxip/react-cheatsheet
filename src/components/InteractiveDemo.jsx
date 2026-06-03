import { useState } from 'react'
import CodeBlock from './CodeBlock'

export default function InteractiveDemo({ code, children, label = 'Try it', onOpenPlayground, filename = 'App.js' }) {
  const [tab, setTab] = useState('result')

  return (
    <div className="interactive-demo">
      <div className="demo-tabs">
        <button
          className={`demo-tab ${tab === 'result' ? 'active' : ''}`}
          onClick={() => setTab('result')}
        >
          {label}
        </button>
        <button
          className={`demo-tab ${tab === 'code' ? 'active' : ''}`}
          onClick={() => setTab('code')}
        >
          Code
        </button>
        <span className="demo-tab-spacer" />
        {onOpenPlayground && (
          <button
            className="demo-playground-btn"
            onClick={() => onOpenPlayground(code)}
            title="Open in Playground"
          >
            Open in Playground
          </button>
        )}
      </div>
      <div className={`demo-content ${tab === 'result' ? 'demo-result' : ''}`}>
        {tab === 'result' ? children : <CodeBlock code={code} filename={filename} />}
      </div>
    </div>
  )
}
