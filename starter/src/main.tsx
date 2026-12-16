import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource-variable/inter/opsz.css' // Inter, served with the page (a published page cannot load fonts from elsewhere)
import './styles.scss'
import { App } from './App'

// Light or dark follows the viewer's preference. Harmonic's Dark view mode asks for dark this way (the frame's color scheme), so the same page
// can be reviewed in both themes without a switch of its own.
const dark = window.matchMedia('(prefers-color-scheme: dark)')
const follow = () => document.documentElement.setAttribute('data-theme', dark.matches ? 'dark' : 'light')
follow()
dark.addEventListener('change', follow)

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
