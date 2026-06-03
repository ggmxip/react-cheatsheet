import React, {
  useState, useEffect, useRef, useMemo,
  useReducer, createContext, useContext
} from 'react'
import CodeBlock from './components/CodeBlock'
import InteractiveDemo from './components/InteractiveDemo'
import LiveExample from './components/LiveExample'
import Sidebar from './components/Sidebar'
import CollapsibleSection from './components/CollapsibleSection'
import Playground from './components/Playground'

const sections = [
  { id: 'what', title: 'What is React?', keywords: ['introduction', 'declarative', 'library'] },
  { id: 'jsx', title: 'JSX', keywords: ['syntax', 'template', 'html'] },
  { id: 'components', title: 'Function Components', keywords: ['component', 'function'] },
  { id: 'props', title: 'Props', keywords: ['properties', 'arguments'] },
  { id: 'state', title: 'State & useState', keywords: ['hook', 'state', 'useState'] },
  { id: 'effect', title: 'useEffect', keywords: ['effect', 'side effect', 'lifecycle'] },
  { id: 'refs', title: 'useRef', keywords: ['ref', 'dom', 'reference'] },
  { id: 'callback-memo', title: 'useCallback & useMemo', keywords: ['performance', 'memoization', 'optimization'] },
  { id: 'reducer', title: 'useReducer', keywords: ['reducer', 'complex state', 'dispatch'] },
  { id: 'context', title: 'useContext & Context API', keywords: ['context', 'global state', 'prop drilling'] },
  { id: 'custom-hooks', title: 'Custom Hooks', keywords: ['custom hook', 'reusable'] },
  { id: 'forms', title: 'Forms & Controlled Components', keywords: ['form', 'input', 'controlled'] },
  { id: 'memo', title: 'React.memo', keywords: ['memo', 'prevent re-render'] },
  { id: 'lifting', title: 'Lifting State Up', keywords: ['lifting', 'shared state'] },
  { id: 'advanced', title: 'Fragments, Portals, Suspense', keywords: ['fragment', 'portal', 'suspense', 'lazy'] },
  { id: 'error-boundaries', title: 'Error Boundaries', keywords: ['error', 'boundary', 'catch'] },
  { id: 'conditional', title: 'Conditional Rendering', keywords: ['if', 'ternary', 'condition'] },
  { id: 'lists', title: 'Lists & Keys', keywords: ['list', 'map', 'key'] },
  { id: 'events', title: 'Event Handling', keywords: ['event', 'onClick', 'onChange'] },
]

const ThemeContext = createContext()

