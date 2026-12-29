import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App.jsx'
import './index.css'

const root = document.getElementById('root')
const app = (
  <React.StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>
)

// Production pages arrive prerendered (scripts/prerender.js); dev starts empty.
// As a transition, React starts up in small steps and never blocks a tap.
if (root.hasChildNodes()) {
  React.startTransition(() => {
    ReactDOM.hydrateRoot(root, app)
  })
} else {
  ReactDOM.createRoot(root).render(app)
}
