import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

// The page arrives prerendered (scripts/prerender.mjs). createRoot replaces
// that HTML with the live app rather than hydrating it, so a build-time vs
// browser difference (motion settings, screen size) can never break the page.
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