function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [name, setName] = useState('')
  const [items] = useState(['JSX', 'Components', 'Props', 'State', 'Hooks'])
  const [openSections, setOpenSections] = useState({})
  const [playgroundOpen, setPlaygroundOpen] = useState(false)
  const [playgroundCode, setPlaygroundCode] = useState(null)

  const toggleSection = (id) => {
    setOpenSections(prev => ({ ...prev, [id]: !prev[id] }))
  }

  const openAll = () => {
    const all = {}
    sections.forEach(s => { all[s.id] = true })
    setOpenSections(all)
  }

  const closeAll = () => {
    setOpenSections({})
  }

  const handleNavigate = (id) => {
    setOpenSections(prev => ({ ...prev, [id]: true }))
    const el = document.getElementById(id)
    if (el) {
      setTimeout(() => el.scrollIntoView({ behavior: 'smooth' }), 50)
    }
  }

  const openInPlayground = (code) => {
    setPlaygroundCode(code)
    setPlaygroundOpen(true)
  }

  const allOpen = sections.every(s => openSections[s.id])

  return (
    <div className="app-layout">
      <button className="mobile-toggle" onClick={() => setSidebarOpen(o => !o)}>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M3 12h18M3 6h18M3 18h18" />
        </svg>
      </button>

      <Sidebar
        sections={sections}
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        onNavigate={handleNavigate}
      />

      <main className="main-content">
        <header className="main-header">
          <h1>React Interview Cheat Sheet</h1>
          <p className="subtitle">
            A quick reference for React fundamentals, hooks, patterns, and interview topics
          </p>
          <div className="header-controls">
            <button className="header-btn" onClick={allOpen ? closeAll : openAll}>
              {allOpen ? 'Collapse All' : 'Expand All'}
            </button>
            <button
              className={`playground-toggle-btn ${playgroundOpen ? 'active' : ''}`}
              onClick={() => setPlaygroundOpen(o => !o)}
            >
              <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" width="14" height="14">
                <path d="M5 3l12 7-12 7V3z" />
              </svg>
              {playgroundOpen ? 'Close Playground' : 'Playground'}
            </button>
          </div>
        </header>

        <CollapsibleSection id="what" title="What is React?" isOpen={openSections.what} onToggle={toggleSection}>
          <p>React is a JavaScript library for building user interfaces. It lets you compose complex UIs from small, isolated pieces of code called <strong>components</strong>.</p>
          <ul>
            <li><strong>Declarative</strong> — describe how your UI should look, React handles the DOM updates</li>
            <li><strong>Component-Based</strong> — build encapsulated components that manage their own state</li>
            <li><strong>Learn Once, Write Anywhere</strong> — works on web, mobile (React Native), and more</li>
            <li><strong>Virtual DOM</strong> — React maintains a lightweight representation of the DOM in memory and syncs efficiently</li>
          </ul>
        </CollapsibleSection>

        <CollapsibleSection id="jsx" title="JSX" isOpen={openSections.jsx} onToggle={toggleSection}>
          <p>JSX is a syntax extension for JavaScript that looks like HTML. It is used with React to describe the UI structure.</p>
          <CodeBlock filename="jsx-basics.jsx" code={`const element = <h1>Hello, world!</h1>

// Embed expressions with curly braces
const name = "React"
const el = <h1>Hello, {name}</h1>

// JSX attributes use camelCase
const img = <img src={url} className="avatar" />

// Conditional class
<div className={isActive ? 'active' : 'inactive'}>

// JSX prevents injection attacks
const safe = <p>{userInput}</p>`} />
          <p>JSX produces React "elements" — plain objects describing what to render. Babel compiles JSX to <code>React.createElement()</code> calls.</p>
          <p><strong>Interview Tip:</strong> JSX is not required — you can use <code>createElement</code> directly, but JSX is more readable.</p>
        </CollapsibleSection>

        <CollapsibleSection id="components" title="Function Components" isOpen={openSections.components} onToggle={toggleSection}>
          <p>Components let you split the UI into independent, reusable pieces. The simplest way to define a component is a JavaScript function.</p>
          <CodeBlock filename="Welcome.jsx" code={`function Welcome({ name }) {
  return <h1>Hello, {name}</h1>
}

// Usage: <Welcome name="Sara" />

// With arrow function:
const Welcome = ({ name }) => <h1>Hello, {name}</h1>

// Component composition:
function App() {
  return (
    <div>
      <Welcome name="Sara" />
      <Welcome name="Cahal" />
    </div>
  )
}`} />
          <p>Component names must start with a capital letter. React treats components starting with lowercase as DOM tags.</p>
          <p><strong>Interview Tip:</strong> Prior to React 16.8, class components were required for state and lifecycle. Hooks made function components the standard.</p>
        </CollapsibleSection>

        <CollapsibleSection id="props" title="Props" isOpen={openSections.props} onToggle={toggleSection}>
          <p>Props (short for "properties") are read-only inputs passed to a component. They let you customize what a component renders.</p>
          <CodeBlock filename="Card.jsx" code={`function Card({ title, children }) {
  return (
    <div className="card">
      <h2>{title}</h2>
      {children}
    </div>
  )
}

// Usage:
<Card title="Hello">
  <p>This is the card body</p>
</Card>

// Default props via destructuring defaults:
function Greet({ name = "Guest" }) {
  return <p>Hi, {name}</p>
}

// Prop spreading (use sparingly):
<Child {...props} />`} />
          <p>Props are immutable — a component must never modify its own props.</p>
          <p><strong>Interview Tip:</strong> "Props drilling" is passing props through multiple intermediate components that don't need them. Solutions: Context API or composition.</p>
        </CollapsibleSection>

        <CollapsibleSection id="state" title="State & useState" isOpen={openSections.state} onToggle={toggleSection}>
          <p>State lets a component "remember" things like user input or fetched data. The <code>useState</code> hook returns the current state and an updater function.</p>
          <CodeBlock filename="Counter.jsx" code={`import { useState } from 'react'

function Counter() {
  const [count, setCount] = useState(0)

  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={() => setCount(c => c + 1)}>
        +
      </button>
    </div>
  )
}

// Functional update (preferred when new state depends on old):
setCount(prev => prev + 1)

// State can be any type:
const [user, setUser] = useState({ name: '', age: 0 })
setUser(prev => ({ ...prev, name: 'Sam' }))`} />
          <p>Call <code>useState</code> at the top level of your component — never inside loops or conditions. State updates are batched in React 18+.</p>

          <InteractiveDemo filename="Counter.js" code={`import { useState } from 'react'

function Counter() {
  const [count, setCount] = useState(0)
  return (
    <div>
      <p style={{ fontSize: 32, fontWeight: 700, color: 'var(--accent)' }}>{count}</p>
      <button onClick={() => setCount(c => c + 1)}>+</button>
      <button onClick={() => setCount(c => c - 1)}>-</button>
      <button onClick={() => setCount(0)}>Reset</button>
    </div>
  )
}`} onOpenPlayground={openInPlayground}>
            <LiveExample>
              <CounterDemo />
            </LiveExample>
          </InteractiveDemo>

          <InteractiveDemo filename="Greeting.js" code={`import { useState } from 'react'

function Greeting() {
  const [name, setName] = useState('')
  return (
    <div>
      <input
        value={name}
        onChange={e => setName(e.target.value)}
        placeholder="Enter your name"
      />
      <p>Hello, {name || 'stranger'}!</p>
    </div>
  )
}`} onOpenPlayground={openInPlayground}>
            <LiveExample>
              <div>
                <input
                  value={name}
                  onChange={e => setName(e.target.value)}
                  placeholder="Enter your name"
                />
                <div className="demo-output" style={{ marginTop: 8 }}>
                  Hello, {name || 'stranger'}!
                </div>
              </div>
            </LiveExample>
          </InteractiveDemo>
        </CollapsibleSection>

        <CollapsibleSection id="effect" title="useEffect" isOpen={openSections.effect} onToggle={toggleSection}>
          <p><code>useEffect</code> lets you perform side effects in function components: data fetching, subscriptions, DOM manipulation, timers, etc.</p>
          <CodeBlock filename="Timer.jsx" code={`import { useEffect } from 'react'

// Runs after every render:
useEffect(() => {
  document.title = \`Clicked \${count} times\`
})

// Runs only on mount (empty deps):
useEffect(() => {
  fetch('/api/data').then(res => res.json())
    .then(setData)
}, [])

// With cleanup (runs on unmount / before re-run):
useEffect(() => {
  const timer = setInterval(() => tick(), 1000)
  return () => clearInterval(timer)
}, [])

// Runs when deps change:
useEffect(() => {
  console.log('Name changed:', name)
}, [name])`} />
          <p><strong>Interview Tip:</strong> The cleanup function prevents memory leaks. Always clean up subscriptions, timers, and event listeners.</p>

          <InteractiveDemo filename="DocTitleUpdater.js" code={`import { useState, useEffect } from 'react'

function DocTitleUpdater() {
  const [text, setText] = useState('')
  
  useEffect(() => {
    document.title = text || 'React Cheat Sheet'
    return () => {
      document.title = 'React Cheat Sheet'
    }
  }, [text])

  return (
    <input
      value={text}
      onChange={e => setText(e.target.value)}
      placeholder="Type to update document title"
    />
  )
}`} onOpenPlayground={openInPlayground}>
            <LiveExample>
              <DocTitleDemo />
            </LiveExample>
          </InteractiveDemo>
        </CollapsibleSection>

        <CollapsibleSection id="refs" title="useRef" isOpen={openSections.refs} onToggle={toggleSection}>
          <p><code>useRef</code> returns a mutable ref object that persists across renders. It does not cause re-renders when changed, making it useful for accessing DOM elements or storing mutable values.</p>
          <CodeBlock filename="TextInput.jsx" code={`import { useRef } from 'react'

function TextInput() {
  const inputRef = useRef(null)

  const focus = () => inputRef.current.focus()

  return (
    <>
      <input ref={inputRef} type="text" />
      <button onClick={focus}>Focus input</button>
    </>
  )
}

// Also useful for storing previous values or intervals:
const intervalRef = useRef(null)
intervalRef.current = setInterval(tick, 1000)`} />
          <p><strong>Interview Tip:</strong> Unlike state, changing a ref does NOT trigger a re-render. Use refs for DOM access, animation frames, or tracking render counts.</p>

          <InteractiveDemo filename="FocusDemo.js" code={`import { useRef } from 'react'

function FocusDemo() {
  const inputRef = useRef(null)
  return (
    <div>
      <input ref={inputRef} placeholder="Click the button" />
      <button onClick={() => inputRef.current.focus()}>
        Focus Input
      </button>
    </div>
  )
}`} onOpenPlayground={openInPlayground}>
            <LiveExample>
              <FocusDemo />
            </LiveExample>
          </InteractiveDemo>
        </CollapsibleSection>

        <CollapsibleSection id="callback-memo" title="useCallback & useMemo" isOpen={openSections['callback-memo']} onToggle={toggleSection}>
          <p>These hooks optimize performance by memoizing values and functions, preventing unnecessary re-renders of child components.</p>
          <CodeBlock filename="ExpensiveList.jsx" code={`import { useCallback, useMemo } from 'react'

// useCallback — memoizes a function reference
const handleClick = useCallback(() => {
  doSomething(a, b)
}, [a, b])

// useMemo — memoizes a computed value
const sortedList = useMemo(() => {
  return items.sort((a, b) => a.name.localeCompare(b.name))
}, [items])

// Common interview example:
function ExpensiveList({ items, filter }) {
  const filtered = useMemo(() => {
    return items.filter(i => i.name.includes(filter))
  }, [items, filter])

  return filtered.map(i => <li key={i.id}>{i.name}</li>)
}`} />
          <p><strong>Interview Tip:</strong> Don't over-optimize. Use these hooks only when you've identified a performance bottleneck. Premature memoization adds complexity.</p>

          <InteractiveDemo filename="FibCalculator.js" code={`import { useState, useMemo } from 'react'

function FibCalculator() {
  const [count, setCount] = useState(0)
  const [other, setOther] = useState(0)

  const fib = useMemo(() => {
    const calc = n => n <= 1 ? n : calc(n - 1) + calc(n - 2)
    return calc(count)
  }, [count])

  return (
    <div>
      <p>fib({count}) = {fib}</p>
      <button onClick={() => setCount(c => c + 1)}>Increment</button>
      <p>Other state: {other} (changing this doesn't recalc fib)</p>
      <button onClick={() => setOther(c => c + 1)}>Change other</button>
    </div>
  )
}`} onOpenPlayground={openInPlayground}>
            <LiveExample>
              <FibDemo />
            </LiveExample>
          </InteractiveDemo>
        </CollapsibleSection>

        <CollapsibleSection id="reducer" title="useReducer" isOpen={openSections.reducer} onToggle={toggleSection}>
          <p><code>useReducer</code> is an alternative to <code>useState</code> for complex state logic that involves multiple sub-values or when the next state depends on the previous one.</p>
          <CodeBlock filename="ReducerCounter.jsx" code={`import { useReducer } from 'react'

const initialState = { count: 0 }

function reducer(state, action) {
  switch (action.type) {
    case 'increment':
      return { count: state.count + 1 }
    case 'decrement':
      return { count: state.count - 1 }
    case 'reset':
      return { count: action.payload ?? 0 }
    default:
      throw new Error('Unknown action: ' + action.type)
  }
}

function Counter() {
  const [state, dispatch] = useReducer(reducer, initialState)

  return (
    <>
      <p>Count: {state.count}</p>
      <button onClick={() => dispatch({ type: 'increment' })}>+</button>
      <button onClick={() => dispatch({ type: 'decrement' })}>-</button>
      <button onClick={() => dispatch({ type: 'reset', payload: 0 })}>Reset</button>
    </>
  )
}`} />
          <p><strong>Interview Tip:</strong> useReducer is often preferred over useState when the state logic is complex, or when the next state depends on the previous one in non-trivial ways. It also makes state transitions more predictable and testable.</p>

          <InteractiveDemo filename="ReducerCounter.js" code={`const initialState = { count: 0 }
function reducer(state, action) {
  switch (action.type) {
    case 'inc': return { count: state.count + 1 }
    case 'dec': return { count: state.count - 1 }
    case 'reset': return { count: 0 }
    default: return state
  }
}

function Counter() {
  const [state, dispatch] = useReducer(reducer, initialState)
  return (
    <div>
      <div className="demo-count">{state.count}</div>
      <div style={{ display: 'flex', gap: 8 }}>
        <button onClick={() => dispatch({ type: 'inc' })}>+</button>
        <button onClick={() => dispatch({ type: 'dec' })}>-</button>
        <button onClick={() => dispatch({ type: 'reset' })}>Reset</button>
      </div>
    </div>
  )
}`} onOpenPlayground={openInPlayground}>
            <LiveExample>
              <ReducerDemo />
            </LiveExample>
          </InteractiveDemo>
        </CollapsibleSection>

        <CollapsibleSection id="context" title="useContext & Context API" isOpen={openSections.context} onToggle={toggleSection}>
          <p>Context provides a way to pass data through the component tree without passing props down manually at every level (prop drilling).</p>
          <CodeBlock filename="ThemeApp.jsx" code={`import { createContext, useContext } from 'react'

// 1. Create the context
const ThemeContext = createContext('light')

// 2. Provider wraps the tree
function App() {
  const [theme, setTheme] = useState('light')
  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      <Toolbar />
    </ThemeContext.Provider>
  )
}

// 3. Consumer uses useContext
function Toolbar() {
  const { theme, setTheme } = useContext(ThemeContext)
  return (
    <button onClick={() => setTheme(t =>
      t === 'light' ? 'dark' : 'light'
    )}>
      Current theme: {theme}
    </button>
  )
}`} />
          <p><strong>Interview Tip:</strong> Context is not a state management tool — it's a dependency injection mechanism. Use it for truly global data (theme, locale, auth user). For frequent updates, consider that all consumers re-render when context value changes.</p>

          <InteractiveDemo filename="ThemeToggle.js" code={`const ThemeContext = createContext()

function App() {
  const [theme, setTheme] = useState('light')
  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      <Toolbar />
    </ThemeContext.Provider>
  )
}

function Toolbar() {
  const { theme, setTheme } = useContext(ThemeContext)
  return (
    <div>
      <p>Current theme: <strong>{theme}</strong></p>
      <button onClick={() => setTheme(t =>
        t === 'light' ? 'dark' : 'light'
      )}>
        Toggle Theme
      </button>
    </div>
  )
}`} onOpenPlayground={openInPlayground}>
            <LiveExample>
              <ContextDemo />
            </LiveExample>
          </InteractiveDemo>
        </CollapsibleSection>

        <CollapsibleSection id="custom-hooks" title="Custom Hooks" isOpen={openSections['custom-hooks']} onToggle={toggleSection}>
          <p>Custom Hooks let you extract component logic into reusable functions. A custom hook is a JavaScript function whose name starts with <code>use</code> and that may call other hooks.</p>
          <CodeBlock filename="useWindowSize.js" code={`import { useState, useEffect } from 'react'

// Custom hook: tracks window dimensions
function useWindowSize() {
  const [size, setSize] = useState({
    width: window.innerWidth,
    height: window.innerHeight
  })

  useEffect(() => {
    const handle = () => setSize({
      width: window.innerWidth,
      height: window.innerHeight
    })
    window.addEventListener('resize', handle)
    return () => window.removeEventListener('resize', handle)
  }, [])

  return size
}

// Usage in a component:
function MyComponent() {
  const { width, height } = useWindowSize()
  return <p>Window: {width} x {height}</p>
}

// Other common custom hooks:
// useFetch(url) — data fetching
// useLocalStorage(key, initial) — persisted state
// useDebounce(value, delay) — debounced value
// useToggle(initial) — boolean toggle`} />
          <p><strong>Interview Tip:</strong> Custom hooks are the primary way to share stateful logic between components. Unlike HOCs or render props, they compose naturally and don't add nesting.</p>

          <InteractiveDemo filename="useWindowSizeDemo.js" code={`function useWindowSize() {
  const [size, setSize] = useState({
    width: window.innerWidth,
    height: window.innerHeight
  })
  useEffect(() => {
    const handle = () => setSize({
      width: window.innerWidth,
      height: window.innerHeight
    })
    window.addEventListener('resize', handle)
    return () => window.removeEventListener('resize', handle)
  }, [])
  return size
}

function WindowSizeDisplay() {
  const { width, height } = useWindowSize()
  return <p>Window: {width}px x {height}px</p>
}`} onOpenPlayground={openInPlayground}>
            <LiveExample>
              <WindowSizeDemo />
            </LiveExample>
          </InteractiveDemo>
        </CollapsibleSection>

        <CollapsibleSection id="forms" title="Forms & Controlled Components" isOpen={openSections.forms} onToggle={toggleSection}>
          <p>In React, form elements like <code>&lt;input&gt;</code>, <code>&lt;textarea&gt;</code>, and <code>&lt;select&gt;</code> are "controlled" by React state. The component controls what the input displays.</p>
          <CodeBlock filename="LoginForm.jsx" code={`function LoginForm() {
  const [form, setForm] = useState({
    email: '', password: ''
  })

  const handleChange = (e) => {
    setForm(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    console.log('Submitted:', form)
  }

  return (
    <form onSubmit={handleSubmit}>
      <input name="email" value={form.email}
        onChange={handleChange} placeholder="Email" />
      <input name="password" type="password"
        value={form.password} onChange={handleChange} />
      <button type="submit">Login</button>
      <p>{JSON.stringify(form)}</p>
    </form>
  )
}`} />
          <p><strong>Interview Tip:</strong> Controlled components give React "single source of truth" for form state. The alternative — uncontrolled components with <code>useRef</code> — are useful for simple cases or integrating with non-React code.</p>

          <InteractiveDemo filename="LoginForm.js" code={`function LoginForm() {
  const [form, setForm] = useState({ email: '', password: '' })
  const [submitted, setSubmitted] = useState(null)

  const handleChange = (e) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted({ ...form })
  }

  return (
    <form onSubmit={handleSubmit}>
      <input name="email" value={form.email}
        onChange={handleChange} placeholder="Email" />
      <input name="password" type="password"
        value={form.password} onChange={handleChange} placeholder="Password" />
      <button type="submit">Submit</button>
      {submitted && <div className="demo-output">
        Submitted: {JSON.stringify(submitted)}
      </div>}
    </form>
  )
}`} onOpenPlayground={openInPlayground}>
            <LiveExample>
              <FormDemo />
            </LiveExample>
          </InteractiveDemo>
        </CollapsibleSection>

        <CollapsibleSection id="memo" title="React.memo" isOpen={openSections.memo} onToggle={toggleSection}>
          <p><code>React.memo</code> is a higher-order component that prevents re-rendering of a component if its props haven't changed (shallow comparison).</p>
          <CodeBlock filename="TodoItem.jsx" code={`import { memo } from 'react'

const TodoItem = memo(function TodoItem({ todo, onToggle }) {
  console.log('Rendering:', todo.id)
  return (
    <li>
      <input type="checkbox" checked={todo.done}
        onChange={() => onToggle(todo.id)} />
      {todo.text}
    </li>
  )
})

// Parent component:
function TodoList({ todos, onToggle }) {
  return (
    <ul>
      {todos.map(todo => (
        <TodoItem key={todo.id}
          todo={todo} onToggle={onToggle} />
      ))}
    </ul>
  )
}
// Note: onToggle should be wrapped in useCallback
// for memo to be effective!`} />
          <p><strong>Interview Tip:</strong> <code>React.memo</code> only checks prop changes. If your component uses <code>useState</code>, <code>useReducer</code>, or <code>useContext</code>, it will still re-render when those values change. Always pair <code>memo</code> with <code>useCallback</code> for function props.</p>
        </CollapsibleSection>

        <CollapsibleSection id="lifting" title="Lifting State Up" isOpen={openSections.lifting} onToggle={toggleSection}>
          <p>When multiple components need to share the same state, "lift" the state to their closest common ancestor and pass it down via props.</p>
          <CodeBlock filename="TemperatureCalculator.jsx" code={`function Parent() {
  const [value, setValue] = useState('')

  return (
    <>
      <Input value={value} onChange={setValue} />
      <Display value={value} />
    </>
  )
}

function Input({ value, onChange }) {
  return (
    <input value={value}
      onChange={e => onChange(e.target.value)} />
  )
}

function Display({ value }) {
  return <p>You typed: {value}</p>
}

// State lives in Parent. Both children
// read from and write to the same state.`} />
          <p><strong>Interview Tip:</strong> This is a core React pattern. If lifting state becomes cumbersome (props through many levels), consider Context or composition.</p>

          <InteractiveDemo filename="TemperatureConverter.js" code={`function TemperatureCalculator() {
  const [celsius, setCelsius] = useState('')

  const fahrenheit = celsius !== ''
    ? (parseFloat(celsius) * 9/5 + 32).toFixed(1)
    : ''

  return (
    <div>
      <div>
        <label>Celsius: </label>
        <input value={celsius}
          onChange={e => setCelsius(e.target.value)}
          placeholder="e.g. 100" />
      </div>
      <div>
        <label>Fahrenheit: </label>
        <input value={fahrenheit} readOnly placeholder="Result" />
      </div>
    </div>
  )
}`} onOpenPlayground={openInPlayground}>
            <LiveExample>
              <TemperatureDemo />
            </LiveExample>
          </InteractiveDemo>
        </CollapsibleSection>

        <CollapsibleSection id="advanced" title="Fragments, Portals, Suspense" isOpen={openSections.advanced} onToggle={toggleSection}>
          <h3>Fragments</h3>
          <p>Fragments let you group a list of children without adding extra DOM nodes.</p>
          <CodeBlock filename="Columns.jsx" code={`function Table() {
  return (
    <table>
      <tbody>
        <tr>
          <Columns />
        </tr>
      </tbody>
    </table>
  )
}

function Columns() {
  return (
    <>
      <td>Column 1</td>
      <td>Column 2</td>
    </>
  )
}
// Short syntax: <>...</>
// Keyed syntax: <React.Fragment key={id}>...</React.Fragment>`} />

          <h3>Portals</h3>
          <p>Portals render children into a different DOM subtree, outside the parent component's DOM hierarchy.</p>
          <CodeBlock filename="Modal.jsx" code={`import { createPortal } from 'react-dom'

function Modal({ children, isOpen }) {
  if (!isOpen) return null

  return createPortal(
    <div className="modal-overlay">
      <div className="modal-content">
        {children}
      </div>
    </div>,
    document.body  // renders in <body>, not in parent
  )
}
// Common uses: modals, tooltips, dropdowns, toasts`} />

          <h3>Suspense & lazy</h3>
          <p>Suspense lets components "wait" for something (code, data) before rendering. Combined with <code>lazy</code>, it enables code splitting.</p>
          <CodeBlock filename="Dashboard.jsx" code={`import { lazy, Suspense } from 'react'

const Dashboard = lazy(() =>
  import('./Dashboard.jsx')
  // Webpack/Vite will create a separate chunk
)

function App() {
  return (
    <Suspense fallback={<Spinner />}>
      <Dashboard />
    </Suspense>
  )
}
// Suspense can also be used for data fetching
// with frameworks like React Router or Relay`} />
        </CollapsibleSection>

        <CollapsibleSection id="error-boundaries" title="Error Boundaries" isOpen={openSections['error-boundaries']} onToggle={toggleSection}>
          <p>Error boundaries are React components that catch JavaScript errors anywhere in their child component tree, log those errors, and display a fallback UI.</p>
          <CodeBlock filename="ErrorBoundary.jsx" code={`import { Component } from 'react'

class ErrorBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false, error: null }
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error }
  }

  componentDidCatch(error, info) {
    console.error('Error caught:', error, info)
  }

  render() {
    if (this.state.hasError) {
      return <h2>Something went wrong. {this.state.error.message}</h2>
    }
    return this.props.children
  }
}

// Usage:
<ErrorBoundary>
  <MyComponent />
</ErrorBoundary>
// Note: Error boundaries must be class components.
// Hooks do not have an equivalent yet.`} />
          <p><strong>Interview Tip:</strong> Error boundaries catch errors during render, in lifecycle methods, and in constructors. They do NOT catch errors in event handlers, async code, or during server-side rendering.</p>
        </CollapsibleSection>

        <CollapsibleSection id="conditional" title="Conditional Rendering" isOpen={openSections.conditional} onToggle={toggleSection}>
          <p>You can render different content based on conditions using plain JavaScript.</p>
          <CodeBlock filename="Greeting.jsx" code={`function Greeting({ isLoggedIn }) {
  // 1. Ternary
  return <p>{isLoggedIn ? 'Welcome!' : 'Please sign in'}</p>

  // 2. && (when condition is true, render something)
  return <div>
    <h1>Hello</h1>
    {isLoggedIn && <LogoutButton />}
  </div>

  // 3. if / else outside JSX
  if (isLoggedIn) return <Dashboard />
  return <LoginPage />

  // 4. Conditional class
  <div className={isActive ? 'active' : ''}>

  // 5. Switch / object map for multiple conditions
  const statusMap = {
    loading: <Spinner />,
    error: <Error />,
    success: <Data />
  }
  return statusMap[status] || null
}`} />
        </CollapsibleSection>

        <CollapsibleSection id="lists" title="Lists & Keys" isOpen={openSections.lists} onToggle={toggleSection}>
          <p>Use <code>map()</code> to render lists of elements. Each item needs a unique <code>key</code> prop so React can track changes efficiently.</p>
          <CodeBlock filename="TodoList.jsx" code={`function List({ items }) {
  return (
    <ul>
      {items.map(item => (
        <li key={item.id}>{item.name}</li>
      ))}
    </ul>
  )
}

// Keys must be:
// - Stable: same item gets same key across renders
// - Unique: no duplicates among siblings
// - Predictable: don't use Math.random()

// Avoid using array index as key when:
// - Items can be reordered/filtered
// - Items have unique IDs available
// - The list is dynamic (add/remove)

// Alternative: use item itself if it's a primitive string
items.map(item => <li key={item}>{item}</li>)`} />
          <h3>Live Example</h3>
          <ul className="live-list">
            {items.map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ul>
        </CollapsibleSection>

        <CollapsibleSection id="events" title="Event Handling" isOpen={openSections.events} onToggle={toggleSection}>
          <p>React events are named using camelCase and are passed as functions (not strings).</p>
          <CodeBlock filename="Form.jsx" code={`function Form() {
  const handleSubmit = (e) => {
    e.preventDefault()  // prevent default browser behavior
    console.log('Submitted!')
  }

  return (
    <form onSubmit={handleSubmit}>
      <button onClick={() => alert('Clicked!')}>
        Click me
      </button>
      <input onChange={e => console.log(e.target.value)} />
    </form>
  )
}

// Passing arguments:
<button onClick={() => handleDelete(id)}>Delete</button>
// vs (avoid this — it calls on every render):
<button onClick={handleDelete(id)}>Delete</button>

// Common events:
// onClick, onChange, onSubmit, onFocus, onBlur
// onMouseEnter, onMouseLeave, onKeyDown, onKeyUp`} />
        </CollapsibleSection>

        <footer className="footer">
          <p>React Interview Cheat Sheet &mdash; Built with React {React.version}</p>
          <p>
            <a href="https://react.dev" target="_blank" rel="noreferrer">react.dev</a>
            &nbsp;&middot;&nbsp;
            <a href="https://react.dev/reference/react" target="_blank" rel="noreferrer">API Reference</a>
          </p>
        </footer>
      </main>

      <Playground
        visible={playgroundOpen}
        code={playgroundCode}
        onClose={() => setPlaygroundOpen(false)}
      />
    </div>
  )
}

