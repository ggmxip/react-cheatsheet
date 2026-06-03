import React, {
  useState, useEffect, useRef, useMemo,
  useReducer, createContext, useContext
} from 'react'
import CodeBlock from './components/CodeBlock'
import InteractiveDemo from './components/InteractiveDemo'
import LiveExample from './components/LiveExample'
import NavBar from './components/NavBar'
import Hero from './components/Hero'
import Playground from './components/Playground'

const sections = [
  { id: 'what', title: 'What is React?', keywords: ['introduction', 'declarative', 'library'] },
  { id: 'jsx', title: 'JSX', keywords: ['syntax', 'template', 'html'] },
  { id: 'components', title: 'Components', keywords: ['component', 'function'] },
  { id: 'props', title: 'Props', keywords: ['properties', 'arguments'] },
  { id: 'state', title: 'State & useState', keywords: ['hook', 'state'] },
  { id: 'effect', title: 'useEffect', keywords: ['effect', 'side effect', 'lifecycle'] },
  { id: 'refs', title: 'useRef', keywords: ['ref', 'dom', 'reference'] },
  { id: 'callback-memo', title: 'useCallback & useMemo', keywords: ['performance', 'memoization'] },
  { id: 'reducer', title: 'useReducer', keywords: ['reducer', 'dispatch', 'complex state'] },
  { id: 'context', title: 'useContext', keywords: ['context', 'global state', 'prop drilling'] },
  { id: 'custom-hooks', title: 'Custom Hooks', keywords: ['custom hook', 'reusable'] },
  { id: 'forms', title: 'Forms', keywords: ['form', 'input', 'controlled'] },
  { id: 'memo', title: 'React.memo', keywords: ['memo', 'prevent re-render'] },
  { id: 'lifting', title: 'Lifting State Up', keywords: ['lifting', 'shared state'] },
  { id: 'advanced', title: 'Fragments, Portals, Suspense', keywords: ['fragment', 'portal', 'suspense'] },
  { id: 'error-boundaries', title: 'Error Boundaries', keywords: ['error', 'boundary', 'catch'] },
  { id: 'conditional', title: 'Conditional Rendering', keywords: ['if', 'ternary'] },
  { id: 'lists', title: 'Lists & Keys', keywords: ['list', 'map', 'key'] },
  { id: 'events', title: 'Event Handling', keywords: ['event', 'onClick'] },
]

const ThemeContext = createContext()

