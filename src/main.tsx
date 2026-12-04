import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { applyAccentTheme, schoolConfig } from './config/school'
import './index.css'
import App from './App.tsx'

applyAccentTheme(schoolConfig.brand.accentColor)
document.title = `${schoolConfig.brand.name} — уроки`

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
