import { Sandpack } from '@codesandbox/sandpack-react'

const DEFAULT_CODE = `import { useState } from "react"

export default function App() {
  const [count, setCount] = useState(0)
  return (
    <div style={{ padding: 20, fontFamily: "system-ui, sans-serif", color: "#d6deeb" }}>
      <h1 style={{ color: "#fff" }}>React Playground</h1>
      <p>Count: {count}</p>
      <button onClick={() => setCount(c => c + 1)}>+</button>
      <button onClick={() => setCount(c => c - 1)}>-</button>
    </div>
  )
}`

export default function Playground({ visible, code, onClose }) {
  return (
    <div className={`playground-panel ${visible ? 'visible' : ''}`}>
      <div className="playground-header">
        <h3>Playground</h3>
        <button className="playground-close" onClick={onClose}>
          <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" width="18" height="18">
            <path d="M5 5l10 10M15 5l-10 10" />
          </svg>
        </button>
      </div>
      <Sandpack
        template="react"
        theme="dark"
        options={{
          editorHeight: '100%',
          showLineNumbers: true,
          showTabs: true,
          showNavigator: false,
          showRefreshButton: true,
          resizablePanels: true,
        }}
        files={{
          '/App.js': code || DEFAULT_CODE,
        }}
        customSetup={{
          dependencies: {},
        }}
      />
    </div>
  )
}