function App() {
  const [filterQuery, setFilterQuery] = useState('')
  const [name, setName] = useState('')
  const [items] = useState(['JSX', 'Components', 'Props', 'State', 'Hooks'])

  const handleNavigate = (id) => {
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  const q = filterQuery.toLowerCase().trim()
  const filteredSections = !q ? sections : sections.filter(s =>
    s.title.toLowerCase().includes(q) ||
    s.keywords?.some(k => k.toLowerCase().includes(q))
  )
  const hiddenIds = new Set(!q ? [] : sections.map(s => s.id).filter(id => !filteredSections.some(fs => fs.id === id)))

  return (
    <div className="app-layout">
      <NavBar
        sections={sections}
        filterQuery={filterQuery}
        onFilterChange={setFilterQuery}
        onNavigate={handleNavigate}
      />

      <Hero />

      <main className="main-content">
        {q && filteredSections.length === 0 && (
          <div style={{ textAlign: 'center', padding: '40px 0', color: 'var(--text-secondary)' }}>
            No sections match "<strong style={{ color: 'var(--text-h)' }}>{filterQuery}</strong>"
          </div>
        )}

        <div className={`cheat-section ${hiddenIds.has('what') ? 'hidden' : ''}`}>
          <h2 className="section-heading">What is React?</h2>
          <p className="section-desc">React is a JavaScript library for building user interfaces. It lets you compose complex UIs from small, isolated pieces of code called <strong>components</strong>.</p>
          <ul>
            <li><strong>Declarative</strong> — describe how your UI should look, React handles the DOM updates</li>
            <li><strong>Component-Based</strong> — build encapsulated components that manage their own state</li>
            <li><strong>Learn Once, Write Anywhere</strong> — works on web, mobile (React Native), and more</li>
            <li><strong>Virtual DOM</strong> — React maintains a lightweight representation of the DOM in memory and syncs efficiently</li>
          </ul>
        </div>

        <div className={`cheat-section ${hiddenIds.has('jsx') ? 'hidden' : ''}`}>
          <h2 className="section-heading">JSX</h2>
          <p className="section-desc">JSX is a syntax extension for JavaScript that looks like HTML. It is used with React to describe the UI structure. Babel compiles JSX to <code>React.createElement()</code> calls.</p>
          <CodeBlock code={`const element = <h1>Hello, world!</h1>
const name = "React"
const el = <h1>Hello, {name}</h1>
const img = <img src={url} className="avatar" />
<div className={isActive ? 'active' : 'inactive'}>
const safe = <p>{userInput}</p>`} />
          <p><strong>Interview Tip:</strong> JSX is not required — you can use <code>createElement</code> directly, but JSX is more readable.</p>
        </div>

        <div className={`cheat-section ${hiddenIds.has('components') ? 'hidden' : ''}`}>
          <h2 className="section-heading">Function Components</h2>
          <p className="section-desc">Components let you split the UI into independent, reusable pieces. The simplest way to define a component is a JavaScript function.</p>
          <CodeBlock code={`function Welcome({ name }) {
  return <h1>Hello, {name}</h1>
}
const Welcome = ({ name }) => <h1>Hello, {name}</h1>

function App() {
  return (
    <div>
      <Welcome name="Sara" />
      <Welcome name="Cahal" />
    </div>
  )
}`} />
          <p>Component names must start with a capital letter. React treats lowercase names as DOM tags.</p>
          <p><strong>Interview Tip:</strong> Hooks made function components the standard. Before React 16.8, class components were required for state and lifecycle.</p>
        </div>

        <div className={`cheat-section ${hiddenIds.has('props') ? 'hidden' : ''}`}>
          <h2 className="section-heading">Props</h2>
          <p className="section-desc">Props (short for "properties") are read-only inputs passed to a component. They let you customize what a component renders.</p>
          <CodeBlock code={`function Card({ title, children }) {
  return (
    <div className="card">
      <h2>{title}</h2>
      {children}
    </div>
  )
}
<Card title="Hello"><p>Body</p></Card>

// Default props via destructuring:
function Greet({ name = "Guest" }) {
  return <p>Hi, {name}</p>
}`} />
          <p>Props are immutable — a component must never modify its own props.</p>
          <p><strong>Interview Tip:</strong> "Props drilling" can be solved with Context API or composition patterns.</p>
        </div>

        <div className={`cheat-section ${hiddenIds.has('state') ? 'hidden' : ''}`}>
          <h2 className="section-heading">State & useState</h2>
          <p className="section-desc">State lets a component "remember" things. The <code>useState</code> hook returns the current state and an updater function. State updates are batched in React 18+.</p>
          <CodeBlock code={`import { useState } from 'react'

function Counter() {
  const [count, setCount] = useState(0)
  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={() => setCount(c => c + 1)}>+</button>
    </div>
  )
}
// Functional update (preferred when new state depends on old):
setCount(prev => prev + 1)

const [user, setUser] = useState({ name: '', age: 0 })
setUser(prev => ({ ...prev, name: 'Sam' }))`} />
          <p>Call <code>useState</code> at the top level of your component — never inside loops or conditions.</p>

          <InteractiveDemo code={`import { useState } from 'react'
function Counter() {
  const [count, setCount] = useState(0)
  return (
    <div>
      <p style={{fontSize:40,fontWeight:700,textAlign:'center',margin:'8px 0',background:'linear-gradient(135deg,#22d3ee,#a78bfa)',WebkitBackgroundClip:'text',WebkitTextFillColor:'transparent'}}>{count}</p>
      <button onClick={() => setCount(c => c + 1)}>+</button>
      <button onClick={() => setCount(c => c - 1)}>-</button>
      <button onClick={() => setCount(0)}>Reset</button>
    </div>
  )
}`}>
            <LiveExample>
              <CounterDemo />
            </LiveExample>
          </InteractiveDemo>

          <InteractiveDemo code={`import { useState } from 'react'
function Greeting() {
  const [name, setName] = useState('')
  return (
    <div>
      <input value={name} onChange={e => setName(e.target.value)} placeholder="Enter your name" />
      <p>Hello, {name || 'stranger'}!</p>
    </div>
  )
}`}>
            <LiveExample>
              <div>
                <input value={name} onChange={e => setName(e.target.value)} placeholder="Enter your name" />
                <div className="demo-output" style={{ marginTop: 8 }}>Hello, {name || 'stranger'}!</div>
              </div>
            </LiveExample>
          </InteractiveDemo>
        </div>

        <div className={`cheat-section ${hiddenIds.has('effect') ? 'hidden' : ''}`}>
          <h2 className="section-heading">useEffect</h2>
          <p className="section-desc"><code>useEffect</code> lets you perform side effects: data fetching, subscriptions, DOM manipulation, timers. The cleanup function prevents memory leaks.</p>
          <CodeBlock code={`import { useEffect } from 'react'

// Runs after every render:
useEffect(() => { document.title = \`Clicked \${count} times\` })

// Runs only on mount (empty deps):
useEffect(() => { fetch('/api/data').then(res => res.json()).then(setData) }, [])

// With cleanup:
useEffect(() => {
  const timer = setInterval(() => tick(), 1000)
  return () => clearInterval(timer)
}, [])

// Runs when deps change:
useEffect(() => { console.log('Name changed:', name) }, [name])`} />

          <InteractiveDemo code={`import { useState, useEffect } from 'react'
function DocTitleUpdater() {
  const [text, setText] = useState('')
  useEffect(() => {
    document.title = text || 'React Visualized'
    return () => { document.title = 'React Visualized' }
  }, [text])
  return <input value={text} onChange={e => setText(e.target.value)} placeholder="Type to update document title" />
}`}>
            <LiveExample>
              <DocTitleDemo />
            </LiveExample>
          </InteractiveDemo>
        </div>

        <div className={`cheat-section ${hiddenIds.has('refs') ? 'hidden' : ''}`}>
          <h2 className="section-heading">useRef</h2>
          <p className="section-desc"><code>useRef</code> returns a mutable ref object that persists across renders. Changing a ref does NOT trigger a re-render. Use it for DOM access, animation frames, or tracking render counts.</p>
          <CodeBlock code={`import { useRef } from 'react'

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
// Also useful for storing intervals:
const intervalRef = useRef(null)
intervalRef.current = setInterval(tick, 1000)`} />

          <InteractiveDemo code={`import { useRef } from 'react'
function FocusDemo() {
  const inputRef = useRef(null)
  return (
    <div>
      <input ref={inputRef} placeholder="Click the button" />
      <button onClick={() => inputRef.current.focus()}>Focus Input</button>
    </div>
  )
}`}>
            <LiveExample>
              <FocusDemo />
            </LiveExample>
          </InteractiveDemo>
        </div>

        <div className={`cheat-section ${hiddenIds.has('callback-memo') ? 'hidden' : ''}`}>
          <h2 className="section-heading">useCallback & useMemo</h2>
          <p className="section-desc">These hooks optimize performance by memoizing values and functions, preventing unnecessary re-renders of child components. Don't over-optimize — use only when you've identified a bottleneck.</p>
          <CodeBlock code={`import { useCallback, useMemo } from 'react'

// useCallback — memoizes a function reference
const handleClick = useCallback(() => doSomething(a, b), [a, b])

// useMemo — memoizes a computed value
const sortedList = useMemo(() => {
  return [...items].sort((a, b) => a.name.localeCompare(b.name))
}, [items])

// Common interview example:
function ExpensiveList({ items, filter }) {
  const filtered = useMemo(() => {
    return items.filter(i => i.name.includes(filter))
  }, [items, filter])
  return filtered.map(i => <li key={i.id}>{i.name}</li>)
}`} />

          <InteractiveDemo code={`import { useState, useMemo } from 'react'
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
      <button onClick={() => setCount(c => c + 1)}>Increment n</button>
      <p>Other: {other} <button onClick={() => setOther(c => c + 1)}>Change</button></p>
    </div>
  )
}`}>
            <LiveExample>
              <FibDemo />
            </LiveExample>
          </InteractiveDemo>
        </div>

        <div className={`cheat-section ${hiddenIds.has('reducer') ? 'hidden' : ''}`}>
          <h2 className="section-heading">useReducer</h2>
          <p className="section-desc">An alternative to <code>useState</code> for complex state logic involving multiple sub-values. It makes state transitions predictable and testable.</p>
          <CodeBlock code={`import { useReducer } from 'react'

const initialState = { count: 0 }
function reducer(state, action) {
  switch (action.type) {
    case 'increment': return { count: state.count + 1 }
    case 'decrement': return { count: state.count - 1 }
    case 'reset': return { count: action.payload ?? 0 }
    default: throw new Error('Unknown action: ' + action.type)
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

          <InteractiveDemo code={`const initialState = { count: 0 }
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
}`}>
            <LiveExample>
              <ReducerDemo />
            </LiveExample>
          </InteractiveDemo>
        </div>

        <div className={`cheat-section ${hiddenIds.has('context') ? 'hidden' : ''}`}>
          <h2 className="section-heading">useContext & Context API</h2>
          <p className="section-desc">Context provides a way to pass data through the component tree without prop drilling. It is a dependency injection mechanism, not a state management tool.</p>
          <CodeBlock code={`import { createContext, useContext } from 'react'

const ThemeContext = createContext('light')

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
  return <button onClick={() => setTheme(t => t === 'light' ? 'dark' : 'light')}>
    Current: {theme}
  </button>
}`} />

          <InteractiveDemo code={`const ThemeContext = createContext()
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
      <p>Theme: <strong>{theme}</strong></p>
      <button onClick={() => setTheme(t => t === 'light' ? 'dark' : 'light')}>Toggle</button>
    </div>
  )
}`}>
            <LiveExample>
              <ContextDemo />
            </LiveExample>
          </InteractiveDemo>
        </div>

        <div className={`cheat-section ${hiddenIds.has('custom-hooks') ? 'hidden' : ''}`}>
          <h2 className="section-heading">Custom Hooks</h2>
          <p className="section-desc">Custom Hooks extract component logic into reusable functions. A custom hook's name starts with <code>use</code> and may call other hooks.</p>
          <CodeBlock code={`import { useState, useEffect } from 'react'

