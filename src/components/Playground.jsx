import { Sandpack } from '@codesandbox/sandpack-react'

const DEFAULT_CODE = `import { useState } from "react"

export default function App() {
  const [count, setCount] = useState(0)
  return (
    <div style={{
      padding: 24, fontFamily: "system-ui, sans-serif",
      color: "#e2e8f0", maxWidth: 480, margin: "0 auto"
    }}>
      <h1 style={{ fontSize: 24, margin: "0 0 8px", background: "linear-gradient(135deg,#22d3ee,#a78bfa)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
        React Playground
      </h1>
      <p style={{ fontSize: 48, fontWeight: 700, color: "#22d3ee", margin: "24px 0" }}>{count}</p>
      <div style={{ display: "flex", gap: 8 }}>
        <button onClick={() => setCount(c => c + 1)}>+</button>
        <button onClick={() => setCount(c => c - 1)}>-</button>
        <button onClick={() => setCount(0)}>Reset</button>
      </div>
    </div>
  )
}`

export default function Playground({ code }) {
  return (
    <div className="playground-section">
      <Sandpack
        template="react"
        theme="dark"
        options={{
          editorHeight: 500,
          showLineNumbers: true,
          showTabs: true,
          showNavigator: false,
          showRefreshButton: true,
          resizablePanels: true,
        }}
        files={{ '/App.js': code || DEFAULT_CODE }}
        customSetup={{ dependencies: {} }}
      />
    </div>
  )
}