function CounterDemo() {
  const [count, setCount] = useState(0)
  return (
    <div>
      <div className="demo-count">{count}</div>
      <div style={{ display: 'flex', gap: 8 }}>
        <button onClick={() => setCount(c => c + 1)}>+</button>
        <button onClick={() => setCount(c => c - 1)}>-</button>
        <button onClick={() => setCount(0)}>Reset</button>
      </div>
    </div>
  )
}

function DocTitleDemo() {
  const [text, setText] = useState('')
  useEffect(() => {
    document.title = text || 'React Interview Cheat Sheet'
    return () => { document.title = 'React Interview Cheat Sheet' }
  }, [text])
  return (
    <div>
      <input
        value={text}
        onChange={e => setText(e.target.value)}
        placeholder="Type to update document title"
      />
      <div className="demo-output" style={{ marginTop: 8 }}>
        Document title: <strong>{document.title}</strong>
      </div>
    </div>
  )
}

function FocusDemo() {
  const inputRef = useRef(null)
  return (
    <div>
      <input ref={inputRef} placeholder="Click the button to focus me" />
      <button onClick={() => inputRef.current?.focus()}>Focus Input</button>
    </div>
  )
}

function FibDemo() {
  const [count, setCount] = useState(0)
  const [other, setOther] = useState(0)

  const fib = useMemo(() => {
    const calc = n => n <= 1 ? n : calc(n - 1) + calc(n - 2)
    return calc(count)
  }, [count])

  return (
    <div>
      <p><strong>fib({count})</strong> = {fib}</p>
      <div style={{ display: 'flex', gap: 8 }}>
        <button onClick={() => setCount(c => c + 1)}>Increment n</button>
        <button onClick={() => setCount(0)}>Reset</button>
      </div>
      <p style={{ marginTop: 8, fontSize: 13, color: 'var(--text-secondary)' }}>
        Other state: {other}
        <button style={{ marginLeft: 8 }} onClick={() => setOther(c => c + 1)}>Change other</button>
        <br />Changing "other" does NOT recalculate fib
      </p>
    </div>
  )
}

