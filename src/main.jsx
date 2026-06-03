import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import 'prismjs'
import 'prism-themes/themes/prism-night-owl.css'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
