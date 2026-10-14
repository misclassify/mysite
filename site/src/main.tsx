import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'

console.log(
  "%c✈️ miss class & fly ✈️",
  "color: #7B9BF4; font-size: 28px; font-weight: bold; text-shadow: 2px 2px 0px rgba(0,0,0,0.3);"
)
console.log(
  "%cwhy go to class when you can mass classify deez nuts",
  "color: #aaa; font-size: 14px;"
)
console.log(
  "%cmade by kylethe.irish 🍀",
  "color: #888; font-size: 12px; font-style: italic;"
)

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