function ReducerDemo() {
  const [state, dispatch] = useReducer(
    (state, action) => {
      switch (action.type) {
        case 'inc': return { count: state.count + 1 }
        case 'dec': return { count: state.count - 1 }
        case 'reset': return { count: 0 }
        default: return state
      }
    },
    { count: 0 }
  )

  return (
    <div>
      <div className="demo-count">{state.count}</div>
      <div style={{ display: 'flex', gap: 8 }}>
        <button onClick={() => dispatch({ type: 'inc' })}>+</button>
        <button onClick={() => dispatch({ type: 'dec' })}>-</button>
        <button onClick={() => dispatch({ type: 'reset' })}>Reset</button>
      </div>
    </div>
  )
}

function ContextDemo() {
  const [theme, setTheme] = useState('light')
  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      <ThemeDisplay />
    </ThemeContext.Provider>
  )
}

function ThemeDisplay() {
  const { theme, setTheme } = useContext(ThemeContext)
  return (
    <div>
      <p>Current theme: <strong>{theme}</strong></p>
      <button onClick={() => setTheme(t => t === 'light' ? 'dark' : 'light')}>
        Toggle Theme
      </button>
    </div>
  )
}

function useWindowSize() {
  const [size, setSize] = useState({ width: window.innerWidth, height: window.innerHeight })
  useEffect(() => {
    const handle = () => setSize({ width: window.innerWidth, height: window.innerHeight })
    window.addEventListener('resize', handle)
    return () => window.removeEventListener('resize', handle)
  }, [])
  return size
}