function useWindowSize() {
  const [size, setSize] = useState({
    width: window.innerWidth, height: window.innerHeight
  })
  useEffect(() => {
    const handle = () => setSize({
      width: window.innerWidth, height: window.innerHeight
    })
    window.addEventListener('resize', handle)
    return () => window.removeEventListener('resize', handle)
  }, [])
  return size
}

// Usage:
function MyComponent() {
  const { width, height } = useWindowSize()
  return <p>Window: {width} x {height}</p>
}
// Other common hooks:
// useFetch(url), useLocalStorage(key, initial),
// useDebounce(value, delay), useToggle(initial)`} />

          <InteractiveDemo code={`function useWindowSize() {
  const [size, setSize] = useState({ width: window.innerWidth, height: window.innerHeight })
  useEffect(() => {
    const handle = () => setSize({ width: window.innerWidth, height: window.innerHeight })
    window.addEventListener('resize', handle)
    return () => window.removeEventListener('resize', handle)
  }, [])
  return size
}
function WindowSizeDisplay() {
  const { width, height } = useWindowSize()
  return <p>Window: {width}px x {height}px</p>
}`}>
            <LiveExample>
              <WindowSizeDemo />
            </LiveExample>
          </InteractiveDemo>
        </div>

        <div className={`cheat-section ${hiddenIds.has('forms') ? 'hidden' : ''}`}>
          <h2 className="section-heading">Forms & Controlled Components</h2>
          <p className="section-desc">Form elements are "controlled" by React state. The component controls what the input displays, giving React a single source of truth.</p>
          <CodeBlock code={`function LoginForm() {
  const [form, setForm] = useState({ email: '', password: '' })
  const handleChange = (e) => setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))
  const handleSubmit = (e) => { e.preventDefault(); console.log('Submitted:', form) }
  return (
    <form onSubmit={handleSubmit}>
      <input name="email" value={form.email} onChange={handleChange} placeholder="Email" />
      <input name="password" type="password" value={form.password} onChange={handleChange} />
      <button type="submit">Login</button>
    </form>
  )
}`} />

          <InteractiveDemo code={`function LoginForm() {
  const [form, setForm] = useState({ email: '', password: '' })
  const [submitted, setSubmitted] = useState(null)
  const handleChange = (e) => setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))
  const handleSubmit = (e) => { e.preventDefault(); setSubmitted({ ...form }) }
  return (
    <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
      <input name="email" value={form.email} onChange={handleChange} placeholder="Email" />
      <input name="password" type="password" value={form.password} onChange={handleChange} placeholder="Password" />
      <button type="submit">Submit</button>
      {submitted && <div className="demo-output">Submitted: {JSON.stringify(submitted)}</div>}
    </form>
  )
}`}>
            <LiveExample>
              <FormDemo />
            </LiveExample>
          </InteractiveDemo>
        </div>

        <div className={`cheat-section ${hiddenIds.has('memo') ? 'hidden' : ''}`}>
          <h2 className="section-heading">React.memo</h2>
          <p className="section-desc"><code>React.memo</code> is a higher-order component that prevents re-rendering if props haven't changed (shallow comparison). Always pair with <code>useCallback</code> for function props.</p>
          <CodeBlock code={`import { memo } from 'react'

const TodoItem = memo(function TodoItem({ todo, onToggle }) {
  console.log('Rendering:', todo.id)
  return (
    <li>
      <input type="checkbox" checked={todo.done} onChange={() => onToggle(todo.id)} />
      {todo.text}
    </li>
  )
})

function TodoList({ todos, onToggle }) {
  return <ul>{todos.map(todo => <TodoItem key={todo.id} todo={todo} onToggle={onToggle} />)}</ul>
}`} />
        </div>

        <div className={`cheat-section ${hiddenIds.has('lifting') ? 'hidden' : ''}`}>
          <h2 className="section-heading">Lifting State Up</h2>
          <p className="section-desc">When multiple components need the same state, "lift" it to their closest common ancestor and pass it down via props.</p>
          <CodeBlock code={`function Parent() {
  const [value, setValue] = useState('')
  return <>
    <Input value={value} onChange={setValue} />
    <Display value={value} />
  </>
}
function Input({ value, onChange }) {
  return <input value={value} onChange={e => onChange(e.target.value)} />
}
function Display({ value }) {
  return <p>You typed: {value}</p>
}`} />

          <InteractiveDemo code={`function TemperatureCalculator() {
  const [celsius, setCelsius] = useState('')
  const fahrenheit = celsius !== '' ? (parseFloat(celsius) * 9/5 + 32).toFixed(1) : ''
  return (
    <div>
      <label>Celsius: <input value={celsius} onChange={e => setCelsius(e.target.value)} placeholder="e.g. 100" /></label>
      <label>Fahrenheit: <input value={fahrenheit} readOnly placeholder="Result" /></label>
    </div>
  )
}`}>
            <LiveExample>
              <TemperatureDemo />
            </LiveExample>
          </InteractiveDemo>
        </div>

        <div className={`cheat-section ${hiddenIds.has('advanced') ? 'hidden' : ''}`}>
          <h2 className="section-heading">Fragments, Portals & Suspense</h2>

          <h3>Fragments</h3>
          <p>Group children without adding extra DOM nodes. Short syntax: <code>&lt;&gt;...&lt;/&gt;</code></p>
          <CodeBlock code={`function Columns() {
  return (
    <>
      <td>Column 1</td>
      <td>Column 2</td>
    </>
  )
}`} />

          <h3>Portals</h3>
          <p>Render children into a different DOM subtree outside the parent's hierarchy. Useful for modals, tooltips, dropdowns.</p>
          <CodeBlock code={`import { createPortal } from 'react-dom'

function Modal({ children, isOpen }) {
  if (!isOpen) return null
  return createPortal(
    <div className="modal-overlay">
      <div className="modal-content">{children}</div>
    </div>,
    document.body
  )
}`} />

          <h3>Suspense & lazy</h3>
          <p>Enable code splitting. Components load on demand and show a fallback until ready.</p>
          <CodeBlock code={`import { lazy, Suspense } from 'react'

const Dashboard = lazy(() => import('./Dashboard.jsx'))

function App() {
  return (
    <Suspense fallback={<Spinner />}>
      <Dashboard />
    </Suspense>
  )
}`} />
        </div>

        <div className={`cheat-section ${hiddenIds.has('error-boundaries') ? 'hidden' : ''}`}>
          <h2 className="section-heading">Error Boundaries</h2>
          <p className="section-desc">Error boundaries catch JavaScript errors in the child component tree, log them, and display a fallback UI. They must be class components — hooks don't have an equivalent yet.</p>
          <CodeBlock code={`import { Component } from 'react'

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
      return <h2>Something went wrong: {this.state.error.message}</h2>
    }
    return this.props.children
  }
}`} />
        </div>

        <div className={`cheat-section ${hiddenIds.has('conditional') ? 'hidden' : ''}`}>
          <h2 className="section-heading">Conditional Rendering</h2>
          <p className="section-desc">Use plain JavaScript to render different content based on conditions.</p>
          <CodeBlock code={`function Greeting({ isLoggedIn }) {
  // 1. Ternary
  return <p>{isLoggedIn ? 'Welcome!' : 'Please sign in'}</p>

  // 2. &&
  return <div>
    <h1>Hello</h1>
    {isLoggedIn && <LogoutButton />}
  </div>

  // 3. if/else outside JSX
  if (isLoggedIn) return <Dashboard />
  return <LoginPage />

  // 4. Object map for multiple conditions
  const statusMap = {
    loading: <Spinner />,
    error: <Error />,
    success: <Data />
  }
  return statusMap[status] || null
}`} />
        </div>

        <div className={`cheat-section ${hiddenIds.has('lists') ? 'hidden' : ''}`}>
          <h2 className="section-heading">Lists & Keys</h2>
          <p className="section-desc">Use <code>map()</code> to render lists. Each item needs a unique, stable <code>key</code> so React can track changes efficiently.</p>
          <CodeBlock code={`function List({ items }) {
  return (
    <ul>
      {items.map(item => <li key={item.id}>{item.name}</li>)}
    </ul>
  )
}
// Keys must be stable, unique, and predictable.
// Avoid array index when items can be reordered/filtered.`} />
          <ul className="live-list">
            {items.map((item, i) => <li key={i}>{item}</li>)}
          </ul>
        </div>

        <div className={`cheat-section ${hiddenIds.has('events') ? 'hidden' : ''}`}>
          <h2 className="section-heading">Event Handling</h2>
          <p className="section-desc">React events are named in camelCase and passed as functions. Common events: <code>onClick</code>, <code>onChange</code>, <code>onSubmit</code>, <code>onMouseEnter</code>.</p>
          <CodeBlock code={`function Form() {
  const handleSubmit = (e) => {
    e.preventDefault()
    console.log('Submitted!')
  }
  return (
    <form onSubmit={handleSubmit}>
      <button onClick={() => alert('Clicked!')}>Click</button>
      <input onChange={e => console.log(e.target.value)} />
    </form>
  )
}
// Pass args with arrow functions:
<button onClick={() => handleDelete(id)}>Delete</button>
// BAD: <button onClick={handleDelete(id)}>`} />
        </div>

        <section id="playground" className="playground-section">
          <div style={{ padding: '24px 28px', borderBottom: '1px solid var(--card-border)' }}>
            <h2 style={{ fontSize: 24, fontWeight: 700, background: 'var(--gradient-heading)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>Playground</h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: 14, margin: '6px 0 0' }}>Edit the code and see the result instantly.</p>
          </div>
          <Playground />
        </section>
      </main>

      <footer className="footer">
        <p>React Visualized &mdash; Built with React {React.version}</p>
        <p><a href="https://react.dev" target="_blank" rel="noreferrer">react.dev</a> &middot; <a href="https://react.dev/reference/react" target="_blank" rel="noreferrer">API Reference</a></p>
      </footer>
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
    document.title = text || 'React Visualized'
    return () => { document.title = 'React Visualized' }
  }, [text])
  return (
    <div>
      <input value={text} onChange={e => setText(e.target.value)} placeholder="Type to update title" />
      <div className="demo-output" style={{ marginTop: 8 }}>Title: <strong>{document.title}</strong></div>
    </div>
  )
}

function FocusDemo() {
  const inputRef = useRef(null)
  return (
    <div>
      <input ref={inputRef} placeholder="Click to focus me" />
      <button onClick={() => inputRef.current?.focus()}>Focus</button>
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
      <p style={{ fontSize: 18 }}><strong>fib({count})</strong> = {fib}</p>
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
        <button onClick={() => setCount(c => c + 1)}>Increment n</button>
        <button onClick={() => setCount(0)}>Reset</button>
        <button onClick={() => setOther(c => c + 1)}>Change other ({other})</button>
      </div>
      <p style={{ fontSize: 12, color: 'var(--text-secondary)', marginTop: 8 }}>Changing "other" doesn't recalculate fib</p>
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
      <p>Theme: <strong>{theme}</strong></p>
      <button onClick={() => setTheme(t => t === 'light' ? 'dark' : 'light')}>Toggle</button>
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
      <p style={{ fontSize: 13, color: 'var(--text-secondary)' }}>(Resize to see live update)</p>
    </div>
  )
}

function FormDemo() {
  const [form, setForm] = useState({ email: '', password: '' })
  const [submitted, setSubmitted] = useState(null)
  const handleChange = (e) => setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))
  const handleSubmit = (e) => { e.preventDefault(); setSubmitted({ ...form }) }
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
      <label><strong>Celsius:</strong> <input value={celsius} onChange={e => setCelsius(e.target.value)} placeholder="e.g. 100" style={{ width: 120 }} /></label>
      <label><strong>Fahrenheit:</strong> <input value={fahrenheit} readOnly placeholder="Result" style={{ width: 120 }} /></label>
    </div>
  )
}

export default App