function WindowSizeDemo() {
  const { width, height } = useWindowSize()
  return (
    <div>
      <p>Window: <strong>{width}px</strong> x <strong>{height}px</strong></p>
      <p style={{ fontSize: 13, color: 'var(--text-secondary)' }}>
        (Resize the window to see the live update)
      </p>
    </div>
  )
}

function FormDemo() {
  const [form, setForm] = useState({ email: '', password: '' })
  const [submitted, setSubmitted] = useState(null)

  const handleChange = (e) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted({ ...form })
  }

  return (
    <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
      <input name="email" value={form.email} onChange={handleChange} placeholder="Email" />
      <input name="password" type="password" value={form.password} onChange={handleChange} placeholder="Password" />
      <button type="submit">Submit</button>
      {submitted && <div className="demo-output">Submitted: {JSON.stringify(submitted)}</div>}
    </form>
  )
}

function TemperatureDemo() {
  const [celsius, setCelsius] = useState('')
  const fahrenheit = celsius !== '' ? (parseFloat(celsius) * 9/5 + 32).toFixed(1) : ''
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
      <div>
        <label><strong>Celsius:</strong> </label>
        <input value={celsius} onChange={e => setCelsius(e.target.value)} placeholder="e.g. 100" style={{ width: 120 }} />
      </div>
      <div>
        <label><strong>Fahrenheit:</strong> </label>
        <input value={fahrenheit} readOnly placeholder="Result" style={{ width: 120 }} />
      </div>
    </div>
  )
}

export default App
